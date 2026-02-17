
import React, { useState } from 'react';
import { Search, Filter, ArrowDownLeft, ArrowUpRight, Clock, CheckCircle2, AlertCircle, Download } from 'lucide-react';
import { User, Transaction, TransactionType, TransactionStatus } from '../types';

interface TransactionHistoryProps {
  user: User;
  transactions: Transaction[];
}

const TransactionHistory: React.FC<TransactionHistoryProps> = ({ user, transactions }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState<'ALL' | TransactionType>('ALL');

  const filteredTx = transactions
    .filter(tx => tx.userId === user.id)
    .filter(tx => typeFilter === 'ALL' || tx.type === typeFilter)
    .filter(tx => 
      tx.id.toLowerCase().includes(searchTerm.toLowerCase()) || 
      tx.method.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tx.transactionId?.toLowerCase().includes(searchTerm.toLowerCase())
    );

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Transaction History</h2>
          <p className="text-slate-500">Review all your wallet activities</p>
        </div>
        <button className="flex items-center gap-2 bg-white border border-slate-200 px-4 py-2 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-50 transition-colors">
          <Download size={16} />
          Export Statement
        </button>
      </div>

      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text"
            placeholder="Search by ID, method or TrxID..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 border border-slate-100 focus:bg-white focus:border-indigo-500 outline-none transition-all"
          />
        </div>
        <div className="flex gap-2">
          <select 
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value as any)}
            className="bg-slate-50 border border-slate-100 px-4 py-2.5 rounded-xl text-sm font-medium outline-none focus:border-indigo-500 transition-all"
          >
            <option value="ALL">All Types</option>
            <option value={TransactionType.DEPOSIT}>Deposits Only</option>
            <option value={TransactionType.WITHDRAW}>Withdrawals Only</option>
          </select>
          <button className="p-2.5 bg-slate-50 border border-slate-100 rounded-xl text-slate-600">
            <Filter size={20} />
          </button>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-slate-50 text-left text-slate-500 text-xs uppercase tracking-wider">
                <th className="px-6 py-4 font-bold">Transaction</th>
                <th className="px-6 py-4 font-bold">Amount</th>
                <th className="px-6 py-4 font-bold">Status</th>
                <th className="px-6 py-4 font-bold">Details</th>
                <th className="px-6 py-4 font-bold text-right">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredTx.map(tx => (
                <tr key={tx.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-3">
                      <div className={`p-2.5 rounded-xl ${tx.type === TransactionType.DEPOSIT ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'}`}>
                        {tx.type === TransactionType.DEPOSIT ? <ArrowDownLeft size={20} /> : <ArrowUpRight size={20} />}
                      </div>
                      <div>
                        <p className="font-bold text-slate-800">{tx.type}</p>
                        <p className="text-xs font-mono text-slate-400">{tx.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <p className={`text-lg font-black ${tx.type === TransactionType.DEPOSIT ? 'text-emerald-600' : 'text-rose-600'}`}>
                      {tx.type === TransactionType.DEPOSIT ? '+' : '-'} ৳{tx.amount.toLocaleString()}
                    </p>
                  </td>
                  <td className="px-6 py-5">
                    <StatusBadge status={tx.status} />
                  </td>
                  <td className="px-6 py-5">
                    <p className="text-sm font-semibold text-slate-700">{tx.method}</p>
                    <p className="text-xs text-slate-500">{tx.transactionId || tx.accountNumber}</p>
                  </td>
                  <td className="px-6 py-5 text-right">
                    <p className="text-sm font-medium text-slate-800">{new Date(tx.timestamp).toLocaleDateString()}</p>
                    <p className="text-xs text-slate-400">{new Date(tx.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
                  </td>
                </tr>
              ))}
              {filteredTx.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-6 py-20 text-center">
                    <div className="flex flex-col items-center gap-2">
                      <Clock size={48} className="text-slate-200" />
                      <p className="text-slate-400 font-medium">No transactions match your criteria.</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

const StatusBadge = ({ status }: { status: TransactionStatus }) => {
  const styles = {
    [TransactionStatus.PENDING]: 'bg-amber-50 text-amber-700 border-amber-100',
    [TransactionStatus.APPROVED]: 'bg-emerald-50 text-emerald-700 border-emerald-100',
    [TransactionStatus.REJECTED]: 'bg-rose-50 text-rose-700 border-rose-100',
  };
  const Icons = {
    [TransactionStatus.PENDING]: <Clock size={12} />,
    [TransactionStatus.APPROVED]: <CheckCircle2 size={12} />,
    [TransactionStatus.REJECTED]: <AlertCircle size={12} />,
  };
  return (
    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black border uppercase tracking-wider ${styles[status]}`}>
      {Icons[status]}
      {status}
    </span>
  );
};

export default TransactionHistory;
