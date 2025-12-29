
import React from 'react';
import { 
  Settings, 
  User, 
  FileText, 
  Receipt, 
  Printer, 
  Shield, 
  Bell, 
  Info,
  ChevronRight,
  Database,
  Users,
  Box,
  Percent
} from 'lucide-react';
import { AppState } from '../types';

interface SettingsProps {
  state: AppState;
  setState: React.Dispatch<React.SetStateAction<AppState>>;
}

const SettingsPage: React.FC<SettingsProps> = ({ state }) => {
  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500 pb-12">
      <div>
        <h2 className="text-3xl font-extrabold text-gray-900">System Settings</h2>
        <p className="text-gray-500 mt-2">Customize SNK Pro to match your business workflow.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <SettingsCard 
          title="Company Profile" 
          desc="Managed business name, address, and legal information." 
          icon={User}
          items={['Basic Info', 'GST / VAT Details', 'Bank Details']}
        />
        <SettingsCard 
          title="Invoices & Transactions" 
          desc="Configure numbering, prefixes, and default due dates." 
          icon={FileText}
          items={['Sales Prefixes', 'Purchase Rules', 'Voucher Settings']}
        />
        <SettingsCard 
          title="Items & Godowns" 
          desc="Global item attributes, units, and inventory tracking." 
          icon={Box}
          items={['Custom Fields', 'Unit Conversions', 'Low Stock Thresholds']}
        />
        <SettingsCard 
          title="Taxes & Discounts" 
          desc="Tax regions, multi-slab GST, and automated discount rules." 
          icon={Percent}
          items={['Tax Rates', 'Discount Schemes', 'Tax Reporting']}
        />
        <SettingsCard 
          title="Print & Branding" 
          desc="Invoice templates, logos, and digital signatures." 
          icon={Printer}
          items={['Thermal Support', 'A4 Layouts', 'Header/Footer']}
        />
        <SettingsCard 
          title="User Permissions" 
          desc="Role-based access control and audit trails." 
          icon={Shield}
          items={['Manage Staff', 'Role Assignments', 'Security Logs']}
        />
      </div>

      <div className="bg-indigo-600 p-8 rounded-3xl text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6 overflow-hidden relative group">
        <div className="absolute inset-0 bg-indigo-500/20 group-hover:scale-110 transition-transform duration-700"></div>
        <div className="relative z-10">
          <h3 className="text-xl font-bold mb-2">Need a specialized setup?</h3>
          <p className="text-indigo-100 text-sm max-w-md">Our Gemini AI can help you configure your taxes and godowns based on your industry type.</p>
        </div>
        <button className="relative z-10 bg-white text-indigo-600 px-6 py-3 rounded-2xl font-bold hover:bg-indigo-50 transition-all flex items-center gap-2">
          Ask Gemini Config <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
};

const SettingsCard = ({ title, desc, icon: Icon, items }: any) => (
  <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
    <div className="flex items-center gap-4 mb-6">
      <div className="p-4 bg-gray-50 text-indigo-600 rounded-2xl">
        <Icon size={24} />
      </div>
      <div>
        <h3 className="font-extrabold text-gray-900">{title}</h3>
        <p className="text-xs text-gray-400 mt-1">{desc}</p>
      </div>
    </div>
    <div className="space-y-2">
      {items.map((item: string) => (
        <button key={item} className="w-full text-left p-3 hover:bg-gray-50 rounded-xl flex items-center justify-between group transition-colors">
          <span className="text-sm font-medium text-gray-700">{item}</span>
          <ChevronRight size={14} className="text-gray-300 group-hover:text-indigo-500 transition-transform group-hover:translate-x-1" />
        </button>
      ))}
    </div>
  </div>
);

export default SettingsPage;
