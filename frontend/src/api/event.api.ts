import axios, { AxiosInstance } from "axios";
import { EventModel, PurchaseResultModel } from "../models/event.model";

const DEFAULT_BASE_URL = "http://localhost:3000";

class EventApiClient {
  private readonly httpClient: AxiosInstance;

  public constructor(baseUrl: string = DEFAULT_BASE_URL) {
    this.httpClient = axios.create({ baseURL: baseUrl });
  }

  public async fetchEvents(signal?: AbortSignal): Promise<EventModel[]> {
    const response = await this.httpClient.get<EventModel[]>("/events", {
      signal,
    });
    return response.data;
  }

  public async purchaseTickets(
    eventId: string,
    quantity: number
  ): Promise<PurchaseResultModel> {
    const response = await this.httpClient.post<PurchaseResultModel>(
      "/events/purchase",
      {
        eventId,
        quantity,
      }
    );
    return response.data;
  }
}

export const eventApiClient = new EventApiClient(
  process.env.REACT_APP_API_BASE_URL
);
