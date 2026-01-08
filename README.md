# 🧮 Anchor Counter Program (Solana)

A simple **Counter smart contract** built using the **Solana Anchor framework**.  
This project demonstrates how to **initialize, increment, and decrement on-chain state** using Anchor, with clear tests and project structure.

---

## 🚀 Features

- ✅ Initialize a counter on-chain  
- ➕ Increment counter value  
- ➖ Decrement counter value  
- 🧪 Fully tested using Anchor + TypeScript  
- 🛠 Built with **Anchor v0.30.1**  
- ⚡ Written in **Rust + TypeScript**

---

## 📦 Tech Stack

- **Solana Blockchain**
- **Anchor Framework**
- **Rust**
- **TypeScript**
- **Mocha + Chai**

---


### 📄 File & Folder Explanation

- **programs/counter/src/lib.rs**  
  Contains the Solana smart contract logic (initialize, increment, decrement).

- **tests/counter.ts**  
  Anchor-based TypeScript tests that validate contract behavior.

- **Anchor.toml**  
  Anchor configuration file defining program IDs, clusters, and scripts.

- **Cargo.toml**  
  Rust workspace configuration for building Solana programs.

- **package.json**  
  Manages JavaScript/TypeScript dependencies used for testing.

- **README.md**  
  Documentation explaining the project, setup, and usage.

---



---

## 🧠 Smart Contract Explanation (Step by Step)

### 1️⃣ Import Anchor

```rust
use anchor_lang::prelude::*;
```
### 2 delcare id -- contract address where contract will deploy
```
```rust
declare_id!("B2pyk2jCv7wuPUZZnXFEkeHc1uc8vPbSrYYKThiHUBsW");
```
### 3 Import-----> #[program} for handling functions
```rust
#[program]
pub mod counter {
    use super::*;//use super used to importing everything *-->star means import everything 


    pub fn initialize_counter(ctx: Context<InitializeCounter>) -> Result<()> {
        ctx.accounts.counter.count = 0;
        Ok(())
    }
    pub fn increment_counter(ctx: Context<IncrementCounter>) -> Result<()> {
        ctx.accounts.counter.count += 1;
        Ok(())
    }
    pub fn decrement_counter(ctx: Context<DecrementCounter>) -> Result<()> {
        ctx.accounts.counter.count -= 1;
        Ok(())
    }
}
```
### 4 initilizing account structure means we creating a structre of data for the contract
```rust
#[account]
#[derive(InitSpace)]
pub struct Counter {
    pub count: i64,
}
```
### 5 Action want for particular changes
```rust
#[derive(Accounts)]
pub struct IncrementCounter<'info> {
    #[account(mut)]
    pub counter: Account<'info, Counter>,
}
#[derive(Accounts)]
pub struct DecrementCounter<'info> {
    #[account(mut)]
    pub counter: Account<'info, Counter>,
}
```
### 6 declaretion of initial data like singer , Account type 
```rust
#[derive(Accounts)]
pub struct InitializeCounter<'info> {
    #[account(mut)]
    pub payer: Signer<'info>,


    #[account(init,payer=payer,space = 8 + Counter::INIT_SPACE)]
    pub counter: Account<'info, Counter>,

    // when you want to create account then you need to specific this
    pub system_program: Program<'info, System>,
}
```

