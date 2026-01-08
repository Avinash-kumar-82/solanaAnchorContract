use anchor_lang::prelude::*;

declare_id!("B2pyk2jCv7wuPUZZnXFEkeHc1uc8vPbSrYYKThiHUBsW");

#[program]
pub mod counter {
    use super::*;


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


#[account]
#[derive(InitSpace)]
pub struct Counter {
    pub count: i64,
}


#[derive(Accounts)]
pub struct InitializeCounter<'info> {
    #[account(mut)]
    pub payer: Signer<'info>,


    #[account(init,payer=payer,space = 8 + Counter::INIT_SPACE)]
    pub counter: Account<'info, Counter>,

    // when you want to create account then you need to specific this
    pub system_program: Program<'info, System>,
}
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



