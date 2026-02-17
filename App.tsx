
import React, { useState, useEffect, useCallback } from 'react';
import { HashRouter, Routes, Route, Navigate, Link, useNavigate } from 'react-router-dom';
import { 
  Wallet, 
  History, 
  PlusCircle, 
  ArrowUpCircle, 
  LayoutDashboard, 
  Users, 
  Settings, 
  LogOut, 
  Menu, 
  X,
  ShieldCheck,
  Smartphone,
  MessageSquare
} from 'lucide-react';
import { User, Transaction, TransactionType, TransactionStatus, PaymentMethod, WalletSettings } from './types';
import { INITIAL_SETTINGS, AUTH_STORAGE_KEY, DATA_STORAGE_KEY } from './constants';

// --- Pages ---
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import Dashboard from './pages/Dashboard';
import AddCredit from './pages/AddCredit';
import WithdrawCredit from './pages/WithdrawCredit';
import TransactionHistory from './pages/TransactionHistory';
import AdminPanel from './pages/AdminPanel';
import ContactUs from './pages/ContactUs';

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const saved = localStorage.getItem(AUTH_STORAGE_KEY);
    return saved ? JSON.parse(saved) : null;
  });

  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    const saved = localStorage.getItem(DATA_STORAGE_KEY + '_tx');
    return saved ? JSON.parse(saved) : [];
  });

  const [allUsers, setAllUsers] = useState<User[]>(() => {
    const saved = localStorage.getItem(DATA_STORAGE_KEY + '_users');
    if (saved) return JSON.parse(saved);
    // Initial Admin
    const initialAdmin: User = {
      id: 'admin-1',
      name: 'Super Admin',
      mobile: '01711223344',
      email: 'admin@kfv.com',
      password: 'admin123', // Default admin password
      balance: 100000,
      isAdmin: true,
      createdAt: new Date().toISOString()
    };
    return [initialAdmin];
  });

  const [settings, setSettings] = useState<WalletSettings>(() => {
    const saved = localStorage.getItem(DATA_STORAGE_KEY + '_settings');
    return saved ? JSON.parse(saved) : INITIAL_SETTINGS;
  });

  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Persistence
  useEffect(() => {
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(currentUser));
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem(DATA_STORAGE_KEY + '_tx', JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem(DATA_STORAGE_KEY + '_users', JSON.stringify(allUsers));
  }, [allUsers]);

  useEffect(() => {
    localStorage.setItem(DATA_STORAGE_KEY + '_settings', JSON.stringify(settings));
  }, [settings]);

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem(AUTH_STORAGE_KEY);
  };

  const addTransaction = (tx: Omit<Transaction, 'id' | 'timestamp' | 'status'>) => {
    const newTx: Transaction = {
      ...tx,
      id: 'TX-' + Math.random().toString(36).substr(2, 9).toUpperCase(),
      timestamp: new Date().toISOString(),
      status: TransactionStatus.PENDING
    };
    setTransactions(prev => [newTx, ...prev]);
  };

  const updateTransactionStatus = (txId: string, status: TransactionStatus) => {
    setTransactions(prev => prev.map(tx => {
      if (tx.id === txId) {
        // If approved, update user balance
        if (status === TransactionStatus.APPROVED && tx.status !== TransactionStatus.APPROVED) {
          setAllUsers(users => users.map(u => {
            if (u.id === tx.userId) {
              const amount = tx.type === TransactionType.DEPOSIT ? tx.amount : -tx.amount;
              const newBalance = u.balance + amount;
              // Update currentUser if it's the same person
              if (currentUser?.id === u.id) {
                setCurrentUser({ ...u, balance: newBalance });
              }
              return { ...u, balance: newBalance };
            }
            return u;
          }));
        }
        return { ...tx, status };
      }
      return tx;
    }));
  };

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  return (
    <HashRouter>
      <div className="min-h-screen flex bg-slate-50 overflow-x-hidden">
        {currentUser && (
          <>
            {/* Sidebar Desktop */}
            <aside className={`fixed inset-y-0 left-0 transform ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 lg:static lg:inset-0 z-50 w-64 bg-white border-r border-slate-200 transition-transform duration-300 ease-in-out`}>
              <div className="h-full flex flex-col p-6">
                <div className="flex items-center gap-3 mb-10">
                  <div className="bg-indigo-600 p-2 rounded-xl">
                    <Wallet className="w-6 h-6 text-white" />
                  </div>
                  <h1 className="text-xl font-bold tracking-tight text-slate-800">KFV CREDIT</h1>
                </div>

                <nav className="flex-1 space-y-1">
                  <SidebarLink to="/" icon={<LayoutDashboard size={20} />} label="Dashboard" onClick={() => setIsSidebarOpen(false)} />
                  <SidebarLink to="/add-credit" icon={<PlusCircle size={20} />} label="Add Credit" onClick={() => setIsSidebarOpen(false)} />
                  <SidebarLink to="/withdraw" icon={<ArrowUpCircle size={20} />} label="Withdraw" onClick={() => setIsSidebarOpen(false)} />
                  <SidebarLink to="/history" icon={<History size={20} />} label="Transactions" onClick={() => setIsSidebarOpen(false)} />
                  <SidebarLink to="/contact" icon={<MessageSquare size={20} />} label="Contact Us" onClick={() => setIsSidebarOpen(false)} />
                  
                  {currentUser.isAdmin && (
                    <div className="pt-4 mt-4 border-t border-slate-100">
                      <p className="px-3 mb-2 text-xs font-semibold text-slate-400 uppercase tracking-wider">Admin Tools</p>
                      <SidebarLink to="/admin" icon={<ShieldCheck size={20} />} label="Admin Panel" onClick={() => setIsSidebarOpen(false)} />
                    </div>
                  )}
                </nav>

                <div className="mt-auto pt-4 border-t border-slate-100">
                  <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl mb-4">
                    <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold">
                      {currentUser.name[0]}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-slate-900 truncate">{currentUser.name}</p>
                      <p className="text-xs text-slate-500 truncate">{currentUser.mobile}</p>
                    </div>
                  </div>
                  <button 
                    onClick={handleLogout}
                    className="flex items-center gap-3 w-full p-3 text-red-600 hover:bg-red-50 rounded-xl transition-colors font-medium"
                  >
                    <LogOut size={20} />
                    <span>Logout</span>
                  </button>
                </div>
              </div>
            </aside>

            {/* Overlay */}
            {isSidebarOpen && (
              <div 
                className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-40 lg:hidden"
                onClick={() => setIsSidebarOpen(false)}
              />
            )}
          </>
        )}

        <main className="flex-1 flex flex-col min-w-0">
          {currentUser && (
            <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-slate-200 px-4 py-3 flex items-center justify-between lg:px-8">
              <div className="flex items-center gap-4">
                <button 
                  onClick={toggleSidebar}
                  className="p-2 text-slate-600 lg:hidden rounded-lg hover:bg-slate-100"
                >
                  <Menu size={24} />
                </button>
                <div className="hidden lg:block">
                  <h2 className="text-lg font-semibold text-slate-800">Welcome back, {currentUser.name}!</h2>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="text-right">
                  <p className="text-xs text-slate-500 font-medium">Current Balance</p>
                  <p className="text-lg font-bold text-indigo-600">৳ {currentUser.balance.toLocaleString()}</p>
                </div>
                <div className="hidden sm:block h-8 w-[1px] bg-slate-200 mx-2" />
                <div className="w-10 h-10 rounded-full bg-slate-200 lg:hidden" />
              </div>
            </header>
          )}

          <div className="flex-1 p-4 lg:p-8">
            <Routes>
              <Route path="/login" element={!currentUser ? <LoginPage setCurrentUser={setCurrentUser} allUsers={allUsers} /> : <Navigate to="/" />} />
              <Route path="/register" element={!currentUser ? <RegisterPage setAllUsers={setAllUsers} setCurrentUser={setCurrentUser} /> : <Navigate to="/" />} />
              
              <Route path="/" element={currentUser ? <Dashboard user={currentUser} transactions={transactions} /> : <Navigate to="/login" />} />
              <Route path="/add-credit" element={currentUser ? <AddCredit user={currentUser} settings={settings} addTransaction={addTransaction} /> : <Navigate to="/login" />} />
              <Route path="/withdraw" element={currentUser ? <WithdrawCredit user={currentUser} settings={settings} addTransaction={addTransaction} /> : <Navigate to="/login" />} />
              <Route path="/history" element={currentUser ? <TransactionHistory user={currentUser} transactions={transactions} /> : <Navigate to="/login" />} />
              <Route path="/contact" element={currentUser ? <ContactUs /> : <Navigate to="/login" />} />
              
              <Route path="/admin" element={currentUser?.isAdmin ? (
                <AdminPanel 
                  users={allUsers} 
                  transactions={transactions} 
                  settings={settings}
                  setSettings={setSettings}
                  updateTransactionStatus={updateTransactionStatus}
                />
              ) : <Navigate to="/" />} />
            </Routes>
          </div>
        </main>
      </div>
    </HashRouter>
  );
};

interface SidebarLinkProps {
  to: string;
  icon: React.ReactNode;
  label: string;
  onClick?: () => void;
}

const SidebarLink: React.FC<SidebarLinkProps> = ({ to, icon, label, onClick }) => (
  <Link 
    to={to} 
    onClick={onClick}
    className="flex items-center gap-3 p-3 text-slate-600 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all duration-200 group"
  >
    <span className="text-slate-400 group-hover:text-indigo-600 transition-colors">{icon}</span>
    <span className="font-medium">{label}</span>
  </Link>
);

export default App;
