
import React from 'react';
import { Briefcase, Plus, Search, Filter, HardHat, TrendingDown, Calendar } from 'lucide-react';
import { AppState } from '../types';

interface AssetsProps {
  state: AppState;
  setState: React.Dispatch<React.SetStateAction<AppState>>;
}

const Assets: React.FC<AssetsProps> = ({ state }) => {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Fixed Assets</h2>
          <p className="text-gray-500">Track machinery, computers, and property owned by the business.</p>
        </div>
        <button className="bg-indigo-600 text-white px-6 py-2 rounded-xl flex items-center gap-2 hover:bg-indigo-700 shadow-lg shadow-indigo-100 transition-all font-bold">
          <Plus size={18} />
          Add Asset
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <AssetMetric label="Total Asset Value" value="PKR 4.2M" sub="Initial Cost" icon={Briefcase} color="bg-indigo-50 text-indigo-600" />
        <AssetMetric label="Current Net Value" value="PKR 3.8M" sub="After Depreciation" icon={TrendingDown} color="bg-emerald-50 text-emerald-600" />
        <AssetMetric label="Active Machinery" value="12 Units" sub="Operational" icon={HardHat} color="bg-amber-50 text-amber-600" />
        <AssetMetric label="Next Audit" value="25 Oct" sub="Maintenance Check" icon={Calendar} color="bg-blue-50 text-blue-600" />
      </div>

      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-gray-50 flex items-center justify-between">
          <div className="relative w-64">
            <Search size={18} className="absolute left-3 top-2.5 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search assets..." 
              className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-100 rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 outline-none" 
            />
          </div>
          <button className="p-2 hover:bg-gray-100 rounded-lg text-gray-400"><Filter size={18} /></button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50 text-gray-500 uppercase text-[10px] tracking-wider font-extrabold">
              <tr>
                <th className="px-6 py-4">Asset Name</th>
                <th className="px-6 py-4">Purchase Date</th>
                <th className="px-6 py-4">Original Cost</th>
                <th className="px-6 py-4">Depr. Rate</th>
                <th className="px-6 py-4 text-right">Current Value</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {state.assets.map(asset => (
                <tr key={asset.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <p className="font-bold text-gray-900">{asset.name}</p>
                    <p className="text-[10px] text-gray-400 uppercase font-bold">ID: {asset.id}</p>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500">
                    {new Date(asset.purchaseDate).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 font-medium text-gray-900">
                    {state.currency} {asset.value.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 text-sm font-bold text-indigo-600">
                    {asset.depreciationRate}%
                  </td>
                  <td className="px-6 py-4 text-right font-black text-gray-900">
                    {state.currency} {(asset.value * 0.92).toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

const AssetMetric = ({ label, value, sub, icon: Icon, color }: any) => (
  <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
    <div className={`p-3 w-fit rounded-2xl mb-4 ${color}`}>
      <Icon size={24} />
    </div>
    <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">{label}</p>
    <p className="text-xl font-black text-gray-900">{value}</p>
    <p className="text-[10px] text-gray-400 mt-1 font-medium">{sub}</p>
  </div>
);

export default Assets;
