
import React, { useState, useEffect } from 'react';
import { TrendingUp, TrendingDown, AlertCircle, ShoppingBag, PieChart as PieIcon, Activity } from 'lucide-react';
import { AppState } from '../types';
import { geminiService } from '../services/geminiService';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  AreaChart, Area, PieChart, Cell, Pie
} from 'recharts';

interface DashboardProps {
  state: AppState;
  stats: { sales: number; purchases: number; lowStock: number };
}

const Dashboard: React.FC<DashboardProps> = ({ state, stats }) => {
  const [aiInsight, setAiInsight] = useState<string>('Analyzing your business data...');

  useEffect(() => {
    const fetchInsights = async () => {
      try {
        const summary = `Sales: ${stats.sales}, Purchases: ${stats.purchases}, Low stock items: ${stats.lowStock}, Active Parties: ${state.parties.length}`;
        const insight = await geminiService.generateBusinessInsights(summary);
        setAiInsight(insight);
      } catch (err) {
        setAiInsight('Insight engine currently unavailable. Check your connectivity.');
      }
    };
    fetchInsights();
  }, [stats, state.parties.length]);

  const chartData = [
    { name: 'Mon', sales: 4000, expenses: 2400 },
    { name: 'Tue', sales: 3000, expenses: 1398 },
    { name: 'Wed', sales: 2000, expenses: 9800 },
    { name: 'Thu', sales: 2780, expenses: 3908 },
    { name: 'Fri', sales: 1890, expenses: 4800 },
    { name: 'Sat', sales: 2390, expenses: 3800 },
    { name: 'Sun', sales: 3490, expenses: 4300 },
  ];

  const inventoryData = [
    { name: 'Raw Material', value: 400 },
    { name: 'WIP', value: 300 },
    { name: 'Finished', value: 300 },
  ];
  const COLORS = ['#6366f1', '#a855f7', '#ec4899'];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Top Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          label="Total Sales" 
          value={`${state.currency} ${stats.sales.toLocaleString()}`} 
          trend="+12.5%" 
          positive={true} 
          icon={TrendingUp} 
          color="bg-green-50 text-green-600"
        />
        <StatCard 
          label="Total Purchases" 
          value={`${state.currency} ${stats.purchases.toLocaleString()}`} 
          trend="+5.2%" 
          positive={false} 
          icon={TrendingDown} 
          color="bg-red-50 text-red-600"
        />
        <StatCard 
          label="Inventory Alerts" 
          value={stats.lowStock.toString()} 
          sub="Items below threshold" 
          icon={AlertCircle} 
          color="bg-yellow-50 text-yellow-600"
        />
        <StatCard 
          label="Production Status" 
          value="8 Active" 
          sub="In-process orders" 
          icon={Activity} 
          color="bg-indigo-50 text-indigo-600"
        />
      </div>

      {/* Main Charts & Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-gray-800 text-lg">Sales Revenue vs Expenses</h3>
            <select className="bg-gray-100 border-none rounded-lg text-sm px-3 py-1.5 focus:ring-2 focus:ring-indigo-500">
              <option>Last 7 Days</option>
              <option>Last 30 Days</option>
            </select>
          </div>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 12}} />
                <Tooltip 
                  contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}}
                />
                <Area type="monotone" dataKey="sales" stroke="#6366f1" strokeWidth={3} fillOpacity={1} fill="url(#colorSales)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-indigo-700 text-white p-6 rounded-2xl shadow-xl flex flex-col justify-between relative overflow-hidden group">
          <div className="absolute top-[-20px] right-[-20px] w-40 h-40 bg-indigo-600 rounded-full opacity-50 group-hover:scale-110 transition-transform duration-500"></div>
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-indigo-500 rounded-full flex items-center justify-center">
                <PieIcon size={16} />
              </div>
              <span className="font-semibold text-indigo-100">Smart AI Insight</span>
            </div>
            <p className="text-lg font-medium leading-relaxed italic">
              "{aiInsight}"
            </p>
          </div>
          <div className="mt-6 pt-6 border-t border-indigo-600 relative z-10">
            <button className="text-sm font-semibold bg-white text-indigo-700 px-4 py-2 rounded-lg hover:bg-indigo-50 transition-colors">
              View Detailed Analytics
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
          <h3 className="font-bold text-gray-800 text-lg mb-6">Inventory Composition</h3>
          <div className="h-[250px] flex items-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={inventoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {inventoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-3">
              {inventoryData.map((d, i) => (
                <div key={d.name} className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{backgroundColor: COLORS[i]}}></div>
                  <span className="text-sm text-gray-600 font-medium">{d.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-gray-800 text-lg">Top Customers</h3>
            <button className="text-indigo-600 text-sm font-semibold">View All</button>
          </div>
          <div className="space-y-4">
            {state.parties.slice(0, 4).map(party => (
              <div key={party.id} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-xl transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center font-bold text-gray-500 uppercase">
                    {party.name[0]}
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">{party.name}</h4>
                    <span className="text-xs text-gray-500">{party.type}</span>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-gray-900">{state.currency} {party.balance.toLocaleString()}</p>
                  <span className={`text-[10px] px-2 py-0.5 rounded-full ${party.balance > 0 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                    {party.balance > 0 ? 'To Collect' : 'To Pay'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const StatCard: React.FC<any> = ({ label, value, trend, positive, sub, icon: Icon, color }) => (
  <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow group">
    <div className="flex justify-between items-start mb-4">
      <div className={`p-3 rounded-xl ${color} group-hover:scale-110 transition-transform`}>
        <Icon size={24} />
      </div>
      {trend && (
        <span className={`text-xs font-bold px-2 py-1 rounded-full ${positive ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
          {trend}
        </span>
      )}
    </div>
    <h4 className="text-sm text-gray-500 font-medium">{label}</h4>
    <p className="text-2xl font-bold text-gray-900 mt-1">{value}</p>
    {sub && <p className="text-xs text-gray-400 mt-1">{sub}</p>}
  </div>
);

export default Dashboard;
