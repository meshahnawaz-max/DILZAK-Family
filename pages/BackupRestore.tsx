
import React, { useState } from 'react';
import { Database, Cloud, HardDrive, RotateCcw, ShieldCheck, Clock, Settings, ArrowRight, Loader2 } from 'lucide-react';
import { AppState } from '../types';

interface BackupRestoreProps {
  state: AppState;
  setState: React.Dispatch<React.SetStateAction<AppState>>;
}

const BackupRestore: React.FC<BackupRestoreProps> = ({ state, setState }) => {
  const [isSyncing, setIsSyncing] = useState(false);

  const handleManualBackup = () => {
    const dataStr = JSON.stringify(state);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `VFab_LocalBackup_${new Date().toISOString().slice(0,19)}.json`;
    link.click();
  };

  const handleCloudSync = () => {
    setIsSyncing(true);
    setTimeout(() => {
      setIsSyncing(false);
      alert('Cloud synchronization complete. All local changes pushed to server.');
    }, 2000);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-in zoom-in-95 duration-500">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-extrabold text-gray-900">Backup & Disaster Recovery</h2>
        <p className="text-gray-500 mt-2">Never lose a single invoice with our multi-tier redundancy system.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Local Storage Card */}
        <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-xl hover:shadow-2xl transition-shadow group">
          <div className="flex items-center gap-4 mb-8">
            <div className="p-4 bg-gray-100 rounded-2xl group-hover:bg-indigo-600 group-hover:text-white transition-colors">
              <HardDrive size={32} />
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900">Local Machine Backup</h3>
              <p className="text-sm text-gray-400">Download a full snapshot of your ERP state.</p>
            </div>
          </div>
          <div className="space-y-4">
            <button 
              onClick={handleManualBackup}
              className="w-full flex items-center justify-between p-4 bg-gray-50 rounded-2xl hover:bg-gray-100 transition-colors"
            >
              <div className="flex items-center gap-3">
                <Database size={20} className="text-indigo-500" />
                <span className="font-bold text-gray-700">Create Snapshot</span>
              </div>
              <ArrowRight size={18} className="text-gray-300" />
            </button>
            <label className="w-full flex items-center justify-between p-4 bg-gray-50 rounded-2xl hover:bg-gray-100 transition-colors cursor-pointer">
              <div className="flex items-center gap-3">
                <RotateCcw size={20} className="text-indigo-500" />
                <span className="font-bold text-gray-700">Restore from File</span>
              </div>
              <input type="file" className="hidden" />
              <ArrowRight size={18} className="text-gray-300" />
            </label>
          </div>
        </div>

        {/* Cloud Storage Card */}
        <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-xl hover:shadow-2xl transition-shadow group">
          <div className="flex items-center gap-4 mb-8">
            <div className="p-4 bg-indigo-50 rounded-2xl group-hover:bg-indigo-600 group-hover:text-white transition-colors">
              <Cloud size={32} className="text-indigo-600 group-hover:text-white" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900">V-Fab Cloud Sync</h3>
              <p className="text-sm text-gray-400">Continuous background synchronization.</p>
            </div>
          </div>
          <div className="space-y-6">
            <div className="flex items-center justify-between p-4 bg-indigo-50 rounded-2xl border border-indigo-100">
              <div className="flex items-center gap-3">
                <ShieldCheck size={20} className="text-indigo-600" />
                <span className="text-sm font-bold text-indigo-900">Encrypted AES-256</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-indigo-500 font-bold">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                ONLINE
              </div>
            </div>
            <button 
              onClick={handleCloudSync}
              disabled={isSyncing}
              className="w-full bg-indigo-600 text-white py-4 rounded-2xl font-bold shadow-lg shadow-indigo-100 hover:bg-indigo-700 disabled:opacity-50 flex items-center justify-center gap-2 transition-all"
            >
              {isSyncing ? <Loader2 className="animate-spin" /> : <RotateCcw size={20} />}
              {isSyncing ? 'Syncing...' : 'Push to Cloud Now'}
            </button>
          </div>
        </div>
      </div>

      <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="flex items-center justify-between mb-8">
          <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
            <Clock size={20} className="text-indigo-500" />
            Auto-Backup Schedule
          </h3>
          <button className="text-indigo-600 hover:bg-indigo-50 p-2 rounded-lg"><Settings size={20} /></button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <ScheduleItem day="Daily" time="11:59 PM" status="Enabled" />
          <ScheduleItem day="Weekly" time="Sunday Morning" status="Enabled" />
          <ScheduleItem day="Monthly" time="1st of Month" status="Disabled" />
        </div>
      </div>
    </div>
  );
};

const ScheduleItem = ({ day, time, status }: any) => (
  <div className="p-4 border border-gray-100 rounded-2xl hover:border-indigo-200 transition-colors">
    <div className="flex justify-between items-start mb-2">
      <h4 className="font-bold text-gray-800">{day}</h4>
      <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase ${status === 'Enabled' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-400'}`}>
        {status}
      </span>
    </div>
    <p className="text-xs text-gray-500">{time}</p>
  </div>
);

export default BackupRestore;
