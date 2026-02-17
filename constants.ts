
import { PaymentMethod, WalletSettings } from './types';

export const INITIAL_SETTINGS: WalletSettings = {
  bkashNumber: '01700-000000',
  nagadNumber: '01800-000000',
  bankDetails: 'KFV Corp, AC: 123456789, City Bank',
  minWithdraw: 500,
  maxWithdraw: 25000
};

export const AUTH_STORAGE_KEY = 'kfv_auth_user';
export const DATA_STORAGE_KEY = 'kfv_wallet_data';
