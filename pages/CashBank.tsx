
import React from 'react';
import { Landmark, Plus, ArrowUpRight, ArrowDownRight, Wallet, History, Search, CreditCard } from 'lucide-react';
import { AppState } from '../types';

interface CashBankProps {
  state: AppState;
  setState: React.Dispatch<React.SetStateAction<AppState>>;
}

const CashBank: React.FC<CashBankProps> = ({ state }) => {
  return (
    <div className="space-y-8 animate-in slide-in-from-right-4 duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Cash & Bank Accounts</h2>
          <p className="text-gray-500">Monitor liquidity across multiple bank and cash accounts.</p>
        </div>
        <button className="bg-indigo-600 text-white px-6 py-2 rounded-xl flex items-center gap-2 hover:bg-indigo-700 shadow-lg shadow-indigo-100 transition-all font-bold">
          <Plus size={18} />
          Add New Account
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {state.accounts.map(acc => (
              <div key={acc.id} className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm relative overflow-hidden group hover:shadow-md transition-all">
                <div className={`absolute top-0 right-0 p-4 opacity-5 group-hover:scale-110 transition-transform ${acc.type === 'Bank' ? 'text-indigo-600' : 'text-emerald-600'}`}>
                  {acc.type === 'Bank' ? <Landmark size={80} /> : <Wallet size={80} />}
                </div>
                <div className="relative z-10">
                  <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase mb-4 inline-block ${acc.type === 'Bank' ? 'bg-indigo-100 text-indigo-600' : 'bg-emerald-100 text-emerald-600'}`}>
                    {acc.type}
                  </span>
                  <h3 className="text-xl font-extrabold text-gray-900 mb-1">{acc.name}</h3>
                  {acc.accountNo && <p className="text-xs text-gray-400 mb-4">{acc.accountNo}</p>}
                  <p className="text-2xl font-black text-gray-900 mt-4">{state.currency} {acc.balance.toLocaleString()}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-gray-50 flex justify-between items-center">
              <h4 className="font-bold text-gray-800 flex items-center gap-2">
                <History size={18} className="text-indigo-500" />
                Recent Transactions
              </h4>
              <button className="text-sm text-indigo-600 font-bold hover:underline">View Ledger</button>
            </div>
            <div className="divide-y divide-gray-50">
              <BankTransaction 
                title="Office Rent Payment" 
                date="Today, 10:45 AM" 
                amount="-45,000" 
                type="Debit" 
                account="Cash in Hand" 
              />
              <BankTransaction 
                title="Customer Payment: Zohaib" 
                date="Yesterday" 
                amount="+9,000" 
                type="Credit" 
                account="Habib Bank Ltd" 
              />
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-indigo-700 text-white p-8 rounded-3xl shadow-xl">
             <h4 className="font-bold text-lg mb-4 flex items-center gap-2">
               <CreditCard size={20} />
               Loan & EMI Tracking
             </h4>
             <p className="text-indigo-100 text-sm leading-relaxed mb-6">
               Track your business loans and upcoming EMI payments automatically.
             </p>
             <div className="space-y-4">
               <div className="flex justify-between items-center text-xs">
                  <span className="opacity-70">SME Business Loan</span>
                  <span className="font-bold">PKR 1.2M Remaining</span>
               </div>
               <div className="w-full h-1.5 bg-indigo-500 rounded-full overflow-hidden">
                  <div className="w-2/3 h-full bg-white"></div>
               </div>
             </div>
             <button className="w-full mt-6 py-3 bg-white/10 hover:bg-white/20 border border-white/20 rounded-xl text-xs font-bold transition-all">
                Manage Loans
             </button>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
            <h4 className="font-bold text-gray-800 mb-4">Reconciliation status</h4>
            <p className="text-sm text-gray-500 leading-relaxed mb-4">
              Your bank balances match with internal ledger entries. Last reconciled 4 hours ago.
            </p>
            <button className="w-full py-3 bg-gray-50 hover:bg-gray-100 text-gray-700 rounded-xl text-xs font-bold transition-all">
               Start Reconciliation
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const BankTransaction = ({ title, date, amount, type, account }: any) => (
  <div className="p-4 flex items-center justify-between hover:bg-gray-50 transition-colors">
    <div className="flex items-center gap-3">
      <div className={`p-2 rounded-lg ${type === 'Credit' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
        {type === 'Credit' ? <ArrowDownRight size={18} /> : <ArrowUpRight size={18} />}
      </div>
      <div>
        <p className="text-sm font-bold text-gray-900">{title}</p>
        <p className="text-[10px] text-gray-400">{account} • {date}</p>
      </div>
    </div>
    <p className={`text-sm font-black ${type === 'Credit' ? 'text-green-600' : 'text-red-600'}`}>{amount}</p>
  </div>
);

export default CashBank;
