import React from 'react';
import { Station5Data, ThemeConfig } from '../../types/station';
import StationCard from './StationCard';

interface Props {
  data: Station5Data;
  theme: ThemeConfig;
}

export default function Station5Grammar({ data, theme }: Props) {
  return (
    <StationCard stationNumber={5} title={data.title} instruction={data.instruction} theme={theme}>
      <div className="space-y-5">
        {data.rules.map((rule, i) => (
          <div key={i} className={`${theme.cardBg} rounded-xl p-4 border ${theme.borderColor}`}>
            {/* Monster header */}
            <div className="flex items-center gap-3 mb-3">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-violet-400 to-purple-500 text-white flex items-center justify-center text-2xl shadow-lg">
                👾
              </div>
              <div>
                <p className="font-bold text-base">{rule.monsterName}</p>
                <p className="text-xs opacity-60 italic">{rule.monsterDescription}</p>
              </div>
            </div>

            {/* Formula box */}
            <div className={`rounded-lg p-3 mb-3 ${theme.stationColors[4]} border`}>
              <p className="text-xs font-bold mb-1 opacity-60">FORMULA</p>
              <p className="font-mono text-sm font-bold">{rule.formula}</p>
            </div>

            {/* Mindmap-style examples */}
            <div className="pl-4 border-l-3 border-purple-300 space-y-2">
              <p className="text-xs font-bold opacity-60">EXAMPLES</p>
              {rule.examples.map((ex, j) => (
                <div key={j} className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-purple-400 shrink-0" />
                  <p className="text-sm">{ex}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </StationCard>
  );
}
