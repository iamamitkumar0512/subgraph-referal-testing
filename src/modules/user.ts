import { BigInt, Bytes } from "@graphprotocol/graph-ts";
import { User } from "../../generated/schema";
import { BIGINT_ZERO } from "../utils/constants";

export function getOrCreateUser(userAddress: Bytes): User {
  let user = User.load(userAddress);
  
  if (!user) {
    user = new User(userAddress);
    user.currentShares = BIGINT_ZERO;
    user.totalDeposited = BIGINT_ZERO;
    user.totalWithdrawn = BIGINT_ZERO;
    user.save();
  }
  
  return user;
}

export function updateUserOnDeposit(
  userAddress: Bytes,
  assets: BigInt,
  shares: BigInt
): void {
  let user = getOrCreateUser(userAddress);
  
  user.currentShares = user.currentShares.plus(shares);
  user.totalDeposited = user.totalDeposited.plus(assets);
  user.save();
}

export function updateUserOnWithdraw(
  userAddress: Bytes,
  assets: BigInt,
  shares: BigInt
): void {
  let user = getOrCreateUser(userAddress);
  
  user.currentShares = user.currentShares.minus(shares);
  user.totalWithdrawn = user.totalWithdrawn.plus(assets);
  user.save();
}
