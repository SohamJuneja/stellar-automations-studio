# Automations Studio 🤖

A decentralized automation platform built on **Stellar Blockchain** using Soroban smart contracts. Create rule-based token distributions with time-based triggers and multi-recipient splits.

## 🌟 Features

- **Rule-Based Automation**: Define custom rules for automated token distributions
- **Time-Based Triggers**: Execute rules at specified intervals (OnTick)
- **Multi-Recipient Splits**: Distribute tokens to multiple addresses using basis points
- **Balance Conditions**: Only execute when minimum balance requirements are met
- **Owner Control**: Create, activate, and deactivate rules with full ownership
- **React Frontend**: Modern UI built with Stellar Design System
- **TypeScript Integration**: Fully typed contract bindings

## 📦 What's Included

### Smart Contracts (Rust/Soroban)

1. **automation-hub** ⭐ - Our custom automation contract
   - Rule creation and management
   - Time-based execution triggers
   - Multi-recipient token splits
   - Event emission for tracking

2. **fungible-allowlist** - Example token contract
3. **nft-enumerable** - Example NFT contract  
4. **guess-the-number** - Example game contract

### Frontend (React + TypeScript)

- Interactive UI for creating automation rules
- Wallet integration with Stellar Wallet Kit
- Contract deployment and initialization interface
- Real-time transaction status updates

## 🚀 Quick Start

### Prerequisites

- **Rust** 1.91.0+ with `wasm32v1-none` target
- **Node.js** 22.11.0+ (via nvm recommended)
- **Stellar CLI** 23.1.2+
- **WSL2 Ubuntu** (if on Windows)

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd automations-studio

# Install dependencies
npm install

# Build contracts
stellar contract build

# Generate TypeScript bindings
stellar contract bindings typescript \
  --wasm target/wasm32v1-none/release/automation_hub.wasm \
  --output-dir packages/automation-hub \
  --overwrite

# Build TypeScript packages
cd packages/automation-hub && npm install && npm run build
cd ../..

# Start dev server
npm run dev
```

## 📖 Usage

### 1. Deploy the Contract

```bash
# Deploy to Testnet
stellar contract deploy \
  --wasm target/wasm32v1-none/release/automation_hub.wasm \
  --source alice \
  --network testnet

# Save the contract ID (starts with C...)
```

### 2. Initialize the Contract

Open http://localhost:5173 and:
1. Connect your Stellar wallet
2. Enter the deployed contract ID
3. Click "Initialize Contract"

### 3. Create an Automation Rule

Fill in the form:
- **Token Address**: Stellar Asset Contract address (C...)
- **Min Balance**: Amount to distribute (in stroops)
- **Interval**: Seconds between executions
- **Recipients**: Up to N addresses with basis points (must sum to 10,000)

Example: Split 1,000,000 stroops every hour (3600 seconds) as 60/40 between two recipients.

### 4. Execute Rules

Rules execute when:
- Interval has passed since last execution
- Owner has minimum balance of tokens
- Rule is active
- Owner authorizes the transaction

## 🏗️ Architecture

### Rule Structure

```rust
pub struct Rule {
    pub owner: Address,          // Rule creator
    pub token: Address,          // Token to distribute
    pub min_balance: i128,       // Required balance
    pub trigger: Trigger,        // OnTick(seconds)
    pub recipients: Vec<Recipient>, // Distribution list
    pub keeper_bps: u32,         // Reserved for keepers
    pub last_run_ts: u64,        // Last execution
    pub active: bool,            // Is active?
}
```

### Trigger Types

```rust
pub enum Trigger {
    OnTick(u64),  // Execute every N seconds
}
```

### Recipients

```rust
pub struct Recipient {
    pub to: Address,   // Recipient address
    pub bps: u32,      // Basis points (10000 = 100%)
}
```

## 🎯 Use Cases

- **Payroll**: Automated salary distributions
- **DCA (Dollar Cost Averaging)**: Recurring investment strategies
- **Revenue Sharing**: Automatic profit distribution to stakeholders
- **Subscription Payments**: Recurring charges for services
- **Liquidity Provision**: Scheduled LP token deposits

## 📝 Contract Functions

- `init()` - Initialize storage
- `create_rule()` - Create new automation rule (owner only)
- `set_active()` - Enable/disable rules (owner only)
- `get_rule()` - Fetch rule details
- `execute()` - Execute rule if conditions met

## 🔒 Security

- Owner authentication required for all write operations
- Basis points validation (must sum to 10,000)
- Balance checks before execution
- Event emission for auditability

## 🛠️ Development

```bash
# Rebuild contracts
stellar contract build

# Run tests
cargo test --manifest-path contracts/automation-hub/Cargo.toml

# Generate fresh TypeScript bindings
stellar contract bindings typescript --wasm <path> --output-dir <dir> --overwrite

# Lint
npm run lint

# Build for production
npm run build
```

## 📚 Documentation

- [Phase 1 Complete Guide](./PHASE1-COMPLETE.md) - Detailed deployment instructions
- [Stellar Docs](https://developers.stellar.org)
- [Soroban SDK](https://docs.rs/soroban-sdk)
- [Scaffold Stellar](https://github.com/stellar/scaffold-soroban)

## 🗺️ Roadmap

### Phase 2 (Planned)
- [ ] Additional trigger types (OnBalance, OnPrice)
- [ ] Keeper network for permissionless execution
- [ ] Multi-condition triggers (AND/OR logic)
- [ ] Rule templates and presets
- [ ] Historical execution logs
- [ ] Webhook notifications
- [ ] NFT distribution support
- [ ] Swap integration

## 🤝 Contributing

Contributions are welcome! Please read [CONTRIBUTING.md](./CONTRIBUTING.md) for details.

## 📄 License

This project is licensed under the Apache License 2.0 - see the [LICENSE](./LICENSE) file for details.

## 🙏 Acknowledgments

- Built with [Stellar Scaffold](https://github.com/stellar/scaffold-soroban)
- Powered by [Soroban Smart Contracts](https://stellar.org/soroban)
- UI components from [Stellar Design System](https://github.com/stellar/design-system)

## 🔗 Links

- [Stellar Website](https://stellar.org)
- [Soroban Docs](https://soroban.stellar.org)
- [Testnet Friendbot](https://laboratory.stellar.org/#account-creator?network=test)

---

**Built with ❤️ on Stellar**
