import { IsInt, IsUUID, Max, Min } from 'class-validator';

export class OrderTicketDto {
  @IsUUID()
  public eventId!: string;

  @IsInt()
  @Min(1)
  @Max(10)
  public quantity!: number;
}
