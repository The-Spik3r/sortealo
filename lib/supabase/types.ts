export type RaffleStatus = "pending" | "paid" | "finished";

export type Raffle = {
  id: string;
  user_id: string;
  title: string;
  prize: string;
  participants: string[];
  status: RaffleStatus;
  winner: string | null;
  draw_date: string;
  created_at: string;
  finished_at: string | null;
};

export type RaffleInsert = Omit<
  Raffle,
  "id" | "created_at" | "finished_at" | "winner"
> & {
  winner?: string | null;
};

export type Database = {
  public: {
    Tables: {
      raffles: {
        Row: Raffle;
        Insert: RaffleInsert;
        Update: Partial<RaffleInsert>;
      };
    };
  };
};
