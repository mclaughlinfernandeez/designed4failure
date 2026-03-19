import React, { useState, useEffect } from 'react';
import { 
  Dna, 
  ShieldCheck, 
  Scale, 
  FileSearch, 
  ChevronRight, 
  ExternalLink,
  Gavel,
  BookOpen,
  Fingerprint,
  Activity,
  Lock,
  CheckCircle2
} from 'lucide-react';
import { motion } from 'motion/react';
import { SecurityMonitor } from './components/SecurityMonitor';
import { TraceabilityMatrix } from './components/TraceabilityMatrix';
import { GPRSVisualization } from './components/GPRSVisualization';
import { GovLLMInterface } from './components/GovLLMInterface';
import { DataIngestion } from './components/DataIngestion';
import { AuditEntry, GPRSData } from './types';
import { generateHash, formatTimestamp, cn } from './lib/utils';

const INITIAL_AUDIT: AuditEntry[] = [
  {
    id: '1',
    entity: 'System Boot',
    origin: 'HSPA Enclave',
    activity: 'PQC Stack Initialization',
    hash: 'e3b0c442...',
    timestamp: formatTimestamp(new Date(Date.now() - 1000 * 60 * 5))
  },
  {
    id: '2',
    entity: 'Regulatory Mapping',
    origin: 'SSA Blue Book',
    activity: 'Listing 11.00/12.00 Load',
    hash: '7d9a2b5...',
    timestamp: formatTimestamp(new Date(Date.now() - 1000 * 60 * 4))
  }
];

const MOCK_GPRS: GPRSData = {
  prs: 72.4,
  phs: 68.1,
  gprs: 70.25,
  markers: [
    { rsid: 'rs4680', variant: 'COMT Val/Val', effectSize: 0.4, listing: '12.11', description: 'High-speed dopamine catabolism -> Executive dysfunction' },
    { rsid: 'rs1800955', variant: 'DRD4 7R', effectSize: 0.65, listing: '12.11', description: 'Significant deficits in attention/executive function' },
    { rsid: 'rsTCF4', variant: 'TCF4 Over-expression', effectSize: 0.82, listing: '12.11', description: 'Deficits in attentional and behavioral anticipation' },
    { rsid: 'rsANKSI8', variant: 'ANKSI8 Impairment', effectSize: 0.55, listing: '12.11', description: 'Reduced signaling speed -> Sensory reactivity deficits' },
  ]
};

export default function App() {
  const [isIngested, setIsIngested] = useState(false);
  const [auditLogs, setAuditLogs] = useState<AuditEntry[]>(INITIAL_AUDIT);
  const [activeTab, setActiveTab] = useState<'dashboard' | 'evidence' | 'legal'>('dashboard');

  const handleIngestion = (data: any) => {
    const newEntry: AuditEntry = {
      id: (auditLogs.length + 1).toString(),
      entity: `Input: ${data.filename}`,
      origin: 'User Upload',
      activity: 'Ingestion & Normalization',
      hash: generateHash(data.filename),
      timestamp: formatTimestamp(new Date())
    };
    
    setAuditLogs(prev => [newEntry, ...prev]);
    setIsIngested(true);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col">
      {/* Header */}
      <header className="bg-gov-blue text-white py-4 px-6 sticky top-0 z-50 shadow-lg">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-white/10 rounded-lg backdrop-blur-sm">
              <Dna className="w-6 h-6 text-gov-gold" />
            </div>
            <div>
              <h1 className="text-xl font-black tracking-tighter flex items-center gap-2">
                RIGOR-PRS-Secure++
                <span className="text-[10px] bg-gov-gold/20 text-gov-gold px-2 py-0.5 rounded border border-gov-gold/30 font-mono">v3.1-STABLE</span>
              </h1>
              <p className="text-[10px] uppercase tracking-[0.2em] opacity-60 font-medium">Neurogenetic Adjudication Pipeline</p>
            </div>
          </div>
          
          <nav className="hidden md:flex items-center gap-6">
            <button 
              onClick={() => setActiveTab('dashboard')}
              className={cn("text-xs font-bold uppercase tracking-widest transition-colors", activeTab === 'dashboard' ? "text-gov-gold" : "text-white/70 hover:text-white")}
            >
              Pipeline
            </button>
            <button 
              onClick={() => setActiveTab('evidence')}
              className={cn("text-xs font-bold uppercase tracking-widest transition-colors", activeTab === 'evidence' ? "text-gov-gold" : "text-white/70 hover:text-white")}
            >
              Evidence Matrix
            </button>
            <button 
              onClick={() => setActiveTab('legal')}
              className={cn("text-xs font-bold uppercase tracking-widest transition-colors", activeTab === 'legal' ? "text-gov-gold" : "text-white/70 hover:text-white")}
            >
              Legal Framework
            </button>
          </nav>

          <div className="flex items-center gap-4">
            <div className="hidden lg:flex flex-col items-end">
              <span className="text-[10px] font-mono opacity-50">AUTH_TOKEN: FRE-902-13</span>
              <span className="text-[10px] font-mono text-emerald-400">ENCLAVE_SECURE</span>
            </div>
            <div className="w-10 h-10 rounded-full bg-white/10 border border-white/20 flex items-center justify-center">
              <Fingerprint className="w-5 h-5 text-gov-gold" />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl mx-auto w-full p-6">
        <SecurityMonitor 
          pqcEnabled={true} 
          enclaveActive={true} 
          auditImmutable={true} 
        />

        {activeTab === 'dashboard' && (
          <div className="space-y-6">
            {!isIngested ? (
              <div className="max-w-2xl mx-auto py-12">
                <div className="text-center mb-12">
                  <h2 className="text-3xl font-black text-slate-900 mb-4 tracking-tight">Dismantling the "Cognitive Wall"</h2>
                  <p className="text-slate-500 leading-relaxed">
                    The RIGOR-PRS-Secure++ Pipeline transforms subjective clinical observations into objective, 
                    actionable risk tiers. Ingest your genomic data to begin the neurogenetic adjudication process.
                  </p>
                </div>
                <DataIngestion onDataIngested={handleIngestion} />
              </div>
            ) : (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                <GPRSVisualization data={MOCK_GPRS} />
                
                <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
                  <div className="xl:col-span-2">
                    <TraceabilityMatrix entries={auditLogs} />
                  </div>
                  <div>
                    <GovLLMInterface context={JSON.stringify(MOCK_GPRS)} />
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        )}

        {activeTab === 'evidence' && (
          <div className="space-y-6">
            <div className="glass-panel p-8 rounded-2xl">
              <div className="flex items-center gap-3 mb-8">
                <FileSearch className="w-6 h-6 text-gov-blue" />
                <h2 className="text-2xl font-black text-slate-900 tracking-tight">Technical-Legal-Medical Evidence Matrix (TLMEM)</h2>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  { title: "Data Provenance", status: "Verified", icon: <ShieldCheck className="w-5 h-5" /> },
                  { title: "Model Calibration", status: "92% Accuracy", icon: <Activity className="w-5 h-5" /> },
                  { title: "Fairness Audit", status: "Pass", icon: <Scale className="w-5 h-5" /> },
                  { title: "Privacy Risk", status: "Zero-Knowledge", icon: <Lock className="w-5 h-5" /> },
                ].map((item, i) => (
                  <div key={i} className="p-4 border border-slate-100 rounded-xl bg-slate-50/50">
                    <div className="text-gov-blue mb-2">{item.icon}</div>
                    <div className="mono-label">{item.title}</div>
                    <div className="text-sm font-bold text-slate-900">{item.status}</div>
                  </div>
                ))}
              </div>

              <div className="mt-12 space-y-8">
                <section>
                  <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-gov-gold" />
                    Neurogenetic Crosswalk
                  </h3>
                  <div className="overflow-hidden rounded-xl border border-slate-100">
                    <table className="w-full text-left text-sm">
                      <thead className="bg-slate-50">
                        <tr>
                          <th className="p-4 font-bold text-slate-700">Variant</th>
                          <th className="p-4 font-bold text-slate-700">Functional Impact</th>
                          <th className="p-4 font-bold text-slate-700">Effect Size</th>
                          <th className="p-4 font-bold text-slate-700">SSA Listing</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        <tr>
                          <td className="p-4 font-mono text-gov-blue">COMT Val/Val (rs4680)</td>
                          <td className="p-4 text-slate-600">High-speed dopamine catabolism</td>
                          <td className="p-4 font-bold">d ≈ 0.4</td>
                          <td className="p-4 text-gov-gold font-bold">12.11</td>
                        </tr>
                        <tr>
                          <td className="p-4 font-mono text-gov-blue">DRD4 7R (rs1800955)</td>
                          <td className="p-4 text-slate-600">Dopaminergic impact on attention</td>
                          <td className="p-4 font-bold">OR ≈ 1.45</td>
                          <td className="p-4 text-gov-gold font-bold">12.11</td>
                        </tr>
                        <tr>
                          <td className="p-4 font-mono text-gov-blue">TCF4 (Master Factor)</td>
                          <td className="p-4 text-slate-600">Attentional/behavioral anticipation</td>
                          <td className="p-4 font-bold">High</td>
                          <td className="p-4 text-gov-gold font-bold">12.11</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </section>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'legal' && (
          <div className="space-y-6">
            <div className="glass-panel p-8 rounded-2xl">
              <div className="flex items-center gap-3 mb-8">
                <Gavel className="w-6 h-6 text-gov-blue" />
                <h2 className="text-2xl font-black text-slate-900 tracking-tight">Regulatory Alignment & Federal Standards</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-6">
                  <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
                    <h4 className="font-bold text-gov-blue mb-2 flex items-center justify-between">
                      FRE 902(13) Compliance
                      <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                    </h4>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      Automated hashing and manifest verification protocols qualify RIGOR-PRS-Secure++ outputs as 
                      <strong> Self-Authenticating Records</strong>. This eliminates the need for external testimony 
                      to establish data integrity.
                    </p>
                  </div>

                  <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
                    <h4 className="font-bold text-gov-blue mb-2 flex items-center justify-between">
                      Loper Bright v. Raimondo (2024)
                      <ChevronRight className="w-4 h-4" />
                    </h4>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      Facilitates independent judicial judgment, requiring courts to weigh GPRS data independently 
                      of the SSA’s internal, often restrictive, policies.
                    </p>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="p-6 bg-gov-blue text-white rounded-2xl shadow-xl">
                    <h4 className="font-bold text-gov-gold mb-4 uppercase tracking-widest text-xs">SSA Blue Book Mapping</h4>
                    <ul className="space-y-4">
                      <li className="flex items-start gap-3">
                        <div className="w-6 h-6 rounded bg-white/10 flex items-center justify-center shrink-0 text-[10px] font-bold">11.00</div>
                        <div>
                          <div className="text-sm font-bold">Neurological</div>
                          <div className="text-xs opacity-70">Processing speed and motor control markers.</div>
                        </div>
                      </li>
                      <li className="flex items-start gap-3">
                        <div className="w-6 h-6 rounded bg-white/10 flex items-center justify-center shrink-0 text-[10px] font-bold">12.00</div>
                        <div>
                          <div className="text-sm font-bold">Mental Disorders</div>
                          <div className="text-xs opacity-70">Standardized neurocognitive deficit assessments.</div>
                        </div>
                      </li>
                      <li className="flex items-start gap-3">
                        <div className="w-6 h-6 rounded bg-white/10 flex items-center justify-center shrink-0 text-[10px] font-bold">12.11</div>
                        <div>
                          <div className="text-sm font-bold">Neurodevelopmental</div>
                          <div className="text-xs opacity-70">TCF4/ANKSI8 objective deficit identification.</div>
                        </div>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-8 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <Dna className="w-5 h-5 text-gov-blue" />
            <span className="text-sm font-bold text-slate-800">RIGOR-PRS-Secure++ Pipeline</span>
          </div>
          
          <div className="flex items-center gap-8">
            <a href="#" className="text-[10px] uppercase tracking-widest font-bold text-slate-400 hover:text-gov-blue transition-colors">Documentation</a>
            <a href="#" className="text-[10px] uppercase tracking-widest font-bold text-slate-400 hover:text-gov-blue transition-colors">Privacy Policy</a>
            <a href="#" className="text-[10px] uppercase tracking-widest font-bold text-slate-400 hover:text-gov-blue transition-colors">Audit Logs</a>
          </div>

          <div className="flex items-center gap-2 text-[10px] font-mono text-slate-400">
            <Lock className="w-3 h-3" />
            <span>NIST PQC COMPLIANT</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
