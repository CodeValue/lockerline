/** One line of the nightly export. Times are ms unless the name says otherwise. */
export type Row = {
  id: string;
  locker: string;
  created_iso: string;
  ready_iso: string;
  ready_at: number;
  pickup_deadline: number;
  collected_at: number | null;
  returned_at?: number;
  sent_s: number;
};

export type Report = (rows: Row[], at: number) => unknown;
