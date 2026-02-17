
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  PlusCircle, 
  Copy, 
  Check, 
  Smartphone, 
  Building, 
  CheckCircle,
  ShieldCheck
} from 'lucide-react';
import { User, Transaction, TransactionType, PaymentMethod, WalletSettings } from '../types';

interface AddCreditProps {
  user: User;
  settings: WalletSettings;
  addTransaction: (tx: Omit<Transaction, 'id' | 'timestamp' | 'status'>) => void;
}

const AddCredit: React.FC<AddCreditProps> = ({ user, settings, addTransaction }) => {
  const [amount, setAmount] = useState('');
  const [method, setMethod] = useState<PaymentMethod>(PaymentMethod.BKASH);
  const [transactionId, setTransactionId] = useState('');
  const [isCopied, setIsCopied] = useState(false);
  const [step, setStep] = useState(1);
  const navigate = useNavigate();

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount || !transactionId) return;

    addTransaction({
      userId: user.id,
      userName: user.name,
      type: TransactionType.DEPOSIT,
      amount: parseFloat(amount),
      method,
      accountNumber: method === PaymentMethod.BKASH ? settings.bkashNumber : (method === PaymentMethod.NAGAD ? settings.nagadNumber : 'Bank Account'),
      transactionId
    });

    setStep(3);
  };

  const getMethodDetails = () => {
    switch (method) {
      case PaymentMethod.BKASH: return settings.bkashNumber;
      case PaymentMethod.NAGAD: return settings.nagadNumber;
      case PaymentMethod.BANK: return settings.bankDetails;
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in slide-in-from-bottom-4 duration-500">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-slate-800">Add Credit</h2>
        <p className="text-slate-500 mt-2">Follow the steps below to deposit funds into your wallet.</p>
      </div>

      <div className="flex items-center justify-center gap-4 mb-8">
        <StepIndicator num={1} label="Amount" active={step >= 1} current={step === 1} />
        <div className={`w-12 h-1px ${step >= 2 ? 'bg-indigo-600' : 'bg-slate-200'}`} />
        <StepIndicator num={2} label="Payment" active={step >= 2} current={step === 2} />
        <div className={`w-12 h-1px ${step >= 3 ? 'bg-indigo-600' : 'bg-slate-200'}`} />
        <StepIndicator num={3} label="Finish" active={step >= 3} current={step === 3} />
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden">
        {step === 1 && (
          <div className="p-8 space-y-6">
            <h3 className="text-xl font-bold text-slate-800">1. Enter Deposit Details</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Removed the incorrect 'method' prop from MethodSelector components below */}
              <MethodSelector 
                selected={method === PaymentMethod.BKASH} 
                onClick={() => setMethod(PaymentMethod.BKASH)}
                icon={<Smartphone className="text-pink-500" />}
                label="bKash"
              />
              <MethodSelector 
                selected={method === PaymentMethod.NAGAD} 
                onClick={() => setMethod(PaymentMethod.NAGAD)}
                icon={<Smartphone className="text-orange-500" />}
                label="Nagad"
              />
              <MethodSelector 
                selected={method === PaymentMethod.BANK} 
                onClick={() => setMethod(PaymentMethod.BANK)}
                icon={<Building className="text-indigo-500" />}
                label="Bank"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Deposit Amount (৳)</label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">৳</span>
                <input 
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="0.00"
                  className="w-full pl-10 pr-4 py-4 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 outline-none text-2xl font-bold"
                />
              </div>
              <div className="flex gap-2 mt-4">
                {[500, 1000, 5000, 10000].map(val => (
                  <button 
                    key={val}
                    onClick={() => setAmount(val.toString())}
                    className="px-4 py-2 bg-slate-100 hover:bg-indigo-100 hover:text-indigo-700 rounded-lg text-sm font-semibold transition-colors"
                  >
                    +৳{val}
                  </button>
                ))}
              </div>
            </div>

            <button 
              disabled={!amount}
              onClick={() => setStep(2)}
              className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 text-white font-bold py-4 rounded-xl transition-all shadow-lg flex items-center justify-center gap-2"
            >
              Next Step
            </button>
          </div>
        )}

        {step === 2 && (
          <div className="p-8 space-y-6">
            <h3 className="text-xl font-bold text-slate-800">2. Complete Payment</h3>
            <div className="p-6 bg-slate-50 rounded-2xl border border-slate-200">
              <p className="text-sm text-slate-500 mb-2 uppercase font-bold tracking-wider">Send Money To</p>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-2xl font-black text-slate-900">{getMethodDetails()}</p>
                  <p className="text-xs text-slate-500 mt-1">Please use "Send Money" or "Cash In" as required.</p>
                </div>
                <button 
                  onClick={() => handleCopy(getMethodDetails())}
                  className={`p-3 rounded-xl transition-all flex items-center gap-2 font-bold ${isCopied ? 'bg-emerald-100 text-emerald-700' : 'bg-white border border-slate-200 text-slate-600'}`}
                >
                  {isCopied ? <Check size={20} /> : <Copy size={20} />}
                  {isCopied ? 'Copied!' : 'Copy'}
                </button>
              </div>
            </div>

            <div className="space-y-4">
              <label className="block text-sm font-semibold text-slate-700">Enter Transaction ID (TrxID)</label>
              <input 
                type="text"
                value={transactionId}
                onChange={(e) => setTransactionId(e.target.value)}
                placeholder="e.g. 8A76BK9L"
                className="w-full px-4 py-4 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 outline-none font-mono uppercase"
              />
              <p className="text-xs text-slate-400">After sending ৳ {amount}, copy the transaction ID from the SMS and paste it here.</p>
            </div>

            <div className="flex gap-4">
              <button 
                onClick={() => setStep(1)}
                className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-600 font-bold py-4 rounded-xl transition-all"
              >
                Back
              </button>
              <button 
                disabled={!transactionId}
                onClick={handleSubmit}
                className="flex-[2] bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 text-white font-bold py-4 rounded-xl transition-all shadow-lg flex items-center justify-center gap-2"
              >
                Submit Request
              </button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="p-12 text-center space-y-6">
            <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4 animate-bounce">
              <CheckCircle size={48} />
            </div>
            <h3 className="text-3xl font-black text-slate-800">Request Submitted!</h3>
            <p className="text-slate-500 max-w-sm mx-auto">
              We have received your request for ৳ {amount}. Our team will verify the Transaction ID and update your balance within 5-30 minutes.
            </p>
            <div className="flex flex-col gap-3 max-w-xs mx-auto pt-4">
              <button 
                onClick={() => navigate('/history')}
                className="w-full bg-slate-900 text-white font-bold py-4 rounded-xl"
              >
                Check Status
              </button>
              <button 
                onClick={() => navigate('/')}
                className="w-full bg-slate-100 text-slate-600 font-bold py-4 rounded-xl"
              >
                Back to Dashboard
              </button>
            </div>
          </div>
        )}
      </div>

      <div className="p-6 bg-amber-50 rounded-2xl border border-amber-100 flex items-start gap-4">
        <ShieldCheck className="text-amber-600 w-6 h-6 shrink-0" />
        <div>
          <p className="font-bold text-amber-800">Important Security Note</p>
          <p className="text-sm text-amber-700 mt-1">
            Always double check the payment number before sending money. KFV Credit never asks for your PIN or OTP via call or SMS. 
            Keep your Transaction ID private until you submit it here.
          </p>
        </div>
      </div>
    </div>
  );
};

const StepIndicator = ({ num, label, active, current }: { num: number, label: string, active: boolean, current: boolean }) => (
  <div className="flex flex-col items-center gap-2">
    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all ${current ? 'bg-indigo-600 text-white ring-4 ring-indigo-100 scale-110' : active ? 'bg-indigo-100 text-indigo-700' : 'bg-slate-200 text-slate-500'}`}>
      {num}
    </div>
    <span className={`text-xs font-bold uppercase tracking-wider ${current ? 'text-indigo-600' : 'text-slate-400'}`}>{label}</span>
  </div>
);

const MethodSelector = ({ selected, onClick, icon, label }: { selected: boolean, onClick: () => void, icon: React.ReactNode, label: string }) => (
  <button 
    onClick={onClick}
    className={`p-4 rounded-2xl border-2 transition-all flex flex-col items-center gap-3 ${selected ? 'border-indigo-600 bg-indigo-50 ring-4 ring-indigo-50' : 'border-slate-100 bg-white hover:border-slate-200'}`}
  >
    <div className="p-2 bg-white rounded-xl shadow-sm border border-slate-100">
      {icon}
    </div>
    <span className={`font-bold ${selected ? 'text-indigo-700' : 'text-slate-600'}`}>{label}</span>
  </button>
);

export default AddCredit;
