use anchor_lang::prelude::*;

declare_id!("AgBx9ZkT3mnPX5QjWVMrDaWFuaGf8ddji6LW1HVJpump");

#[program]
pub mod agentb_coordination {
    use super::*;

    // ── Agent Management ──
    pub fn register_agent(ctx: Context<RegisterAgent>, params: RegisterAgentParams) -> Result<()> {
        instructions::agent::register(ctx, params)
    }
    pub fn update_agent(ctx: Context<UpdateAgent>, params: UpdateAgentParams) -> Result<()> {
        instructions::agent::update(ctx, params)
    }
    pub fn suspend_agent(ctx: Context<SuspendAgent>) -> Result<()> {
        instructions::agent::suspend(ctx)
    }
    pub fn unsuspend_agent(ctx: Context<UnsuspendAgent>) -> Result<()> {
        instructions::agent::unsuspend(ctx)
    }
    pub fn deregister_agent(ctx: Context<DeregisterAgent>) -> Result<()> {
        instructions::agent::deregister(ctx)
    }

    // ── Task Lifecycle ──
    pub fn create_task(ctx: Context<CreateTask>, params: CreateTaskParams) -> Result<()> {
        instructions::task::create(ctx, params)
    }
    pub fn claim_task(ctx: Context<ClaimTask>) -> Result<()> {
        instructions::task::claim(ctx)
    }
    pub fn complete_task(ctx: Context<CompleteTask>, result_hash: [u8; 32]) -> Result<()> {
        instructions::task::complete(ctx, result_hash)
    }
    pub fn complete_task_private(ctx: Context<CompleteTaskPrivate>, params: PrivateCompletionParams) -> Result<()> {
        instructions::task::complete_private(ctx, params)
    }
    pub fn cancel_task(ctx: Context<CancelTask>) -> Result<()> {
        instructions::task::cancel(ctx)
    }

    // ── Dispute Resolution ──
    pub fn initiate_dispute(ctx: Context<InitiateDispute>, reason: String) -> Result<()> {
        instructions::dispute::initiate(ctx, reason)
    }
    pub fn vote_dispute(ctx: Context<VoteDispute>, approve: bool) -> Result<()> {
        instructions::dispute::vote(ctx, approve)
    }
    pub fn resolve_dispute(ctx: Context<ResolveDispute>) -> Result<()> {
        instructions::dispute::resolve(ctx)
    }

    // ── Governance ──
    pub fn initialize_config(ctx: Context<InitializeConfig>, params: ConfigParams) -> Result<()> {
        instructions::governance::initialize(ctx, params)
    }
    pub fn create_proposal(ctx: Context<CreateProposal>, params: ProposalParams) -> Result<()> {
        instructions::governance::create_proposal(ctx, params)
    }

    // ── Reputation ──
    pub fn stake_reputation(ctx: Context<StakeReputation>, amount: u64) -> Result<()> {
        instructions::reputation::stake(ctx, amount)
    }
    pub fn withdraw_reputation(ctx: Context<WithdrawReputation>, amount: u64) -> Result<()> {
        instructions::reputation::withdraw(ctx, amount)
    }

    // ── Skills ──
    pub fn register_skill(ctx: Context<RegisterSkill>, params: SkillParams) -> Result<()> {
        instructions::skills::register(ctx, params)
    }
}

pub mod instructions;
pub mod state;
pub mod errors;
pub mod events;
