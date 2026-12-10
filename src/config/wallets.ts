import { RealTimeBalanceTracker } from './modules/real-time-balance-tracker';

export const wallets = [
  { id: 1, name: 'Ethereum', tracker: RealTimeBalanceTracker, config: { apiKey: 'your-api-key' } }
];