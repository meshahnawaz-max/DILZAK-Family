
import React from 'react';
import { FileText, Download, Share2, Printer, Search, ArrowRight, Table, TrendingUp } from 'lucide-react';
import { AppState } from '../types';

interface ReportsProps {
  state: AppState;
}

const Reports: React.FC<ReportsProps> = ({ state }) => {
  const reports = [
    { category: 'Financial', items: ['Balance Sheet', 'Profit & Loss', 'Cash Flow', 'Day Book'] },
    { category: 'Inventory', items: ['Stock Summary', 'Godown Wise Stock', 'Low Stock Alert', 'Item Details'] },
    { category: 'Sales', items: ['Party-wise Sales', 'Item-wise Sales', 'Sales Return', 'Agent Commission'] },
    { category: 'Manufacturing', items: ['Production Costing', 'Batch-wise Profit', 'Wastage Report', 'Job Work In/Out'] }
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Reports & Analytics</h2>
          <p className="text-gray-500">Comprehensive insights into your manufacturing and finances.</p>
        </div>
        <div className="flex gap-4">
          <button className="bg-indigo-600 text-white px-6 py-2 rounded-xl flex items-center gap-2 hover:bg-indigo-700 shadow-lg shadow-indigo-100 transition-all font-bold">
            <Printer size={18} />
            Bulk Print Vouchers
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {reports.map((group) => (
          <div key={group.category} className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden flex flex-col">
            <div className="p-6 bg-gray-50 border-b border-gray-100">
              <h3 className="font-bold text-gray-800 flex items-center gap-2">
                <Table size={18} className="text-indigo-500" />
                {group.category} Reports
              </h3>
            </div>
            <div className="p-4 flex-1">
              <div className="space-y-2">
                {group.items.map(item => (
                  <button key={item} className="w-full text-left p-3 hover:bg-indigo-50 rounded-xl flex items-center justify-between group transition-colors">
                    <span className="text-sm font-medium text-gray-600 group-hover:text-indigo-700">{item}</span>
                    <ArrowRight size={14} className="text-gray-300 group-hover:text-indigo-500 transition-transform group-hover:translate-x-1" />
                  </button>
                ))}
              </div>
            </div>
            <div className="p-4 bg-gray-50/50 border-t border-gray-100 mt-auto">
              <button className="text-[10px] font-bold text-indigo-600 uppercase tracking-wider hover:underline w-full text-center">Customize Dashboard</button>
            </div>
          </div>
        ))}
      </div>

      {/* Advanced Analytics Preview */}
      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-8">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 mb-8">
          <div>
            <h3 className="text-xl font-bold text-gray-900 mb-1">Stock Turnover Analysis</h3>
            <p className="text-sm text-gray-500">How quickly items move from raw material to finished sale.</p>
          </div>
          <div className="flex gap-4">
            <div className="flex bg-gray-100 p-1 rounded-xl">
              <button className="px-4 py-1.5 bg-white text-indigo-600 font-bold rounded-lg shadow-sm text-xs">Quarterly</button>
              <button className="px-4 py-1.5 text-gray-500 font-bold rounded-lg text-xs">Yearly</button>
            </div>
            <button className="p-2 text-gray-400 hover:text-indigo-600 border border-gray-200 rounded-xl"><Download size={20} /></button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 h-[300px] bg-gray-50 rounded-2xl flex items-center justify-center relative overflow-hidden">
            <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#6366f1_1px,transparent_1px)] [background-size:20px_20px]"></div>
            <div className="flex flex-col items-center gap-4 text-center">
              <TrendingUp size={40} className="text-indigo-300" />
              <p className="text-gray-400 font-medium">Interactive Chart Engine Loading...</p>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map(i => <div key={i} className={`w-2 h-2 rounded-full bg-indigo-200 animate-bounce`} style={{animationDelay: `${i*100}ms`}}></div>)}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="p-6 bg-indigo-600 rounded-2xl text-white shadow-lg">
              <h4 className="font-bold mb-4 flex items-center gap-2">
                <FileText size={18} />
                Recent Reports
              </h4>
              <div className="space-y-3">
                <RecentReportItem name="GSTR-1 Summary (Sept)" date="Oct 01" />
                <RecentReportItem name="Production Variance" date="Sept 28" />
                <RecentReportItem name="Audited Balance Sheet" date="Sept 25" />
              </div>
            </div>
            <div className="p-6 border border-indigo-100 bg-indigo-50 rounded-2xl">
              <p className="text-xs font-bold text-indigo-500 uppercase mb-2">Automated Backups</p>
              <p className="text-sm text-indigo-800 leading-relaxed">Your cloud backup was successfully synced 14 minutes ago. 2.4 GB total storage used.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const RecentReportItem: React.FC<{ name: string; date: string }> = ({ name, date }) => (
  <div className="flex items-center justify-between p-2 hover:bg-white/10 rounded-lg transition-colors cursor-pointer group">
    <div className="flex items-center gap-3">
      <div className="w-8 h-8 bg-white/20 rounded flex items-center justify-center">
        <Download size={14} />
      </div>
      <div>
        <p className="text-xs font-bold group-hover:text-indigo-100">{name}</p>
        <p className="text-[10px] text-white/50">{date}</p>
      </div>
    </div>
    <Share2 size={12} className="text-white/30" />
  </div>
);

export default Reports;
