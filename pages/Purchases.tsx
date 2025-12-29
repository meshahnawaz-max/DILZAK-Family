
import React from 'react';
import { Truck, Plus, Search, Filter, Download, ExternalLink, ArrowDownLeft } from 'lucide-react';
import { AppState, TransactionType } from '../types';

interface PurchasesProps {
  state: AppState;
  setState: React.Dispatch<React.SetStateAction<AppState>>;
}

const Purchases: React.FC<PurchasesProps> = ({ state }) => {
  const purchases = state.transactions.filter(t => t.type === TransactionType.PURCHASE);

  return (
    <div className="space-y-8 animate-in slide-in-from-left-4 duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Purchases & Vendors</h2>
          <p className="text-gray-500">Track raw material procurement and supplier payments.</p>
        </div>
        <div className="flex gap-4">
          <button className="bg-white border border-gray-200 text-gray-700 px-4 py-2 rounded-xl flex items-center gap-2 hover:bg-gray-50 transition-all font-semibold shadow-sm">
            <Download size={18} />
            Export
          </button>
          <button className="bg-indigo-600 text-white px-6 py-2 rounded-xl flex items-center gap-2 hover:bg-indigo-700 shadow-lg shadow-indigo-100 transition-all font-bold">
            <Plus size={18} />
            New Purchase Invoice
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-gradient-to-br from-red-600 to-orange-700 p-8 rounded-3xl text-white shadow-xl">
            <h3 className="text-red-100 font-semibold mb-2">Total Payables</h3>
            <p className="text-4xl font-bold mb-6">{state.currency} 89,500</p>
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-red-200">Pending Bills</span>
                <span className="font-bold">12 Active</span>
              </div>
            </div>
            <button className="w-full mt-8 bg-white/10 hover:bg-white/20 transition-colors py-3 rounded-xl border border-white/20 text-sm font-bold flex items-center justify-center gap-2">
              Payment Summary <ArrowDownLeft size={16} />
            </button>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
            <h3 className="font-bold text-gray-800 mb-6">Top Suppliers</h3>
            <div className="space-y-4">
              {state.parties.filter(p => p.type === 'Supplier').slice(0, 3).map(p => (
                <div key={p.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-2xl border border-gray-100">
                  <div>
                    <p className="text-sm font-bold text-gray-900">{p.name}</p>
                    <p className="text-[10px] text-gray-400">{p.phone}</p>
                  </div>
                  <p className="text-xs font-bold text-red-600">{state.currency} {Math.abs(p.balance).toLocaleString()}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-2">
          <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-gray-50 flex items-center justify-between">
              <div className="relative">
                <Search size={18} className="absolute left-3 top-2.5 text-gray-400" />
                <input 
                  type="text" 
                  placeholder="Bill #, supplier..." 
                  className="pl-10 pr-4 py-2 bg-gray-50 border border-gray-100 rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 w-64" 
                />
              </div>
              <button className="p-2 hover:bg-gray-100 rounded-lg text-gray-400"><Filter size={18} /></button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-gray-50 text-gray-500 uppercase text-[10px] tracking-wider font-extrabold">
                  <tr>
                    <th className="px-6 py-4">Bill Details</th>
                    <th className="px-6 py-4">Supplier</th>
                    <th className="px-6 py-4">Amount</th>
                    <th className="px-6 py-4"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {purchases.map(pur => (
                    <tr key={pur.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4">
                        <p className="font-bold text-gray-900">{pur.referenceNo}</p>
                        <p className="text-xs text-gray-400">{new Date(pur.date).toLocaleDateString()}</p>
                      </td>
                      <td className="px-6 py-4 text-sm font-medium text-gray-700">
                        {state.parties.find(p => p.id === pur.partyId)?.name}
                      </td>
                      <td className="px-6 py-4 font-bold text-gray-900">
                        {state.currency} {pur.totalAmount.toLocaleString()}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button className="text-indigo-600 hover:bg-indigo-50 p-2 rounded-lg"><ExternalLink size={16} /></button>
                      </td>
                    </tr>
                  ))}
                  {purchases.length === 0 && (
                    <tr>
                      <td colSpan={4} className="px-6 py-12 text-center text-gray-400 italic">No purchase records.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Purchases;
