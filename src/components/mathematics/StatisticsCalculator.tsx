'use client';

import { useState } from 'react';
import { calculateStatistics } from '@/lib/mathematics-db';
import { BarChart3, Plus, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function StatisticsCalculator() {
  const [dataStr, setDataStr] = useState('12, 15, 18, 22, 15, 30, 25, 15, 20, 28');

  const data = dataStr
    .split(',')
    .map(s => parseFloat(s.trim()))
    .filter(n => !isNaN(n));

  const result = calculateStatistics(data);

  return (
    <div className="bg-slate-900 text-slate-100 p-6 rounded-3xl border border-slate-800 shadow-xl space-y-6">
      <div>
        <h3 className="text-lg font-bold text-white flex items-center gap-2">
          <BarChart3 className="h-5 w-5 text-emerald-400" /> Statistics Calculator
        </h3>
        <p className="text-xs text-slate-400">Enter comma-separated data to calculate mean, median, mode, standard deviation, and variance.</p>
      </div>

      <div className="space-y-2">
        <label className="text-xs font-semibold text-slate-300">Data Set (comma-separated numbers):</label>
        <textarea
          value={dataStr}
          onChange={e => setDataStr(e.target.value)}
          className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-2xl font-mono text-sm text-slate-100 outline-none focus:ring-2 focus:ring-emerald-500 resize-none"
          rows={2}
          placeholder="e.g. 12, 15, 18, 22, 30..."
        />
      </div>

      {data.length > 0 && (
        <>
          {/* Bar Chart Visualization */}
          <div className="h-40 bg-slate-950 rounded-2xl border border-slate-800 p-4 flex items-end gap-1.5 overflow-x-auto">
            {data.map((val, i) => {
              const maxVal = Math.max(...data);
              const barH = maxVal > 0 ? (val / maxVal) * 100 : 0;
              const isMean = Math.abs(val - result.mean) < 0.01;
              return (
                <div key={i} className="flex flex-col items-center gap-1 min-w-[20px]">
                  <span className="text-[9px] font-mono text-slate-400">{val}</span>
                  <div
                    className={`w-5 rounded-t-md transition-all ${isMean ? 'bg-amber-500' : 'bg-emerald-600'}`}
                    style={{ height: `${barH}%` }}
                  />
                </div>
              );
            })}
          </div>

          {/* Results Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            <div className="p-3 bg-slate-950 rounded-2xl border border-slate-800">
              <span className="text-[10px] text-slate-400 block">Mean (x̄)</span>
              <span className="text-lg font-bold font-mono text-emerald-400">{result.mean}</span>
            </div>
            <div className="p-3 bg-slate-950 rounded-2xl border border-slate-800">
              <span className="text-[10px] text-slate-400 block">Median</span>
              <span className="text-lg font-bold font-mono text-cyan-400">{result.median}</span>
            </div>
            <div className="p-3 bg-slate-950 rounded-2xl border border-slate-800">
              <span className="text-[10px] text-slate-400 block">Mode</span>
              <span className="text-lg font-bold font-mono text-amber-400">{result.mode.length > 0 ? result.mode.join(', ') : 'None'}</span>
            </div>
            <div className="p-3 bg-slate-950 rounded-2xl border border-slate-800">
              <span className="text-[10px] text-slate-400 block">Range</span>
              <span className="text-lg font-bold font-mono text-indigo-400">{result.range}</span>
            </div>
            <div className="p-3 bg-slate-950 rounded-2xl border border-slate-800">
              <span className="text-[10px] text-slate-400 block">Std Dev (σ)</span>
              <span className="text-lg font-bold font-mono text-rose-400">{result.standardDeviation}</span>
            </div>
            <div className="p-3 bg-slate-950 rounded-2xl border border-slate-800">
              <span className="text-[10px] text-slate-400 block">Variance (σ²)</span>
              <span className="text-lg font-bold font-mono text-purple-400">{result.variance}</span>
            </div>
            <div className="p-3 bg-slate-950 rounded-2xl border border-slate-800">
              <span className="text-[10px] text-slate-400 block">Count (n)</span>
              <span className="text-lg font-bold font-mono text-slate-300">{result.count}</span>
            </div>
            <div className="p-3 bg-slate-950 rounded-2xl border border-slate-800">
              <span className="text-[10px] text-slate-400 block">Sum (Σx)</span>
              <span className="text-lg font-bold font-mono text-slate-300">{data.reduce((s, v) => s + v, 0)}</span>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
