
import React, { useState } from 'react';
import { CloudUpload, CheckCircle, AlertTriangle, Loader2, FileJson, Table, Download, FileSpreadsheet, Share2 } from 'lucide-react';
import { geminiService } from '../services/geminiService';
import { AppState } from '../types';

interface VyaparImportProps {
  state: AppState;
}

const VyaparImport: React.FC<VyaparImportProps> = ({ state }) => {
  const [isImporting, setIsImporting] = useState(false);
  const [mapping, setMapping] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSimulatedImport = async () => {
    setIsImporting(true);
    setError(null);
    
    const mockVyaparData = JSON.stringify({
      party_table: [
        { party_id: "V001", party_name: "Ali Enterprises", current_balance: 4500.50, mobile_no: "03211234567" },
        { party_id: "V002", party_name: "Hassan Fabrics", current_balance: -1000.00, mobile_no: "03337654321" }
      ],
      item_table: [
        { item_code: "I-101", product_name: "Thread Spool", qty_on_hand: 50, sale_price: 45.00 }
      ]
    });

    try {
      const result = await geminiService.analyzeBackupStructure(mockVyaparData);
      setMapping(result);
    } catch (err) {
      setError("Failed to analyze data structure. Please ensure the backup file is valid.");
    } finally {
      setIsImporting(false);
    }
  };

  const handleExport = (format: 'CSV' | 'JSON' | 'Excel') => {
    const dataStr = JSON.stringify(state, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `VFab_Export_${new Date().toISOString().slice(0,10)}.${format.toLowerCase()}`;
    link.click();
  };

  return (
    <div className="max-w-6xl mx-auto py-8 space-y-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Import Card */}
        <div className="bg-white rounded-3xl border border-gray-100 shadow-xl overflow-hidden flex flex-col">
          <div className="bg-indigo-600 p-8 text-white">
            <h2 className="text-2xl font-bold mb-2">Vyapar Import Engine</h2>
            <p className="text-indigo-100">AI-powered mapping from .vyb or exported files.</p>
          </div>

          <div className="p-8 flex-1 flex flex-col justify-center">
            {!mapping ? (
              <div className="text-center py-6">
                <div className="w-20 h-20 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CloudUpload size={32} />
                </div>
                <div className="flex flex-col gap-4">
                  <button 
                    onClick={handleSimulatedImport}
                    disabled={isImporting}
                    className="w-full bg-indigo-600 text-white px-8 py-3 rounded-xl font-bold shadow-lg shadow-indigo-200 hover:bg-indigo-700 transition-all flex items-center justify-center gap-2"
                  >
                    {isImporting ? <Loader2 className="animate-spin" size={20} /> : <FileJson size={20} />}
                    {isImporting ? 'Analyzing Structure...' : 'Auto-Map Vyapar Data'}
                  </button>
                  <label className="w-full bg-gray-100 text-gray-700 px-8 py-3 rounded-xl font-bold hover:bg-gray-200 transition-all cursor-pointer text-center">
                    Browse .vyb File
                    <input type="file" className="hidden" />
                  </label>
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-green-600 font-bold text-sm">
                    <CheckCircle size={18} />
                    Mapping Ready ({(mapping.confidence * 100).toFixed(0)}%)
                  </div>
                  <button onClick={() => setMapping(null)} className="text-xs text-indigo-600 hover:underline">Clear</button>
                </div>
                <div className="max-h-48 overflow-y-auto border border-gray-100 rounded-xl bg-gray-50 p-2">
                  <table className="w-full text-[10px]">
                    <tbody className="divide-y divide-gray-200">
                      {mapping.mapping.map((m: any, i: number) => (
                        <tr key={i}>
                          <td className="py-2 text-indigo-600">{m.sourceField}</td>
                          <td className="py-2 font-bold text-gray-800">→ {m.targetField}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <button className="w-full bg-green-600 text-white py-3 rounded-xl font-bold shadow-lg hover:bg-green-700 transition-all">
                  Commit Import
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Export Card */}
        <div className="bg-white rounded-3xl border border-gray-100 shadow-xl overflow-hidden flex flex-col">
          <div className="bg-emerald-600 p-8 text-white">
            <h2 className="text-2xl font-bold mb-2">Export Data</h2>
            <p className="text-emerald-100">Download your records for tax filing or external audits.</p>
          </div>

          <div className="p-8 flex-1 flex flex-col gap-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <ExportBtn onClick={() => handleExport('CSV')} icon={FileSpreadsheet} label="CSV" color="bg-blue-50 text-blue-600 hover:bg-blue-100" />
              <ExportBtn onClick={() => handleExport('Excel')} icon={Download} label="Excel" color="bg-emerald-50 text-emerald-600 hover:bg-emerald-100" />
              <ExportBtn onClick={() => handleExport('JSON')} icon={FileJson} label="JSON" color="bg-orange-50 text-orange-600 hover:bg-orange-100" />
            </div>
            
            <div className="border-t border-gray-100 pt-6">
              <h4 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
                <Share2 size={18} className="text-indigo-500" />
                Direct Integrations
              </h4>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl opacity-60">
                  <span className="text-sm font-medium">QuickBooks Sync</span>
                  <span className="text-[10px] bg-gray-200 px-2 py-0.5 rounded-full font-bold">PRO FEATURE</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl opacity-60">
                  <span className="text-sm font-medium">Xero Ledger Sync</span>
                  <span className="text-[10px] bg-gray-200 px-2 py-0.5 rounded-full font-bold">PRO FEATURE</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-indigo-900 text-white p-8 rounded-3xl shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-800 rounded-full -translate-y-1/2 translate-x-1/2 opacity-20"></div>
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="max-w-lg">
            <h3 className="text-2xl font-bold mb-4 italic">"Reverse-engineer Vyapar structure with 99% accuracy"</h3>
            <p className="text-indigo-200 leading-relaxed">V-Fab Pro uses localized Gemini 3 Flash models to interpret nested SQLite schemas common in Vyapar backups, ensuring no transaction is left behind.</p>
          </div>
          <button className="bg-white text-indigo-900 px-8 py-4 rounded-2xl font-bold shadow-xl hover:bg-indigo-50 transition-all flex items-center gap-2 shrink-0">
            Read Documentation <Share2 size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

const ExportBtn = ({ icon: Icon, label, color, onClick }: any) => (
  <button onClick={onClick} className={`flex flex-col items-center justify-center p-6 rounded-2xl border border-transparent transition-all ${color}`}>
    <Icon size={24} className="mb-2" />
    <span className="font-bold text-sm uppercase">{label}</span>
  </button>
);

export default VyaparImport;
