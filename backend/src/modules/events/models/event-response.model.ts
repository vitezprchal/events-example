export interface EventResponse {
  readonly id: string;
  readonly name: string;
  readonly place: string;
  readonly startDate: string;
  readonly ticketCount: number;
  readonly ticketPrice: number;
  readonly ticketsSold: number;
  readonly ticketsRemaining: number;
}
