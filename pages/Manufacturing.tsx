
import React, { useState } from 'react';
import { Factory, Plus, Settings, ChevronRight, Wrench, Info, CheckCircle2 } from 'lucide-react';
import { AppState, BOM, ItemCategory } from '../types';

interface ManufacturingProps {
  state: AppState;
  setState: React.Dispatch<React.SetStateAction<AppState>>;
}

const Manufacturing: React.FC<ManufacturingProps> = ({ state, setState }) => {
  const [isBOMModalOpen, setIsBOMModalOpen] = useState(false);

  const finishedGoods = state.items.filter(i => i.category === ItemCategory.FINISHED_GOODS);
  const rawMaterials = state.items.filter(i => i.category === ItemCategory.RAW_MATERIAL);

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Manufacturing & BOM</h2>
          <p className="text-gray-500">Manage production recipes and track factory orders.</p>
        </div>
        <div className="flex gap-4">
          <button className="bg-white border border-gray-200 text-gray-700 px-4 py-2 rounded-xl flex items-center gap-2 hover:bg-gray-50 transition-all font-semibold">
            <Wrench size={18} />
            Godowns
          </button>
          <button 
            onClick={() => setIsBOMModalOpen(true)}
            className="bg-indigo-600 text-white px-4 py-2 rounded-xl flex items-center gap-2 hover:bg-indigo-700 shadow-lg shadow-indigo-100 transition-all font-semibold"
          >
            <Plus size={18} />
            New Production Recipe (BOM)
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Production Queue */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-gray-50 flex justify-between items-center">
              <h3 className="font-bold text-gray-800">Active Production Orders</h3>
              <span className="text-xs bg-indigo-50 text-indigo-600 px-2 py-1 rounded-full font-bold">5 Pending</span>
            </div>
            <div className="divide-y divide-gray-50">
              {[1, 2, 3].map((order) => (
                <div key={order} className="p-6 flex items-center justify-between hover:bg-gray-50 transition-colors cursor-pointer">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-indigo-50 rounded-xl flex items-center justify-center text-indigo-600">
                      <Factory size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900">Batch #PROD-10{order}</h4>
                      <p className="text-sm text-gray-500">Item: Premium Designer Shoes • Target: 100 Pairs</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-6">
                    <div className="text-right">
                      <div className="w-32 h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div className="bg-indigo-500 h-full w-2/3"></div>
                      </div>
                      <span className="text-[10px] text-gray-400 font-bold uppercase mt-1 block">65% Processed</span>
                    </div>
                    <ChevronRight className="text-gray-300" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recipes / BOMs List */}
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <h3 className="font-bold text-gray-800 mb-6">Master BOMs</h3>
            <div className="space-y-4">
              {state.boms.map((bom) => {
                const product = state.items.find(i => i.id === bom.finishedGoodId);
                return (
                  <div key={bom.id} className="p-4 bg-gray-50 rounded-2xl border border-gray-100 hover:border-indigo-200 transition-colors">
                    <div className="flex justify-between items-start mb-3">
                      <h4 className="font-bold text-gray-900">{product?.name || 'Unknown Product'}</h4>
                      <button className="text-gray-400 hover:text-indigo-600"><Settings size={16} /></button>
                    </div>
                    <div className="space-y-2 mb-4">
                      {bom.components.map((comp, idx) => {
                        const item = state.items.find(i => i.id === comp.itemId);
                        return (
                          <div key={idx} className="flex justify-between text-xs">
                            <span className="text-gray-500">{item?.name}</span>
                            <span className="font-medium">{comp.quantity} {item?.unit}</span>
                          </div>
                        );
                      })}
                    </div>
                    <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                      <span className="text-xs text-gray-400">Total Labor: {state.currency} {bom.laborCost}</span>
                      <button className="text-xs font-bold text-indigo-600 hover:underline">Start Batch</button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="bg-indigo-50 p-6 rounded-2xl border border-indigo-100">
            <div className="flex gap-3 mb-4">
              <Info className="text-indigo-600 shrink-0" size={20} />
              <h4 className="font-bold text-indigo-900">Manufacturing Tip</h4>
            </div>
            <p className="text-sm text-indigo-700 leading-relaxed">
              Maintain optimal stock by setting 'Auto-Purchase' triggers for raw materials based on active production queues.
            </p>
          </div>
        </div>
      </div>

      {/* Mock Modal for BOM Creation */}
      {isBOMModalOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl w-full max-w-2xl shadow-2xl animate-in zoom-in-95">
            <div className="p-8">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-2xl font-bold text-gray-900">Create Production Recipe</h3>
                <button onClick={() => setIsBOMModalOpen(false)} className="text-gray-400 hover:text-gray-600">×</button>
              </div>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Target Finished Good</label>
                  <select className="w-full bg-gray-50 border border-gray-100 p-3 rounded-xl">
                    <option>Select Product...</option>
                    {finishedGoods.map(g => <option key={g.id} value={g.id}>{g.name}</option>)}
                  </select>
                </div>

                <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
                  <h4 className="font-bold text-gray-800 mb-4">Raw Material Requirements (per unit)</h4>
                  <div className="space-y-4">
                    <div className="flex gap-4">
                      <select className="flex-1 bg-white border border-gray-200 p-2 rounded-lg text-sm">
                        <option>Choose Item...</option>
                        {rawMaterials.map(r => <option key={r.id} value={r.id}>{r.name}</option>)}
                      </select>
                      <input type="number" placeholder="Qty" className="w-24 bg-white border border-gray-200 p-2 rounded-lg text-sm" />
                      <button className="p-2 text-indigo-600 hover:bg-indigo-50 rounded-lg"><Plus size={20} /></button>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Estimated Labor Cost</label>
                    <input type="number" className="w-full bg-gray-50 border border-gray-100 p-3 rounded-xl" placeholder="0.00" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Wastage Tolerance %</label>
                    <input type="number" className="w-full bg-gray-50 border border-gray-100 p-3 rounded-xl" placeholder="2%" />
                  </div>
                </div>
              </div>

              <div className="mt-8 flex gap-4">
                <button className="flex-1 bg-indigo-600 text-white py-3 rounded-xl font-bold shadow-lg shadow-indigo-100 hover:bg-indigo-700 transition-all">Save BOM</button>
                <button onClick={() => setIsBOMModalOpen(false)} className="px-6 py-3 text-gray-500 font-bold hover:bg-gray-100 rounded-xl">Cancel</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Manufacturing;
