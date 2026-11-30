/** A terminal account refusal witnessed by the named native worker. Contains only a digest of its subscription identity. */
export interface QuotaObservation {
    worker: string;
    project: string;
    account: string;
    at: string;
    until: string;
    replaySafe: boolean;
    window: 'five_hour' | 'seven_day' | 'seven_day_opus';
    basis: 'provider' | 'cooldown';
}
