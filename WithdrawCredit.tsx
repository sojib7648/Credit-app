
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ArrowUpCircle, 
  Wallet, 
  Smartphone, 
  Building, 
  AlertTriangle,
  CheckCircle,
  Info
} from 'lucide-react';
import { User, Transaction, TransactionType, PaymentMethod, WalletSettings } from '../types';

interface WithdrawCreditProps {
  user: User;
  settings: WalletSettings;
  addTransaction: (tx: Omit<Transaction, 'id' | 'timestamp' | 'status'>) => void;
}

const WithdrawCredit: React.FC<WithdrawCreditProps> = ({ user, settings, addTransaction }) => {
  const [amount, setAmount] = useState('');
  const [method, setMethod] = useState<PaymentMethod>(PaymentMethod.BKASH);
  const [accountNumber, setAccountNumber] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const withdrawAmt = parseFloat(amount);
    
    if (withdrawAmt < settings.minWithdraw) {
      alert(`Minimum withdrawal is ৳ ${settings.minWithdraw}`);
      return;
    }
    if (withdrawAmt > user.balance) {
      alert('Insufficient balance!');
      return;
    }

    addTransaction({
      userId: user.id,
      userName: user.name,
      type: TransactionType.WITHDRAW,
      amount: withdrawAmt,
      method,
      accountNumber
    });

    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="max-w-md mx-auto py-12 text-center space-y-6 animate-in zoom-in duration-300">
        <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
          <CheckCircle size={48} />
        </div>
        <h3 className="text-3xl font-black text-slate-800">Request Sent</h3>
        <p className="text-slate-500">
          Your withdrawal request for ৳ {amount} is being processed. It usually takes 1-2 hours for approval.
        </p>
        <button 
          onClick={() => navigate('/')}
          className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 rounded-xl transition-all"
        >
          Back to Dashboard
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-8 animate-in slide-in-from-bottom-4 duration-500">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-slate-800">Withdraw Funds</h2>
        <p className="text-slate-500 mt-2">Transfer money from your wallet to your personal account.</p>
      </div>

      <div className="bg-indigo-600 rounded-3xl p-8 text-white flex items-center justify-between shadow-lg shadow-indigo-200">
        <div>
          <p className="text-indigo-100 text-sm font-medium uppercase tracking-wider mb-1">Available Balance</p>
          <h3 className="text-4xl font-black">৳ {user.balance.toLocaleString()}</h3>
        </div>
        <Wallet size={48} className="opacity-20" />
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 shadow-xl p-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-4">
            <label className="block text-sm font-bold text-slate-700">Withdrawal Amount</label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold text-xl">৳</span>
              <input 
                type="number"
                required
                min={settings.minWithdraw}
                max={user.balance}
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0.00"
                className="w-full pl-10 pr-4 py-4 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 outline-none text-2xl font-bold"
              />
            </div>
            <p className="text-xs text-slate-400">Min: ৳ {settings.minWithdraw} | Max: ৳ {settings.maxWithdraw}</p>
          </div>

          <div className="space-y-4">
            <label className="block text-sm font-bold text-slate-700">Payment Method</label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <MethodBtn selected={method === PaymentMethod.BKASH} onClick={() => setMethod(PaymentMethod.BKASH)} label="bKash" icon={<Smartphone size={18} />} />
              <MethodBtn selected={method === PaymentMethod.NAGAD} onClick={() => setMethod(PaymentMethod.NAGAD)} label="Nagad" icon={<Smartphone size={18} />} />
              <MethodBtn selected={method === PaymentMethod.BANK} onClick={() => setMethod(PaymentMethod.BANK)} label="Bank" icon={<Building size={18} />} />
            </div>
          </div>

          <div className="space-y-4">
            <label className="block text-sm font-bold text-slate-700">Account Number / Details</label>
            <input 
              type="text"
              required
              value={accountNumber}
              onChange={(e) => setAccountNumber(e.target.value)}
              placeholder={method === PaymentMethod.BANK ? "A/C Name, Number, Bank, Branch" : "01XXXXXXXXX"}
              className="w-full px-4 py-4 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 outline-none"
            />
          </div>

          <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 flex gap-3 items-start">
            <Info className="text-slate-400 shrink-0 mt-0.5" size={18} />
            <p className="text-xs text-slate-500 italic">
              Withdrawals are processed manually by our admin team for security. Please ensure your account details are correct to avoid delays.
            </p>
          </div>

          <button 
            type="submit"
            className="w-full bg-slate-900 hover:bg-black text-white font-bold py-4 rounded-xl transition-all shadow-lg flex items-center justify-center gap-2"
          >
            <ArrowUpCircle size={20} />
            Confirm Withdrawal
          </button>
        </form>
      </div>

      <div className="bg-rose-50 p-6 rounded-2xl border border-rose-100 flex items-start gap-4">
        <AlertTriangle className="text-rose-600 w-6 h-6 shrink-0" />
        <div>
          <p className="font-bold text-rose-800">Check Your Details</p>
          <p className="text-sm text-rose-700 mt-1">
            Incorrect account details can lead to permanent loss of funds. KFV Credit is not responsible for money sent to wrong accounts provided by users.
          </p>
        </div>
      </div>
    </div>
  );
};

const MethodBtn = ({ selected, onClick, label, icon }: { selected: boolean, onClick: () => void, label: string, icon: React.ReactNode }) => (
  <button 
    type="button"
    onClick={onClick}
    className={`p-3 rounded-xl border-2 transition-all flex items-center justify-center gap-2 font-bold ${selected ? 'border-indigo-600 bg-indigo-50 text-indigo-700' : 'border-slate-100 bg-white text-slate-500 hover:border-slate-200'}`}
  >
    {icon}
    {label}
  </button>
);

export default WithdrawCredit;
