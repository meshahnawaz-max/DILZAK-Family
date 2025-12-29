
import React from 'react';
import { ShoppingCart, Plus, Search, Filter, Download, ExternalLink, ArrowUpRight } from 'lucide-react';
import { AppState, TransactionType } from '../types';

interface SalesProps {
  state: AppState;
  setState: React.Dispatch<React.SetStateAction<AppState>>;
}

const Sales: React.FC<SalesProps> = ({ state }) => {
  const sales = state.transactions.filter(t => t.type === TransactionType.SALE);

  return (
    <div className="space-y-8 animate-in slide-in-from-right-4 duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Sales & Revenue</h2>
          <p className="text-gray-500">Manage invoices, quotes, and customer orders.</p>
        </div>
        <div className="flex gap-4">
          <button className="bg-white border border-gray-200 text-gray-700 px-4 py-2 rounded-xl flex items-center gap-2 hover:bg-gray-50 transition-all font-semibold shadow-sm">
            <Download size={18} />
            Export
          </button>
          <button className="bg-indigo-600 text-white px-6 py-2 rounded-xl flex items-center gap-2 hover:bg-indigo-700 shadow-lg shadow-indigo-100 transition-all font-bold">
            <Plus size={18} />
            New Sales Invoice
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Quick Insights */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-gradient-to-br from-indigo-600 to-purple-700 p-8 rounded-3xl text-white shadow-xl">
            <h3 className="text-indigo-100 font-semibold mb-2">Unpaid Receivables</h3>
            <p className="text-4xl font-bold mb-6">{state.currency} 154,200</p>
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-indigo-200">Overdue (&gt;30 days)</span>
                <span className="font-bold text-red-300">{state.currency} 42,000</span>
              </div>
              <div className="w-full h-1.5 bg-indigo-500/30 rounded-full overflow-hidden">
                <div className="bg-white h-full w-[27%]"></div>
              </div>
            </div>
            <button className="w-full mt-8 bg-white/10 hover:bg-white/20 transition-colors py-3 rounded-xl border border-white/20 text-sm font-bold flex items-center justify-center gap-2">
              Send Payment Reminders <ArrowUpRight size={16} />
            </button>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
            <h3 className="font-bold text-gray-800 mb-6">Online Sales Channels</h3>
            <div className="space-y-4">
              <ChannelItem label="Own Web Store" status="Connected" sales="45" color="text-indigo-500" />
              <ChannelItem label="Amazon Marketplace" status="Syncing..." sales="12" color="text-amber-500" />
              <ChannelItem label="Daraz PK" status="Connected" sales="89" color="text-orange-500" />
            </div>
          </div>
        </div>

        {/* Transactions Table */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-gray-50 flex items-center justify-between">
              <div className="relative">
                <Search size={18} className="absolute left-3 top-2.5 text-gray-400" />
                <input 
                  type="text" 
                  placeholder="Invoice #, customer..." 
                  className="pl-10 pr-4 py-2 bg-gray-50 border border-gray-100 rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 w-64" 
                />
              </div>
              <div className="flex gap-2">
                <button className="p-2 hover:bg-gray-100 rounded-lg text-gray-400"><Filter size={18} /></button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-gray-50 text-gray-500 uppercase text-[10px] tracking-wider font-extrabold">
                  <tr>
                    <th className="px-6 py-4">Invoice Details</th>
                    <th className="px-6 py-4">Customer</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4">Amount</th>
                    <th className="px-6 py-4"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {sales.map(sale => (
                    <tr key={sale.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4">
                        <p className="font-bold text-gray-900">{sale.referenceNo}</p>
                        <p className="text-xs text-gray-400">{new Date(sale.date).toLocaleDateString()}</p>
                      </td>
                      <td className="px-6 py-4 text-sm font-medium text-gray-700">
                        {state.parties.find(p => p.id === sale.partyId)?.name || 'Walk-in Customer'}
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-green-100 text-green-700 font-bold uppercase">Paid</span>
                      </td>
                      <td className="px-6 py-4 font-bold text-gray-900">
                        {state.currency} {sale.totalAmount.toLocaleString()}
                      </td>
                      <td className="px-6 py-4">
                        <button className="text-indigo-600 hover:bg-indigo-50 p-2 rounded-lg"><ExternalLink size={16} /></button>
                      </td>
                    </tr>
                  ))}
                  {sales.length === 0 && (
                    <tr>
                      <td colSpan={5} className="px-6 py-12 text-center text-gray-400 italic">No sales recorded yet.</td>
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

const ChannelItem: React.FC<{ label: string; status: string; sales: string; color: string }> = ({ label, status, sales, color }) => (
  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl border border-gray-100 hover:border-indigo-100 transition-colors cursor-pointer group">
    <div className="flex items-center gap-3">
      <div className={`w-2 h-2 rounded-full ${color.replace('text', 'bg')}`}></div>
      <div>
        <h4 className="text-sm font-bold text-gray-900 group-hover:text-indigo-600">{label}</h4>
        <p className="text-[10px] text-gray-400">{status}</p>
      </div>
    </div>
    <div className="text-right">
      <p className="text-xs font-bold text-gray-900">{sales} Sales</p>
      <span className="text-[10px] text-gray-400">This Month</span>
    </div>
  </div>
);

export default Sales;
