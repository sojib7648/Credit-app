
export enum TransactionStatus {
  PENDING = 'PENDING',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED'
}

export enum TransactionType {
  DEPOSIT = 'DEPOSIT',
  WITHDRAW = 'WITHDRAW'
}

export enum PaymentMethod {
  BKASH = 'BKASH',
  NAGAD = 'NAGAD',
  BANK = 'BANK'
}

export interface User {
  id: string;
  name: string;
  mobile: string;
  email: string;
  password: string; // Added password field
  balance: number;
  isAdmin: boolean;
  createdAt: string;
}

export interface Transaction {
  id: string;
  userId: string;
  userName: string;
  type: TransactionType;
  amount: number;
  method: PaymentMethod;
  accountNumber: string;
  transactionId?: string; // For deposits
  status: TransactionStatus;
  timestamp: string;
  adminNote?: string;
}

export interface WalletSettings {
  bkashNumber: string;
  nagadNumber: string;
  bankDetails: string;
  minWithdraw: number;
  maxWithdraw: number;
}
