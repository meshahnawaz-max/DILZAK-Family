
import React, { useState } from 'react';
import { Users, Plus, Search, Filter, MoreVertical, Phone, MessageSquare, Download } from 'lucide-react';
import { AppState, Party } from '../types';

interface PartiesProps {
  state: AppState;
  setState: React.Dispatch<React.SetStateAction<AppState>>;
}

const Parties: React.FC<PartiesProps> = ({ state, setState }) => {
  const [filter, setFilter] = useState<'All' | 'Customer' | 'Supplier' | 'Agent' | 'Transporter'>('All');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredParties = state.parties.filter(p => {
    const matchesFilter = filter === 'All' || p.type === filter;
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) || p.phone.includes(searchTerm);
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Party Master</h2>
          <p className="text-gray-500">Manage customers, suppliers, and external agents.</p>
        </div>
        <div className="flex gap-3">
          <button className="bg-white border border-gray-200 text-gray-700 px-4 py-2 rounded-xl flex items-center gap-2 hover:bg-gray-50 transition-all font-semibold shadow-sm">
            <Download size={18} />
            Export List
          </button>
          <button className="bg-indigo-600 text-white px-6 py-2 rounded-xl flex items-center gap-2 hover:bg-indigo-700 shadow-lg shadow-indigo-100 transition-all font-bold">
            <Plus size={18} />
            Add New Party
          </button>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-gray-50 flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="flex gap-2 bg-gray-100 p-1 rounded-xl">
            {(['All', 'Customer', 'Supplier', 'Agent', 'Transporter'] as const).map((t) => (
              <button
                key={t}
                onClick={() => setFilter(t)}
                className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  filter === t ? 'bg-white text-indigo-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
          <div className="relative w-full md:w-64">
            <Search size={18} className="absolute left-3 top-2.5 text-gray-400" />
            <input 
              type="text" 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search name or phone..." 
              className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-100 rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 outline-none" 
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50 text-gray-500 uppercase text-[10px] tracking-wider font-extrabold">
              <tr>
                <th className="px-6 py-4">Party Details</th>
                <th className="px-6 py-4">Type</th>
                <th className="px-6 py-4">Contact</th>
                <th className="px-6 py-4">Balance</th>
                <th className="px-6 py-4"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filteredParties.map(party => (
                <tr key={party.id} className="hover:bg-gray-50 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center font-bold">
                        {party.name.charAt(0)}
                      </div>
                      <p className="font-bold text-gray-900">{party.name}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase ${
                      party.type === 'Customer' ? 'bg-blue-100 text-blue-700' :
                      party.type === 'Supplier' ? 'bg-amber-100 text-amber-700' :
                      'bg-gray-100 text-gray-700'
                    }`}>
                      {party.type}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-4">
                      <a href={`tel:${party.phone}`} className="text-gray-400 hover:text-indigo-600"><Phone size={16} /></a>
                      <a href={`https://wa.me/${party.phone}`} className="text-gray-400 hover:text-green-600"><MessageSquare size={16} /></a>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <p className={`font-bold ${party.balance > 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {state.currency} {Math.abs(party.balance).toLocaleString()}
                    </p>
                    <p className="text-[10px] text-gray-400 font-bold uppercase">
                      {party.balance > 0 ? 'To Collect' : 'To Pay'}
                    </p>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-gray-400 hover:text-gray-600"><MoreVertical size={20} /></button>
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

export default Parties;
