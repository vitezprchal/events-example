export interface TicketResult {
  readonly id: string;
  readonly ticketNumber: string;
}

export interface PurchaseResult {
  readonly orderId: string;
  readonly orderNumber: string;
  readonly createdAt: string;
  readonly tickets: TicketResult[];
}
