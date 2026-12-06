export const LOTTERY_EVENT = "lottery:open";

export function openLottery() {
  window.dispatchEvent(new Event(LOTTERY_EVENT));
}
