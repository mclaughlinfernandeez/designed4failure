import React from 'react';
import { GPRSData } from '@/src/types';
import { 
  ResponsiveContainer, 
  RadarChart, 
  PolarGrid, 
  PolarAngleAxis, 
  PolarRadiusAxis, 
  Radar,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Cell
} from 'recharts';
import { Activity, Info } from 'lucide-react';

interface GPRSVisualizationProps {
  data: GPRSData;
}

export const GPRSVisualization: React.FC<GPRSVisualizationProps> = ({ data }) => {
  const radarData = [
    { subject: 'Executive Function', A: 85, fullMark: 100 },
    { subject: 'Processing Speed', A: 65, fullMark: 100 },
    { subject: 'Attention Span', A: 45, fullMark: 100 },
    { subject: 'Motor Control', A: 90, fullMark: 100 },
    { subject: 'Sensory Reactivity', A: 70, fullMark: 100 },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
      <div className="glass-panel p-6 rounded-xl">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <Activity className="w-5 h-5 text-gov-blue" />
            <h3 className="font-bold text-slate-800">GPRS Index Analysis</h3>
          </div>
          <div className="text-right">
            <div className="mono-label">Composite Score</div>
            <div className="text-3xl font-black text-gov-blue">{data.gprs.toFixed(1)}</div>
          </div>
        </div>
        
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
              <PolarGrid stroke="#e2e8f0" />
              <PolarAngleAxis dataKey="subject" tick={{ fill: '#64748b', fontSize: 10 }} />
              <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
              <Radar
                name="Patient Profile"
                dataKey="A"
                stroke="#003366"
                fill="#003366"
                fillOpacity={0.2}
              />
            </RadarChart>
          </ResponsiveContainer>
        </div>
        
        <div className="mt-4 p-3 bg-slate-50 rounded-lg border border-slate-100">
          <div className="flex gap-2 text-[11px] text-slate-600 leading-relaxed">
            <Info className="w-4 h-4 text-gov-blue shrink-0" />
            <p>
              The <strong>Genetic-Phenotypic Risk Scoring (GPRS)</strong> index is a fusion unit generated via the weighted formula: 
              <code className="bg-white px-1 rounded mx-1 font-mono text-gov-blue">GPRS_i = α · std(PRS_i) + (1-α) · std(PHS_i)</code>.
            </p>
          </div>
        </div>
      </div>

      <div className="glass-panel p-6 rounded-xl">
        <h3 className="font-bold text-slate-800 mb-6">Neurogenetic Marker Distribution</h3>
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data.markers} layout="vertical">
              <XAxis type="number" hide />
              <YAxis 
                dataKey="rsid" 
                type="category" 
                tick={{ fill: '#64748b', fontSize: 10, fontFamily: 'monospace' }} 
                width={80}
              />
              <Tooltip 
                cursor={{ fill: '#f1f5f9' }}
                content={({ active, payload }) => {
                  if (active && payload && payload.length) {
                    const d = payload[0].payload;
                    return (
                      <div className="bg-white p-3 border border-slate-200 shadow-xl rounded-lg max-w-[200px]">
                        <div className="font-mono text-[10px] text-gov-blue font-bold mb-1">{d.rsid}</div>
                        <div className="text-xs font-bold mb-1">{d.variant}</div>
                        <div className="text-[10px] text-slate-500 mb-2">{d.description}</div>
                        <div className="text-[10px] font-bold text-gov-gold">{d.listing}</div>
                      </div>
                    );
                  }
                  return null;
                }}
              />
              <Bar dataKey="effectSize" radius={[0, 4, 4, 0]}>
                {data.markers.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.effectSize > 0.5 ? '#003366' : '#C5A059'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-4">
          <div className="p-3 border border-slate-100 rounded-lg">
            <div className="mono-label">PRS Component</div>
            <div className="text-xl font-bold text-slate-800">{data.prs.toFixed(2)}</div>
          </div>
          <div className="p-3 border border-slate-100 rounded-lg">
            <div className="mono-label">PHS Component</div>
            <div className="text-xl font-bold text-slate-800">{data.phs.toFixed(2)}</div>
          </div>
        </div>
      </div>
    </div>
  );
};
