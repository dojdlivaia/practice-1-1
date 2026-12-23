export type OrderStatus = "new" | "processing" | "shipped" | "delivered" | "cancelled";

export function parseStatus(raw: string): OrderStatus | null {
  switch (raw) {
    case "new":
    case "processing":
    case "shipped":
    case "delivered":
    case "cancelled":
      return raw;
    default:
      return null;
  }
}

export function canTransition(from: OrderStatus, to: OrderStatus): boolean {
  return getNextStatuses(from).includes(to);
}

export function getNextStatuses(current: OrderStatus): OrderStatus[] {
  switch (current) {
    case "new": return ["processing", "cancelled"];
    case "processing": return ["shipped", "cancelled"];
    case "shipped": return ["delivered"];
    case "delivered":
    case "cancelled": return [];
  }
}
