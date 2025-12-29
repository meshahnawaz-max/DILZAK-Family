
import React from 'react';
import { Receipt, Plus, Search, Filter, PieChart, ArrowUpRight } from 'lucide-react';
import { AppState, TransactionType } from '../types';

interface ExpensesProps {
  state: AppState;
  setState: React.Dispatch<React.SetStateAction<AppState>>;
}

const Expenses: React.FC<ExpensesProps> = ({ state }) => {
  const expenses = state.transactions.filter(t => t.type === TransactionType.EXPENSE);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Expense Tracking</h2>
          <p className="text-gray-500">Manage daily costs, utility bills, and indirect spending.</p>
        </div>
        <div className="flex gap-4">
          <button className="bg-indigo-600 text-white px-6 py-2 rounded-xl flex items-center gap-2 hover:bg-indigo-700 shadow-lg shadow-indigo-100 transition-all font-bold">
            <Plus size={18} />
            Record New Expense
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
            <h3 className="font-bold text-gray-800 mb-6 flex items-center gap-2">
              <PieChart size={18} className="text-indigo-500" />
              Category Mix
            </h3>
            <div className="space-y-4">
              <CategoryStat label="Utilities" percentage={45} color="bg-blue-500" />
              <CategoryStat label="Rent" percentage={30} color="bg-indigo-500" />
              <CategoryStat label="Maintenance" percentage={15} color="bg-purple-500" />
              <CategoryStat label="Other" percentage={10} color="bg-gray-300" />
            </div>
          </div>
          
          <div className="p-6 bg-indigo-50 rounded-3xl border border-indigo-100">
            <p className="text-xs font-bold text-indigo-500 uppercase mb-2">Tax Savings</p>
            <p className="text-sm text-indigo-800 leading-relaxed">Ensure all VAT/GST inclusive bills are recorded to claim input tax credits.</p>
          </div>
        </div>

        <div className="lg:col-span-3">
          <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="p-4 border-b border-gray-50 flex items-center justify-between">
              <div className="relative w-64">
                <Search size={18} className="absolute left-3 top-2.5 text-gray-400" />
                <input 
                  type="text" 
                  placeholder="Search expenses..." 
                  className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-100 rounded-xl text-sm focus:ring-2 focus:ring-indigo-500" 
                />
              </div>
              <button className="p-2 hover:bg-gray-100 rounded-lg text-gray-400"><Filter size={18} /></button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-gray-50 text-gray-500 uppercase text-[10px] tracking-wider font-extrabold">
                  <tr>
                    <th className="px-6 py-4">Date</th>
                    <th className="px-6 py-4">Category / Description</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4 text-right">Amount</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {expenses.map(exp => (
                    <tr key={exp.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4 text-sm text-gray-500">
                        {new Date(exp.date).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4">
                        <p className="font-bold text-gray-900">{exp.referenceNo}</p>
                        <p className="text-xs text-gray-400 italic">Office Utilities</p>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-green-100 text-green-700 font-bold uppercase">Paid</span>
                      </td>
                      <td className="px-6 py-4 text-right font-bold text-gray-900">
                        {state.currency} {exp.totalAmount.toLocaleString()}
                      </td>
                    </tr>
                  ))}
                  {expenses.length === 0 && (
                    <tr>
                      <td colSpan={4} className="px-6 py-12 text-center text-gray-400 italic">No expenses recorded this period.</td>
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

const CategoryStat: React.FC<{ label: string; percentage: number; color: string }> = ({ label, percentage, color }) => (
  <div className="space-y-1">
    <div className="flex justify-between text-xs font-bold text-gray-600">
      <span>{label}</span>
      <span>{percentage}%</span>
    </div>
    <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
      <div className={`${color} h-full`} style={{ width: `${percentage}%` }}></div>
    </div>
  </div>
);

export default Expenses;
