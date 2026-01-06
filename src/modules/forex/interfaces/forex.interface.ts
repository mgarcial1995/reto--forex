export interface ForexLatestResponse {
  base: string;
  date: Date;
  rates: {
    EUR: number;
    GBP: number;
    JPY: number;
  };
}

export interface ForexHistoricalResponse {
  base: string;
  date: Date;
  rates: {
    EUR: number;
    GBP: number;
  };
}
