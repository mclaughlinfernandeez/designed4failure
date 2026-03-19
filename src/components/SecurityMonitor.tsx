import React from 'react';
import { Shield, Lock, Cpu, Activity } from 'lucide-react';
import { cn } from '@/src/lib/utils';

interface SecurityStatusProps {
  pqcEnabled: boolean;
  enclaveActive: boolean;
  auditImmutable: boolean;
}

export const SecurityMonitor: React.FC<SecurityStatusProps> = ({
  pqcEnabled,
  enclaveActive,
  auditImmutable,
}) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
      <StatusCard
        icon={<Shield className="w-4 h-4" />}
        label="PQC Status"
        value={pqcEnabled ? "Kyber-768 Active" : "Disabled"}
        status={pqcEnabled ? "success" : "error"}
        subtext="Quantum-Resilient AEAD"
      />
      <StatusCard
        icon={<Cpu className="w-4 h-4" />}
        label="Enclave Model"
        value={enclaveActive ? "Stateless HSPA" : "Inactive"}
        status={enclaveActive ? "success" : "warning"}
        subtext="ARMv8-A NEON Optimized"
      />
      <StatusCard
        icon={<Lock className="w-4 h-4" />}
        label="Audit Integrity"
        value={auditImmutable ? "SHA3-256 Verified" : "Unverified"}
        status={auditImmutable ? "success" : "error"}
        subtext="Immutable Traceability"
      />
    </div>
  );
};

interface StatusCardProps {
  icon: React.ReactNode;
  label: string;
  value: string;
  status: 'success' | 'warning' | 'error';
  subtext: string;
}

const StatusCard: React.FC<StatusCardProps> = ({ icon, label, value, status, subtext }) => {
  return (
    <div className="glass-panel p-4 rounded-lg flex items-start gap-3">
      <div className={cn(
        "p-2 rounded-md",
        status === 'success' && "bg-emerald-50 text-emerald-600",
        status === 'warning' && "bg-amber-50 text-amber-600",
        status === 'error' && "bg-rose-50 text-rose-600",
      )}>
        {icon}
      </div>
      <div>
        <div className="mono-label">{label}</div>
        <div className="text-sm font-bold text-slate-900">{value}</div>
        <div className="text-[10px] text-slate-500 mt-0.5">{subtext}</div>
      </div>
    </div>
  );
};
