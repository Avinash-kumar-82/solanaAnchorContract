import * as anchor from "@coral-xyz/anchor";
import { Program } from "@coral-xyz/anchor";
import { Counter } from "../target/types/counter";
import { expect } from "chai";
import NodeWallet from "@coral-xyz/anchor/dist/cjs/nodewallet";
import { Keypair } from "@solana/web3.js";

describe("Counter Program Test", () => {
  const provider = anchor.AnchorProvider.env();
  anchor.setProvider(provider);

  const program = anchor.workspace.Counter as Program<Counter>;
  const adminWallet = (provider.wallet as NodeWallet).payer;

  const counterKeypair = Keypair.generate();

  it("Initializes counter", async () => {
    await program.methods
      .initializeCounter()
      .accounts({
        payer: adminWallet.publicKey,
        counter: counterKeypair.publicKey,
        // ❌ systemProgram REMOVED
      })
      .signers([counterKeypair])
      .rpc();

    const counterAccount = await program.account.counter.fetch(
      counterKeypair.publicKey
    );

    expect(counterAccount.count.toNumber()).to.equal(0);
  });

  it("Increments counter", async () => {
    await program.methods
      .incrementCounter()
      .accounts({
        counter: counterKeypair.publicKey,
      })
      .rpc();

    const counterAccount = await program.account.counter.fetch(
      counterKeypair.publicKey
    );

    expect(counterAccount.count.toNumber()).to.equal(1);
  });

  it("Decrements counter", async () => {
    await program.methods
      .decrementCounter()
      .accounts({
        counter: counterKeypair.publicKey,
      })
      .rpc();

    const counterAccount = await program.account.counter.fetch(
      counterKeypair.publicKey
    );

    expect(counterAccount.count.toNumber()).to.equal(0);
  });
});
