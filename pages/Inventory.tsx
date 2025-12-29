
import React from 'react';
import { Package, Search, Plus, Filter, MoreVertical, MapPin, AlertCircle } from 'lucide-react';
import { AppState, ItemCategory } from '../types';

interface InventoryProps {
  state: AppState;
  setState: React.Dispatch<React.SetStateAction<AppState>>;
}

const Inventory: React.FC<InventoryProps> = ({ state }) => {
  return (
    <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Inventory Master</h2>
          <p className="text-gray-500">Track raw materials, work-in-progress, and finished goods.</p>
        </div>
        <div className="flex gap-4">
          <button className="bg-white border border-gray-200 text-gray-700 px-4 py-2 rounded-xl flex items-center gap-2 hover:bg-gray-50 transition-all font-semibold">
            <Filter size={18} />
            Filter
          </button>
          <button className="bg-indigo-600 text-white px-4 py-2 rounded-xl flex items-center gap-2 hover:bg-indigo-700 shadow-lg shadow-indigo-100 transition-all font-semibold">
            <Plus size={18} />
            Add New Item
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Quick Stats Sidebar */}
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
            <h3 className="font-bold text-gray-800 mb-4">Stock Value</h3>
            <div className="space-y-4">
              <div className="p-4 bg-indigo-50 rounded-xl border border-indigo-100">
                <p className="text-xs text-indigo-500 font-bold uppercase mb-1">Total Assets</p>
                <p className="text-xl font-bold text-indigo-700">{state.currency} 2.4M</p>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 bg-gray-50 rounded-xl border border-gray-100">
                  <p className="text-[10px] text-gray-400 font-bold uppercase mb-1">Items</p>
                  <p className="text-sm font-bold text-gray-800">{state.items.length}</p>
                </div>
                <div className="p-3 bg-gray-50 rounded-xl border border-gray-100">
                  <p className="text-[10px] text-gray-400 font-bold uppercase mb-1">Warehouses</p>
                  <p className="text-sm font-bold text-gray-800">{state.godowns.length}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
            <h3 className="font-bold text-gray-800 mb-4">Godowns / Locations</h3>
            <div className="space-y-3">
              {state.godowns.map(g => (
                <div key={g.id} className="flex items-center justify-between p-3 border border-gray-50 rounded-xl hover:bg-gray-50 transition-colors">
                  <div className="flex items-center gap-3">
                    <MapPin size={16} className="text-indigo-500" />
                    <div>
                      <p className="text-sm font-bold text-gray-800">{g.name}</p>
                      <p className="text-[10px] text-gray-400">{g.location}</p>
                    </div>
                  </div>
                  <ChevronRightIcon />
                </div>
              ))}
              <button className="w-full mt-2 text-indigo-600 text-sm font-bold py-2 hover:bg-indigo-50 rounded-lg">Manage Locations</button>
            </div>
          </div>
        </div>

        {/* Main Item List */}
        <div className="lg:col-span-3">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="p-4 border-b border-gray-50 flex items-center justify-between">
              <div className="relative w-full max-w-md">
                <Search size={18} className="absolute left-3 top-2.5 text-gray-400" />
                <input 
                  type="text" 
                  placeholder="Search item name, SKU or category..." 
                  className="w-full pl-10 pr-4 py-2 bg-gray-100 border-none rounded-xl text-sm focus:ring-2 focus:ring-indigo-500" 
                />
              </div>
              <div className="flex gap-2">
                <button className="p-2 hover:bg-gray-100 rounded-lg text-gray-400"><MoreVertical size={20} /></button>
              </div>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-gray-50 text-gray-500 uppercase text-[10px] tracking-wider font-bold">
                  <tr>
                    <th className="px-6 py-4">Item Name</th>
                    <th className="px-6 py-4">Category</th>
                    <th className="px-6 py-4">Godown</th>
                    <th className="px-6 py-4">Stock Level</th>
                    <th className="px-6 py-4">Sales Price</th>
                    <th className="px-6 py-4">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50 text-sm">
                  {state.items.map(item => (
                    <tr key={item.id} className="hover:bg-gray-50 transition-colors group">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center text-gray-400 group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-colors">
                            <Package size={20} />
                          </div>
                          <div>
                            <p className="font-bold text-gray-900">{item.name}</p>
                            <p className="text-xs text-gray-400">ID: {item.id}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase ${
                          item.category === ItemCategory.RAW_MATERIAL ? 'bg-blue-100 text-blue-700' :
                          item.category === ItemCategory.FINISHED_GOODS ? 'bg-green-100 text-green-700' :
                          'bg-amber-100 text-amber-700'
                        }`}>
                          {item.category.replace('_', ' ')}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-gray-500 font-medium">
                        {state.godowns.find(g => g.id === item.godownId)?.name || 'Default'}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <span className={`font-bold ${item.stock < 10 ? 'text-red-600' : 'text-gray-900'}`}>
                            {item.stock} {item.unit}
                          </span>
                          {item.stock < 10 && <AlertCircle size={14} className="text-red-500 animate-pulse" />}
                        </div>
                      </td>
                      <td className="px-6 py-4 font-bold text-gray-900">
                        {state.currency} {item.salesPrice.toLocaleString()}
                      </td>
                      <td className="px-6 py-4">
                        <button className="text-indigo-600 font-bold text-xs hover:underline">Edit</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            
            <div className="p-4 bg-gray-50 border-t border-gray-100 flex justify-between items-center text-xs text-gray-400">
              <span>Showing 1-10 of {state.items.length} items</span>
              <div className="flex gap-2">
                <button className="px-3 py-1 bg-white border border-gray-200 rounded-md hover:bg-gray-50 disabled:opacity-50">Prev</button>
                <button className="px-3 py-1 bg-white border border-gray-200 rounded-md hover:bg-gray-50">Next</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const ChevronRightIcon = () => (
  <svg className="w-4 h-4 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" /></svg>
);

export default Inventory;
