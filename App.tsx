
import React, { useState, useMemo, useEffect } from 'react';
import { 
  LayoutDashboard, 
  Users, 
  Package, 
  ShoppingCart, 
  Truck, 
  Factory, 
  FileText, 
  Settings, 
  CloudUpload, 
  Globe, 
  Wallet,
  PieChart,
  Boxes,
  Bell,
  Search,
  Plus,
  Sparkles,
  Mic,
  MessageSquare,
  ChevronLeft,
  ChevronRight,
  Receipt,
  Database,
  Store,
  Landmark,
  Briefcase
} from 'lucide-react';
import { AppState, Party, Item, Godown, BOM, TransactionType, ItemCategory } from './types';
import Dashboard from './pages/Dashboard';
import Inventory from './pages/Inventory';
import Sales from './pages/Sales';
import Purchases from './pages/Purchases';
import Expenses from './pages/Expenses';
import Manufacturing from './pages/Manufacturing';
import VyaparImport from './pages/VyaparImport';
import Reports from './pages/Reports';
import AIHub from './pages/AIHub';
import BackupRestore from './pages/BackupRestore';
import OnlineStore from './pages/OnlineStore';
import AIChatbot from './components/AIChatbot';
import Parties from './pages/Parties';
import CashBank from './pages/CashBank';
import Assets from './pages/Assets';
import SettingsPage from './pages/Settings';
import { translations, Language } from './i18n';

const INITIAL_STATE: AppState = {
  parties: [
    { id: 'p1', name: 'Zohaib Traders', type: 'Customer', phone: '0300-1234567', balance: 50000, currency: 'PKR' },
    { id: 'p2', name: 'Raw Material Corp', type: 'Supplier', phone: '0311-9876543', balance: -20000, currency: 'PKR' }
  ],
  items: [
    { id: 'i1', name: 'Premium Leather', category: ItemCategory.RAW_MATERIAL, stock: 500, unit: 'sqft', salesPrice: 0, purchasePrice: 150, godownId: 'g1' },
    { id: 'i2', name: 'Designer Shoes (M1)', category: ItemCategory.FINISHED_GOODS, stock: 45, unit: 'pair', salesPrice: 4500, purchasePrice: 0, godownId: 'g1' }
  ],
  godowns: [
    { id: 'g1', name: 'Main Warehouse', location: 'Industrial Area, Karachi' },
    { id: 'g2', name: 'North Godown', location: 'Faisalabad' }
  ],
  accounts: [
    { id: 'a1', name: 'Cash in Hand', type: 'Cash', balance: 125000 },
    { id: 'a2', name: 'Habib Bank Ltd', type: 'Bank', balance: 1450000, accountNo: 'PK89HABB000123456' }
  ],
  assets: [
    { id: 'as1', name: 'Production Machinery', value: 850000, purchaseDate: '2023-01-10', depreciationRate: 10 },
    { id: 'as2', name: 'Delivery Van', value: 3200000, purchaseDate: '2023-05-15', depreciationRate: 15 }
  ],
  boms: [
    { id: 'b1', finishedGoodId: 'i2', components: [{ itemId: 'i1', quantity: 2.5 }], laborCost: 500 }
  ],
  productionOrders: [],
  transactions: [
    { id: 't1', type: TransactionType.SALE, partyId: 'p1', items: [{ itemId: 'i2', quantity: 2, price: 4500 }], totalAmount: 9000, date: '2023-10-01', referenceNo: 'INV-001' },
    { id: 't2', type: TransactionType.PURCHASE, partyId: 'p2', items: [{ itemId: 'i1', quantity: 100, price: 150 }], totalAmount: 15000, date: '2023-10-05', referenceNo: 'PUR-001' }
  ],
  currency: 'PKR'
};

const App: React.FC = () => {
  const [state, setState] = useState<AppState>(INITIAL_STATE);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isSidebarOpen, setSidebarOpen] = useState(true);
  const [lang, setLang] = useState<Language>('en');

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ur' ? 'rtl' : 'ltr';
  }, [lang]);

  const stats = useMemo(() => {
    const sales = state.transactions
      .filter(t => t.type === TransactionType.SALE)
      .reduce((sum, t) => sum + t.totalAmount, 0);
    const purchases = state.transactions
      .filter(t => t.type === TransactionType.PURCHASE)
      .reduce((sum, t) => sum + t.totalAmount, 0);
    const lowStock = state.items.filter(i => i.stock < 10).length;
    
    return { sales, purchases, lowStock };
  }, [state.transactions, state.items]);

  const t = translations[lang];

  const navItems = [
    { id: 'dashboard', label: t.dashboard, icon: LayoutDashboard },
    { id: 'parties', label: 'Parties', icon: Users },
    { id: 'items', label: 'Items', icon: Package },
    { id: 'sales', label: t.sales, icon: ShoppingCart },
    { id: 'purchases', label: 'Purchases', icon: Truck },
    { id: 'cash-bank', label: 'Cash & Bank', icon: Landmark },
    { id: 'expenses', label: 'Expenses', icon: Receipt },
    { id: 'manufacturing', label: t.manufacturing, icon: Factory },
    { id: 'assets', label: 'Assets', icon: Briefcase },
    { id: 'online-store', label: 'Online Store', icon: Store },
    { id: 'ai-hub', label: 'AI Studio', icon: Sparkles },
    { id: 'reports', label: 'Reports', icon: FileText },
    { id: 'vyapar', label: 'Vyapar Tools', icon: CloudUpload },
    { id: 'backup', label: 'Backup & Restore', icon: Database },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden relative safe-area-inset-top safe-area-inset-bottom">
      {/* Sidebar */}
      <aside className={`bg-white border-r border-gray-200 transition-all duration-300 ${isSidebarOpen ? 'w-64' : 'w-20'} flex flex-col z-20 shadow-xl lg:shadow-none`}>
        <div className="p-6 flex items-center gap-3">
          <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold text-xl shadow-lg">S</div>
          {isSidebarOpen && <span className="font-bold text-xl tracking-tight text-gray-800">SNK Pro</span>}
        </div>
        
        <nav className="flex-1 px-4 space-y-1 overflow-y-auto">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all ${
                activeTab === item.id 
                ? 'bg-indigo-600 text-white shadow-lg' 
                : 'text-gray-500 hover:bg-gray-100'
              } ${lang === 'ur' ? 'flex-row-reverse' : ''}`}
            >
              <item.icon size={20} />
              {isSidebarOpen && <span className="truncate text-sm font-medium">{item.label}</span>}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-gray-100 flex flex-col gap-2">
          <button 
            onClick={() => setLang(lang === 'en' ? 'ur' : 'en')}
            className={`w-full flex items-center gap-3 px-3 py-2 text-gray-500 hover:bg-gray-100 rounded-lg ${lang === 'ur' ? 'flex-row-reverse' : ''}`}
          >
            <Globe size={20} />
            {isSidebarOpen && <span>{lang === 'en' ? 'اردو' : 'English'}</span>}
          </button>
          <button 
            onClick={() => setState(prev => ({ ...prev, currency: prev.currency === 'PKR' ? 'USD' : 'PKR' }))}
            className={`w-full flex items-center gap-3 px-3 py-2 text-gray-500 hover:bg-gray-100 rounded-lg ${lang === 'ur' ? 'flex-row-reverse' : ''}`}
          >
            <Wallet size={20} />
            {isSidebarOpen && <span>{state.currency}</span>}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Top Header */}
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-4 lg:px-8 z-10 shrink-0">
          <div className="flex items-center gap-4">
            <button onClick={() => setSidebarOpen(!isSidebarOpen)} className="p-2 hover:bg-gray-100 rounded-lg">
              {isSidebarOpen ? <ChevronLeft size={20} /> : <ChevronRight size={20} />}
            </button>
            <h1 className="text-lg lg:text-xl font-bold capitalize truncate">{activeTab.replace('-', ' ')}</h1>
          </div>
          <div className="flex items-center gap-2 lg:gap-6">
            <div className="hidden md:block relative group">
              <input 
                type="text" 
                placeholder="Ask Gemini..." 
                className="pl-10 pr-4 py-2 bg-gray-100 border-none rounded-full w-48 lg:w-64 focus:ring-2 focus:ring-indigo-500 text-sm transition-all" 
              />
              <Search className="absolute left-3 top-2.5 text-gray-400" size={16} />
            </div>
            <button className="relative p-2 text-gray-400 hover:text-indigo-600">
              <Bell size={20} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 border border-white shadow-sm"></div>
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-4 lg:p-8">
          {activeTab === 'dashboard' && <Dashboard state={state} stats={stats} />}
          {activeTab === 'parties' && <Parties state={state} setState={setState} />}
          {activeTab === 'items' && <Inventory state={state} setState={setState} />}
          {activeTab === 'sales' && <Sales state={state} setState={setState} />}
          {activeTab === 'purchases' && <Purchases state={state} setState={setState} />}
          {activeTab === 'expenses' && <Expenses state={state} setState={setState} />}
          {activeTab === 'cash-bank' && <CashBank state={state} setState={setState} />}
          {activeTab === 'manufacturing' && <Manufacturing state={state} setState={setState} />}
          {activeTab === 'assets' && <Assets state={state} setState={setState} />}
          {activeTab === 'online-store' && <OnlineStore state={state} />}
          {activeTab === 'ai-hub' && <AIHub />}
          {activeTab === 'vyapar' && <VyaparImport state={state} />}
          {activeTab === 'reports' && <Reports state={state} />}
          {activeTab === 'backup' && <BackupRestore state={state} setState={setState} />}
          {activeTab === 'settings' && <SettingsPage state={state} setState={setState} />}
        </div>
      </main>

      {/* Persistent AI Chatbot */}
      <AIChatbot />
    </div>
  );
};

export default App;
