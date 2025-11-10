#![no_std]
use soroban_sdk::{
    contract, contractimpl, contracttype, symbol_short, Address, Env, Map, Symbol, Vec,
    token::TokenClient,
};

/// Time-based trigger (simple for MVP)
#[derive(Clone)]
#[contracttype]
pub enum Trigger {
    OnTick(u64), // seconds between allowed runs
}

#[derive(Clone)]
#[contracttype]
pub struct Recipient {
    pub to: Address,
    pub bps: u32, // basis points; recipients must sum to 10_000
}

#[derive(Clone)]
#[contracttype]
pub struct Rule {
    pub owner: Address,
    pub token: Address,      // Soroban token contract address
    pub min_balance: i128,   // minimum owner token balance required to run
    pub trigger: Trigger,
    pub recipients: Vec<Recipient>,
    pub keeper_bps: u32,     // reserved (not used in MVP)
    pub last_run_ts: u64,
    pub active: bool,
}

#[contract]
pub struct AutomationHub;

#[allow(non_snake_case)]
mod keys {
    use super::*;
    pub const RULES: Symbol = symbol_short!("RULES");
    pub const NEXT_ID: Symbol = symbol_short!("NEXTID");
}

#[contractimpl]
impl AutomationHub {
    /// Initialize storage (id counter + empty rules map)
    pub fn init(e: Env) {
        if !e.storage().instance().has(&keys::NEXT_ID) {
            e.storage().instance().set(&keys::NEXT_ID, &0u32);
            e.storage()
                .instance()
                .set(&keys::RULES, &Map::<u32, Rule>::new(&e));
        }
    }

    /// Create a new automation rule (only the owner can create their rule)
    pub fn create_rule(
        e: Env,
        owner: Address,
        token: Address,
        min_balance: i128,
        trigger: Trigger,
        recipients: Vec<Recipient>,
        keeper_bps: u32,
    ) -> u32 {
        owner.require_auth();

        // Validate recipients sum to 100%
        let mut sum: u32 = 0;
        for r in recipients.iter() {
            sum += r.bps;
        }
        if sum != 10_000 {
            panic!("recipients bps must sum to 10000");
        }
        if keeper_bps > 1000 {
            panic!("keeper_bps too high for MVP");
        }

        let mut next: u32 = e.storage().instance().get(&keys::NEXT_ID).unwrap();
        let mut rules: Map<u32, Rule> = e.storage().instance().get(&keys::RULES).unwrap();
        let now = e.ledger().timestamp();

        let rule = Rule {
            owner: owner.clone(),
            token,
            min_balance,
            trigger,
            recipients,
            keeper_bps,
            last_run_ts: now.saturating_sub(10_000), // allow immediate first run
            active: true,
        };

        rules.set(next, rule);
        e.storage().instance().set(&keys::RULES, &rules);

        e.events().publish((Symbol::new(&e, "RuleCreated"), owner.clone(), next), now);
        e.storage().instance().set(&keys::NEXT_ID, &(next + 1));
        next
    }

    /// Activate / deactivate a rule (owner only)
    pub fn set_active(e: Env, id: u32, active: bool) {
        let mut rules: Map<u32, Rule> = e.storage().instance().get(&keys::RULES).unwrap();
        let mut r = rules.get(id).unwrap();
        r.owner.require_auth();
        r.active = active;
        rules.set(id, r);
        e.storage().instance().set(&keys::RULES, &rules);
    }

    /// Fetch a rule (for UI)
    pub fn get_rule(e: Env, id: u32) -> Rule {
        let rules: Map<u32, Rule> = e.storage().instance().get(&keys::RULES).unwrap();
        rules.get(id).unwrap()
    }

    /// Execute a rule (MVP: only the owner executes, which authorizes token transfers)
    /// Flow:
    /// - Check OnTick interval and min_balance condition
    /// - Split `min_balance` across recipients
    /// - Call token.transfer_from(owner -> recipient) for each split
    pub fn execute(e: Env, id: u32) {
        let mut rules: Map<u32, Rule> = e.storage().instance().get(&keys::RULES).unwrap();
        let mut rule = rules.get(id).unwrap();
        if !rule.active {
            panic!("rule inactive");
        }

        // MVP simplification: owner must be the invoker (auth)
        rule.owner.require_auth();

        // Trigger check
        let now = e.ledger().timestamp();
        if let Trigger::OnTick(interval) = rule.trigger.clone() {
            if now < rule.last_run_ts.saturating_add(interval) {
                e.events().publish((Symbol::new(&e, "Skipped"), id), now);
                return;
            }
        }

        // Balance condition
        let token = TokenClient::new(&e, &rule.token);
        let owner_bal = token.balance(&rule.owner);
        if owner_bal < rule.min_balance {
            e.events().publish((Symbol::new(&e, "Skipped"), id), now);
            return;
        }

        // Split & transfer exactly min_balance
        for r in rule.recipients.iter() {
            let amt = (rule.min_balance as i128) * (r.bps as i128) / 10_000i128;
            if amt > 0 {
                token.transfer_from(&e.current_contract_address(), &rule.owner, &r.to, &amt);
                e.events().publish((Symbol::new(&e, "Paid"), id), amt);
            }
        }

        rule.last_run_ts = now;
        rules.set(id, rule);
        e.storage().instance().set(&keys::RULES, &rules);
        e.events().publish((Symbol::new(&e, "Executed"), id), now);
    }
}
