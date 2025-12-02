import {
  Deposit as DepositEvent,
  Withdraw as WithdrawEvent,
  ProfitSnapshot as ProfitSnapshotEvent,
} from "../../generated/VaultV3/VaultV3";
import { Deposit, Withdrawal, ProfitSnapshot } from "../../generated/schema";
import { getOrCreateUser, updateUserOnDeposit, updateUserOnWithdraw } from "../modules/user";

export function handleDeposit(event: DepositEvent): void {
  // Create deposit transaction record
  let depositId = event.transaction.hash
    .toHexString()
    .concat("-")
    .concat(event.logIndex.toString());
  
  let deposit = new Deposit(depositId);
  deposit.user = event.params.owner;
  deposit.assets = event.params.assets;
  deposit.shares = event.params.shares;
  deposit.txHash = event.transaction.hash;
  deposit.blockNumber = event.block.number;
  deposit.timestamp = event.block.timestamp;
  deposit.save();
  
  // Update user stats
  updateUserOnDeposit(
    event.params.owner,
    event.params.assets,
    event.params.shares
  );
}

export function handleWithdraw(event: WithdrawEvent): void {
  // Create withdrawal transaction record
  let withdrawalId = event.transaction.hash
    .toHexString()
    .concat("-")
    .concat(event.logIndex.toString());
  
  let withdrawal = new Withdrawal(withdrawalId);
  withdrawal.user = event.params.owner;
  withdrawal.assets = event.params.assets;
  withdrawal.shares = event.params.shares;
  withdrawal.txHash = event.transaction.hash;
  withdrawal.blockNumber = event.block.number;
  withdrawal.timestamp = event.block.timestamp;
  withdrawal.save();
  
  // Update user stats
  updateUserOnWithdraw(
    event.params.owner,
    event.params.assets,
    event.params.shares
  );
}

export function handleProfitSnapshot(event: ProfitSnapshotEvent): void {
  // Create profit snapshot record
  let snapshotId = event.transaction.hash
    .toHexString()
    .concat("-")
    .concat(event.logIndex.toString());
  
  let snapshot = new ProfitSnapshot(snapshotId);
  snapshot.depositor = event.params.depositor;
  snapshot.assets = event.params.assets;
  snapshot.totalShares = event.params.totalShares;
  snapshot.totalAssets = event.params.totalAssets;
  snapshot.txHash = event.transaction.hash;
  snapshot.blockNumber = event.block.number;
  snapshot.timestamp = event.params.timestamp;
  snapshot.save();
}
