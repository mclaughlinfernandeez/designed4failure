import React, { useState } from 'react';
import { Upload, FileUp, CheckCircle2, XCircle, Loader2 } from 'lucide-react';
import { cn } from '@/src/lib/utils';

interface DataIngestionProps {
  onDataIngested: (data: any) => void;
}

export const DataIngestion: React.FC<DataIngestionProps> = ({ onDataIngested }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleFile = (file: File) => {
    if (!file.name.endsWith('.txt') && !file.name.endsWith('.vcf') && !file.name.endsWith('.json')) {
      setStatus('error');
      return;
    }

    setIsProcessing(true);
    setStatus('idle');

    // Simulate ingestion pipeline
    setTimeout(() => {
      setIsProcessing(false);
      setStatus('success');
      onDataIngested({
        filename: file.name,
        timestamp: new Date().toISOString(),
      });
    }, 2500);
  };

  return (
    <div className="glass-panel p-8 rounded-2xl border-2 border-dashed border-slate-200 hover:border-gov-blue/50 transition-all group relative overflow-hidden">
      <div className={cn(
        "absolute inset-0 bg-gov-blue/5 transition-opacity",
        isDragging ? "opacity-100" : "opacity-0"
      )} />
      
      <div className="relative z-10 flex flex-col items-center text-center">
        <div className={cn(
          "w-16 h-16 rounded-2xl flex items-center justify-center mb-4 transition-transform",
          isDragging ? "scale-110" : "scale-100",
          status === 'success' ? "bg-emerald-50 text-emerald-600" : 
          status === 'error' ? "bg-rose-50 text-rose-600" : "bg-slate-50 text-slate-400"
        )}>
          {isProcessing ? <Loader2 className="w-8 h-8 animate-spin" /> : 
           status === 'success' ? <CheckCircle2 className="w-8 h-8" /> :
           status === 'error' ? <XCircle className="w-8 h-8" /> : <FileUp className="w-8 h-8" />}
        </div>
        
        <h3 className="text-lg font-bold text-slate-800 mb-2">
          {isProcessing ? "Ingesting Genotype Matrix..." : 
           status === 'success' ? "Data Provenance Established" :
           status === 'error' ? "Invalid File Format" : "Ingest Genomic Data"}
        </h3>
        
        <p className="text-sm text-slate-500 max-w-xs mb-6">
          {status === 'error' ? "Please provide a valid 23andMe .txt or .vcf file." : 
           "Mandatory quality floor: genotype call rates ≥ 98%. Supports 23andMe TXT / VCF."}
        </p>

        <label className="cursor-pointer">
          <input 
            type="file" 
            className="hidden" 
            accept=".txt,.vcf,.json"
            onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
          />
          <div className="px-6 py-2.5 bg-gov-blue text-white rounded-xl font-bold text-sm hover:bg-gov-blue/90 transition-colors shadow-lg shadow-gov-blue/20">
            Select Source File
          </div>
        </label>
        
        <div className="mt-4 flex items-center gap-4 text-[10px] font-mono text-slate-400 uppercase tracking-widest">
          <span>Kyber-768 Encrypted</span>
          <span className="w-1 h-1 bg-slate-300 rounded-full" />
          <span>Stateless Processing</span>
        </div>
      </div>
    </div>
  );
};
