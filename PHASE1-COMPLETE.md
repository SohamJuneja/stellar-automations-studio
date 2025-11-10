# Automations Studio - Phase 1 Complete! 🎉

## What We Built

Your automation-hub smart contract is now complete with:
- ✅ Rule-based token distribution system
- ✅ Time-based triggers (OnTick intervals)
- ✅ Multi-recipient splits using basis points
- ✅ Balance condition checking
- ✅ Owner authentication
- ✅ TypeScript frontend client
- ✅ React UI component

## Files Created

### Smart Contract
- `contracts/automation-hub/src/lib.rs` - Soroban smart contract (6 functions)
- `contracts/automation-hub/Cargo.toml` - Rust package manifest

### TypeScript Client
- `packages/automation-hub/` - Generated TypeScript bindings
- `src/contracts/automation_hub.ts` - Frontend wrapper

### UI Components
- `src/components/AutomationHub.tsx` - React component
- `src/pages/Home.tsx` - Updated homepage featuring AutomationHub

## Contract Functions

1. **init()** - Initialize storage
2. **create_rule()** - Create new automation rule (owner only)
3. **set_active()** - Enable/disable rules (owner only)
4. **get_rule()** - Fetch rule details
5. **execute()** - Execute rule if conditions met
6. **_** - Internal constructor

## Next Steps: Deploy to Testnet

### Step 1: Deploy the Contract

```bash
cd ~/code/automations-studio/automations-studio

# Deploy automation-hub contract
stellar contract deploy \
  --wasm target/wasm32v1-none/release/automation_hub.wasm \
  --source alice \
  --network testnet

# Save the contract ID output (starts with C...)
```

### Step 2: Deploy a Test Token (if needed)

You'll need a Stellar Asset Contract token address. You can:

**Option A: Use existing testnet token**
- Find testnet tokens at https://testnet.stellarx.com

**Option B: Deploy the fungible-allowlist example**
```bash
# Deploy the token contract
stellar contract deploy \
  --wasm target/wasm32v1-none/release/fungible_allowlist_example.wasm \
  --source alice \
  --network testnet

# Initialize it (save the contract ID from above)
stellar contract invoke \
  --id <TOKEN_CONTRACT_ID> \
  --source alice \
  --network testnet \
  -- \
  __constructor \
  --admin alice \
  --owner alice \
  --decimals 7 \
  --name "Test Token" \
  --symbol "TEST"
```

### Step 3: Test in the Frontend

1. Make sure dev server is running:
   ```bash
   npm run dev
   ```

2. Open http://localhost:5173 in your browser

3. Connect your wallet (use alice account)

4. Enter the deployed contract ID in the "Setup Contract" section

5. Click "Initialize Contract"

6. Create a test rule:
   - Token Address: Your deployed token contract ID
   - Min Balance: 1000000 (1 token with 7 decimals)
   - Interval: 60 (1 minute)
   - Recipient 1: Another testnet address (or alice for testing)
   - Recipient 1 BPS: 5000 (50%)
   - Recipient 2: Another testnet address
   - Recipient 2 BPS: 5000 (50%)

7. Execute the rule after the interval passes

## Contract Architecture

### Rule Structure
```rust
pub struct Rule {
    pub owner: Address,          // Rule creator
    pub token: Address,          // Token contract to distribute
    pub min_balance: i128,       // Amount to distribute each run
    pub trigger: Trigger,        // OnTick(seconds)
    pub recipients: Vec<Recipient>, // Who gets paid
    pub keeper_bps: u32,         // Reserved (not used in MVP)
    pub last_run_ts: u64,        // Last execution timestamp
    pub active: bool,            // Is rule active?
}
```

### Trigger Types
```rust
pub enum Trigger {
    OnTick(u64),  // Execute every N seconds
}
```

### Recipient Structure
```rust
pub struct Recipient {
    pub to: Address,   // Recipient address
    pub bps: u32,      // Basis points (10000 = 100%)
}
```

## How Execution Works

1. Check if rule is active
2. Verify OnTick interval has passed since last_run_ts
3. Check owner has min_balance of tokens
4. Split min_balance across recipients based on basis points
5. Call `token.transfer_from(owner -> recipient)` for each recipient
6. Update last_run_ts
7. Emit events (Executed, Paid, Skipped)

## Important Notes

- **Basis Points**: Must sum to 10,000 (100%)
  - 5000 = 50%
  - 2500 = 25%
  - 1000 = 10%
  - 100 = 1%

- **MVP Limitations**:
  - Only owner can execute (requires owner auth)
  - In production, you'd want keepers who can execute permissionlessly
  - keeper_bps is reserved for future keeper rewards

- **Token Approval**: The owner must approve the automation-hub contract to spend their tokens before execution will work

## Testing Workflow

1. **Deploy contracts** (automation-hub + test token)
2. **Initialize token** (if using example token)
3. **Mint tokens** to alice account
4. **Approve spending**:
   ```bash
   stellar contract invoke \
     --id <TOKEN_CONTRACT_ID> \
     --source alice \
     --network testnet \
     -- \
     approve \
     --from alice \
     --spender <AUTOMATION_HUB_CONTRACT_ID> \
     --amount 10000000 \
     --expiration_ledger 999999
   ```
5. **Create rule** via frontend
6. **Wait for interval** (or test immediately if interval=0)
7. **Execute rule** via frontend
8. **Verify transfers** in token contract

## Development Commands

```bash
# Rebuild contracts
stellar contract build

# Regenerate TypeScript clients
stellar contract bindings typescript \
  --wasm target/wasm32v1-none/release/automation_hub.wasm \
  --output-dir packages/automation-hub \
  --overwrite

# Build TypeScript package
cd packages/automation-hub && npm install && npm run build

# Run dev server
npm run dev
```

## What's Next?

### Phase 2 Ideas:
- [ ] Add more trigger types (OnBalance, OnPrice)
- [ ] Support for multiple trigger conditions (AND/OR logic)
- [ ] Keeper network for permissionless execution
- [ ] Rule templates and presets
- [ ] Historical execution logs
- [ ] Email/webhook notifications
- [ ] Support for NFT distributions
- [ ] Recurring DCA (Dollar Cost Averaging) strategies
- [ ] Conditional swaps integration

### Production Considerations:
- Add comprehensive error handling
- Implement keeper incentives (keeper_bps usage)
- Add rule pausing/emergency stop
- Optimize gas costs
- Add rule limits per user
- Implement governance for protocol parameters

## Resources

- Stellar Docs: https://developers.stellar.org
- Soroban SDK: https://docs.rs/soroban-sdk
- Scaffold Stellar: https://github.com/stellar/scaffold-soroban
- Token Standard: https://docs.rs/soroban-token-sdk

---

**Congratulations!** You've completed Phase 1 of building an automation platform on Stellar! 🚀
