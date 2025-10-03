export interface EventModel {
  readonly id: string;
  readonly name: string;
  readonly place: string;
  readonly startDate: string;
  readonly ticketCount: number;
  readonly ticketPrice: number;
  readonly ticketsSold: number;
  readonly ticketsRemaining: number;
}

export interface TicketModel {
  readonly id: string;
  readonly ticketNumber: string;
}

export interface PurchaseResultModel {
  readonly orderId: string;
  readonly orderNumber: string;
  readonly createdAt: string;
  readonly tickets: TicketModel[];
}
