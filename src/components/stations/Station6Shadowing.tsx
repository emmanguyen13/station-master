import React from 'react';
import { Station6Data, ThemeConfig } from '../../types/station';
import StationCard from './StationCard';

interface Props {
  data: Station6Data;
  theme: ThemeConfig;
}

export default function Station6Shadowing({ data, theme }: Props) {
  return (
    <StationCard stationNumber={6} title={data.title} instruction={data.instruction} theme={theme}>
      <div className="space-y-3">
        {data.phrases.map((phrase, i) => (
          <div key={i} className={`${theme.cardBg} rounded-xl p-3 border ${theme.borderColor} flex items-center gap-3`}>
            {/* Play icon placeholder */}
            <div className="shrink-0 w-10 h-10 rounded-full bg-gradient-to-br from-teal-400 to-cyan-500 text-white flex items-center justify-center shadow">
              <svg className="w-5 h-5 ml-0.5" fill="currentColor" viewBox="0 0 20 20">
                <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
              </svg>
            </div>
            <div className="flex-1">
              <p className="font-medium text-sm">{phrase.text}</p>
              <div className="flex items-center gap-2 mt-1.5">
                <div className="flex gap-0.5">
                  {[1, 2, 3].map(n => (
                    <div key={n} className="w-5 h-5 rounded border border-gray-300 flex items-center justify-center text-[10px] text-gray-400">
                      {n}
                    </div>
                  ))}
                </div>
                <span className="text-[10px] text-gray-400">Repeat 3x</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </StationCard>
  );
}
