export type AccountState =
  | { status: "active"; balance: number }
  | { status: "frozen"; balance: number; reason: string }
  | { status: "closed"; closedAt: string };

export function canWithdraw(state: AccountState): boolean {
  return state.status === "active";
}

export function getStatusMessage(state: AccountState): string {
  switch (state.status) {
    case "active":
      return `Счёт активен. Баланс: ${state.balance} руб.`;
    case "frozen":
      return `Счёт заморожен. Причина: ${state.reason}. Баланс: ${state.balance} руб.`;
    case "closed":
      return `Счёт закрыт с ${state.closedAt}`;
  }
}

export function freezeAccount(state: AccountState, reason: string): AccountState {
  if (state.status !== "active") return state;
  return { status: "frozen", balance: state.balance, reason };
}
