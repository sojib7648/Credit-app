
import React, { useState } from 'react';
import { 
  Users, 
  Clock, 
  CheckCircle2, 
  XCircle, 
  Settings as SettingsIcon,
  ShieldAlert,
  Search,
  Check,
  X,
  CreditCard,
  Building
} from 'lucide-react';
import { User, Transaction, TransactionStatus, WalletSettings, TransactionType } from '../types';

interface AdminPanelProps {
  users: User[];
  transactions: Transaction[];
  settings: WalletSettings;
  setSettings: (s: WalletSettings) => void;
  updateTransactionStatus: (id: string, status: TransactionStatus) => void;
}

const AdminPanel: React.FC<AdminPanelProps> = ({ users, transactions, settings, setSettings, updateTransactionStatus }) => {
  const [activeTab, setActiveTab] = useState<'REQUESTS' | 'USERS' | 'SETTINGS'>('REQUESTS');
  const [searchTerm, setSearchTerm] = useState('');

  const pendingRequests = transactions.filter(tx => tx.status === TransactionStatus.PENDING);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-black text-slate-800">Admin Control Center</h2>
          <p className="text-slate-500">System-wide management and security</p>
        </div>
        <div className="flex bg-white border border-slate-200 p-1 rounded-xl shadow-sm">
          <TabBtn active={activeTab === 'REQUESTS'} onClick={() => setActiveTab('REQUESTS')} label="Requests" count={pendingRequests.length} />
          <TabBtn active={activeTab === 'USERS'} onClick={() => setActiveTab('USERS')} label="User List" />
          <TabBtn active={activeTab === 'SETTINGS'} onClick={() => setActiveTab('SETTINGS')} label="Settings" />
        </div>
      </div>

      {activeTab === 'REQUESTS' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <StatSmall label="Pending Approvals" value={pendingRequests.length.toString()} icon={<Clock className="text-amber-600" />} />
            <StatSmall label="Total Volume" value={`৳ ${transactions.filter(tx => tx.status === TransactionStatus.APPROVED).reduce((s, tx) => s + tx.amount, 0).toLocaleString()}`} icon={<CreditCard className="text-indigo-600" />} />
            <StatSmall label="System Users" value={users.length.toString()} icon={<Users className="text-emerald-600" />} />
          </div>

          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between">
              <h3 className="font-bold text-slate-800">Pending Approval Requests</h3>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                <input 
                  placeholder="Filter requests..."
                  className="pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm"
                />
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-slate-50/50 text-left text-slate-400 text-xs uppercase font-bold tracking-widest">
                    <th className="px-6 py-4">User / Date</th>
                    <th className="px-6 py-4">Type</th>
                    <th className="px-6 py-4">Method / Detail</th>
                    <th className="px-6 py-4">Amount</th>
                    <th className="px-6 py-4 text-center">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {pendingRequests.map(tx => (
                    <tr key={tx.id} className="hover:bg-slate-50/50">
                      <td className="px-6 py-4">
                        <p className="font-bold text-slate-800">{tx.userName}</p>
                        <p className="text-xs text-slate-400">{new Date(tx.timestamp).toLocaleString()}</p>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-black uppercase ${tx.type === TransactionType.DEPOSIT ? 'bg-indigo-100 text-indigo-700' : 'bg-rose-100 text-rose-700'}`}>
                          {tx.type}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <p className="text-sm font-semibold text-slate-700">{tx.method}</p>
                        <p className="text-xs font-mono text-indigo-600 font-bold">{tx.transactionId || tx.accountNumber}</p>
                      </td>
                      <td className="px-6 py-4">
                        <p className="text-lg font-black text-slate-900">৳ {tx.amount.toLocaleString()}</p>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center justify-center gap-2">
                          <button 
                            onClick={() => updateTransactionStatus(tx.id, TransactionStatus.APPROVED)}
                            className="p-2 bg-emerald-100 text-emerald-700 rounded-lg hover:bg-emerald-200 transition-colors"
                            title="Approve"
                          >
                            <Check size={18} />
                          </button>
                          <button 
                            onClick={() => updateTransactionStatus(tx.id, TransactionStatus.REJECTED)}
                            className="p-2 bg-rose-100 text-rose-700 rounded-lg hover:bg-rose-200 transition-colors"
                            title="Reject"
                          >
                            <X size={18} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {pendingRequests.length === 0 && (
                    <tr>
                      <td colSpan={5} className="px-6 py-12 text-center text-slate-400 italic">
                        No pending requests to process. Coffee break? ☕
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'USERS' && (
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-100">
            <h3 className="font-bold text-slate-800 mb-4">Registered Users</h3>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input 
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                placeholder="Search by name, mobile or email..."
                className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm"
              />
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-slate-50 text-slate-500 text-xs uppercase font-bold tracking-wider">
                  <th className="px-6 py-4">User</th>
                  <th className="px-6 py-4">Contact</th>
                  <th className="px-6 py-4">Balance</th>
                  <th className="px-6 py-4">Join Date</th>
                  <th className="px-6 py-4">Role</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {users.filter(u => u.name.toLowerCase().includes(searchTerm.toLowerCase()) || u.mobile.includes(searchTerm)).map(u => (
                  <tr key={u.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4 font-bold text-slate-800">{u.name}</td>
                    <td className="px-6 py-4">
                      <p className="text-sm font-medium">{u.mobile}</p>
                      <p className="text-xs text-slate-400">{u.email}</p>
                    </td>
                    <td className="px-6 py-4 font-black text-indigo-600">৳ {u.balance.toLocaleString()}</td>
                    <td className="px-6 py-4 text-sm text-slate-500">{new Date(u.createdAt).toLocaleDateString()}</td>
                    <td className="px-6 py-4">
                      {u.isAdmin ? (
                        <span className="bg-indigo-600 text-white text-[10px] px-2 py-0.5 rounded-full font-bold">ADMIN</span>
                      ) : (
                        <span className="bg-slate-100 text-slate-600 text-[10px] px-2 py-0.5 rounded-full font-bold">USER</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'SETTINGS' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
            <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2">
              <SettingsIcon size={24} className="text-indigo-600" />
              Payment Settings
            </h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">bKash Merchant Number</label>
                <input 
                  value={settings.bkashNumber}
                  onChange={e => setSettings({...settings, bkashNumber: e.target.value})}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Nagad Merchant Number</label>
                <input 
                  value={settings.nagadNumber}
                  onChange={e => setSettings({...settings, nagadNumber: e.target.value})}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Bank Details</label>
                <textarea 
                  rows={3}
                  value={settings.bankDetails}
                  onChange={e => setSettings({...settings, bankDetails: e.target.value})}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white outline-none"
                />
              </div>
            </div>
          </div>

          <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
            <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2">
              <ShieldAlert size={24} className="text-rose-600" />
              Transaction Limits
            </h3>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Min Withdrawal (৳)</label>
                <input 
                  type="number"
                  value={settings.minWithdraw}
                  onChange={e => setSettings({...settings, minWithdraw: parseInt(e.target.value)})}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Max Withdrawal (৳)</label>
                <input 
                  type="number"
                  value={settings.maxWithdraw}
                  onChange={e => setSettings({...settings, maxWithdraw: parseInt(e.target.value)})}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white outline-none"
                />
              </div>
            </div>

            <div className="p-4 bg-amber-50 rounded-2xl border border-amber-100 mt-4">
              <p className="text-xs text-amber-800 font-medium">
                Note: These settings are applied system-wide instantly. Ensure all merchant numbers are accurate before saving.
              </p>
            </div>
            
            <button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 rounded-xl shadow-lg transition-all">
              Save All Changes
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

const TabBtn = ({ active, onClick, label, count }: { active: boolean, onClick: () => void, label: string, count?: number }) => (
  <button 
    onClick={onClick}
    className={`px-6 py-2 rounded-lg text-sm font-bold transition-all flex items-center gap-2 ${active ? 'bg-indigo-600 text-white shadow-md shadow-indigo-200' : 'text-slate-500 hover:text-slate-800 hover:bg-slate-50'}`}
  >
    {label}
    {count !== undefined && count > 0 && (
      <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${active ? 'bg-white text-indigo-600' : 'bg-indigo-600 text-white'}`}>
        {count}
      </span>
    )}
  </button>
);

const StatSmall = ({ label, value, icon }: { label: string, value: string, icon: React.ReactNode }) => (
  <div className="bg-white p-5 rounded-2xl border border-slate-200 flex items-center gap-4">
    <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center border border-slate-100">
      {icon}
    </div>
    <div>
      <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">{label}</p>
      <p className="text-xl font-black text-slate-900">{value}</p>
    </div>
  </div>
);

export default AdminPanel;
