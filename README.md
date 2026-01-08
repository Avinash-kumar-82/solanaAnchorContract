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



