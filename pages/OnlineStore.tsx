
import React from 'react';
import { Store, Globe, Package, ShoppingBag, ArrowUpRight, ExternalLink, Settings, BarChart, Plus } from 'lucide-react';
import { AppState } from '../types';

interface OnlineStoreProps {
  state: AppState;
}

const OnlineStore: React.FC<OnlineStoreProps> = ({ state }) => {
  return (
    <div className="space-y-8 animate-in slide-in-from-right-4 duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Online Sales Channels</h2>
          <p className="text-gray-500">Manage your own web store and marketplace integrations.</p>
        </div>
        <div className="flex gap-4">
          <button className="bg-white border border-gray-200 text-gray-700 px-4 py-2 rounded-xl flex items-center gap-2 hover:bg-gray-50 transition-all font-semibold">
            <Settings size={18} />
            API Keys
          </button>
          <button className="bg-indigo-600 text-white px-6 py-2 rounded-xl flex items-center gap-2 hover:bg-indigo-700 shadow-lg shadow-indigo-100 transition-all font-bold">
            <Globe size={18} />
            Launch Web Store
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          {/* Main Store Overview */}
          <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-xl relative overflow-hidden group">
             <div className="absolute top-0 right-0 p-8 opacity-5">
               <Store size={120} />
             </div>
             <div className="relative z-10">
               <div className="flex items-center gap-2 text-indigo-600 font-bold text-xs uppercase tracking-widest mb-4">
                 <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                 Active Status
               </div>
               <h3 className="text-3xl font-extrabold text-gray-900 mb-2">vfab-shoes-pk.store.com</h3>
               <p className="text-gray-500 mb-8">Your direct-to-consumer shop is synced with V-Fab Pro inventory in real-time.</p>
               
               <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                 <StoreMetric label="Site Visits" value="1.2k" trend="+5%" />
                 <StoreMetric label="Online Orders" value="45" trend="+12%" />
                 <StoreMetric label="Conv. Rate" value="3.4%" trend="-1%" />
               </div>
             </div>
          </div>

          {/* Pending Online Orders */}
          <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-gray-50 flex justify-between items-center">
              <h4 className="font-bold text-gray-800">Recent Online Orders</h4>
              <button className="text-sm text-indigo-600 font-bold hover:underline">Process All</button>
            </div>
            <div className="divide-y divide-gray-50">
              <OrderItem customer="Haris Ahmed" amount="PKR 4,500" items="1x Designer Shoes" source="Direct Store" />
              <OrderItem customer="Sarah Khan" amount="PKR 9,000" items="2x Designer Shoes" source="Daraz PK" />
              <OrderItem customer="Bilal Nasir" amount="PKR 4,500" items="1x Designer Shoes" source="Direct Store" />
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
            <h4 className="font-bold text-gray-800 mb-6 flex items-center gap-2">
              <ShoppingBag size={18} className="text-indigo-500" />
              Marketplace Sync
            </h4>
            <div className="space-y-4">
              <MarketplaceItem name="Daraz PK" status="Connected" color="text-orange-500" />
              <MarketplaceItem name="Amazon PK" status="Draft" color="text-amber-500" />
              <MarketplaceItem name="Shopify" status="Disconnected" color="text-red-500" />
            </div>
            <button className="w-full mt-6 py-3 border border-dashed border-gray-200 rounded-xl text-gray-400 font-bold text-sm hover:border-indigo-300 hover:text-indigo-500 transition-all flex items-center justify-center gap-2">
               <Plus size={16} /> Add Channel
            </button>
          </div>

          <div className="bg-indigo-700 text-white p-8 rounded-3xl shadow-xl">
             <h4 className="font-bold text-lg mb-4 flex items-center gap-2">
               <BarChart size={20} />
               Inventory Sync
             </h4>
             <p className="text-indigo-100 text-sm leading-relaxed mb-6">
               Orders placed online automatically reserve stock in "Main Warehouse" (Godown g1) and update production priority.
             </p>
             <div className="flex justify-between items-center text-xs">
                <span className="opacity-70 font-medium">Last full sync:</span>
                <span className="font-bold">2 mins ago</span>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const StoreMetric = ({ label, value, trend }: any) => (
  <div className="p-4 bg-gray-50 rounded-2xl">
    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">{label}</p>
    <div className="flex items-end justify-between">
      <p className="text-xl font-bold text-gray-900">{value}</p>
      <span className={`text-[10px] font-bold ${trend.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>{trend}</span>
    </div>
  </div>
);

const MarketplaceItem = ({ name, status, color }: any) => (
  <div className="flex items-center justify-between p-3 border border-gray-50 rounded-2xl group cursor-pointer hover:bg-gray-50 transition-all">
    <div className="flex items-center gap-3">
      <div className={`w-2 h-2 rounded-full ${color.replace('text', 'bg')}`}></div>
      <span className="text-sm font-bold text-gray-700 group-hover:text-indigo-600">{name}</span>
    </div>
    <span className="text-[10px] text-gray-400 font-medium">{status}</span>
  </div>
);

const OrderItem = ({ customer, amount, items, source }: any) => (
  <div className="p-4 flex items-center justify-between hover:bg-gray-50 transition-colors">
    <div>
      <p className="text-sm font-bold text-gray-900">{customer}</p>
      <p className="text-xs text-gray-500">{items}</p>
    </div>
    <div className="text-right">
      <p className="text-sm font-extrabold text-gray-900">{amount}</p>
      <span className="text-[10px] text-indigo-500 font-bold uppercase">{source}</span>
    </div>
  </div>
);

export default OnlineStore;
