import React from 'react';
import { AuditEntry } from '@/src/types';
import { History, CheckCircle2 } from 'lucide-react';

interface TraceabilityMatrixProps {
  entries: AuditEntry[];
}

export const TraceabilityMatrix: React.FC<TraceabilityMatrixProps> = ({ entries }) => {
  return (
    <div className="glass-panel rounded-xl overflow-hidden">
      <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
        <div className="flex items-center gap-2">
          <History className="w-4 h-4 text-slate-500" />
          <h3 className="text-sm font-bold text-slate-800 uppercase tracking-tight">W3C PROV-O Traceability Matrix</h3>
        </div>
        <div className="flex items-center gap-1 text-[10px] font-mono text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
          <CheckCircle2 className="w-3 h-3" />
          FRE 902(13) COMPLIANT
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50/30">
              <th className="p-3 mono-label border-b border-slate-100">Data Entity</th>
              <th className="p-3 mono-label border-b border-slate-100">Source Origin</th>
              <th className="p-3 mono-label border-b border-slate-100">Processing Activity</th>
              <th className="p-3 mono-label border-b border-slate-100">Verification Hash (SHA3)</th>
              <th className="p-3 mono-label border-b border-slate-100">Timestamp</th>
            </tr>
          </thead>
          <tbody>
            {entries.map((entry) => (
              <tr key={entry.id} className="hover:bg-slate-50/50 transition-colors">
                <td className="p-3 text-xs font-medium text-slate-900">{entry.entity}</td>
                <td className="p-3 text-xs text-slate-600">{entry.origin}</td>
                <td className="p-3 text-xs text-slate-600">{entry.activity}</td>
                <td className="p-3 text-[10px] font-mono text-slate-400">{entry.hash}</td>
                <td className="p-3 text-[10px] text-slate-400">{entry.timestamp}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
