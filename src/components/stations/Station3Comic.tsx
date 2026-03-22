import React from 'react';
import { Station3Data, ThemeConfig } from '../../types/station';
import StationCard from './StationCard';

interface Props {
  data: Station3Data;
  theme: ThemeConfig;
}

export default function Station3Comic({ data, theme }: Props) {
  return (
    <StationCard stationNumber={3} title={data.title} instruction={data.instruction} theme={theme}>
      <div className="space-y-3">
        {data.panels.map((panel, i) => {
          const isLeft = i % 2 === 0;
          return (
            <div key={i} className={`flex ${isLeft ? '' : 'flex-row-reverse'} items-start gap-3`}>
              {/* Character avatar */}
              <div className={`shrink-0 w-10 h-10 rounded-full ${theme.headerBg} text-white flex items-center justify-center font-bold text-sm shadow`}>
                {panel.speaker.charAt(0).toUpperCase()}
              </div>
              {/* Speech bubble */}
              <div className={`relative ${theme.cardBg} rounded-2xl px-4 py-3 border-2 ${theme.borderColor} max-w-[75%] shadow-sm`}>
                <p className="text-xs font-bold mb-1 opacity-60">{panel.speaker}</p>
                {panel.isBlank ? (
                  <div className="border-b-2 border-dashed border-gray-400 h-6 flex items-end">
                    <span className="text-xs text-gray-400">Write here...</span>
                  </div>
                ) : (
                  <p className="text-sm font-medium">{panel.text}</p>
                )}
                {/* Speech bubble tail */}
                <div className={`absolute top-4 ${isLeft ? '-left-2' : '-right-2'} w-3 h-3 ${theme.cardBg} border-2 ${theme.borderColor} rotate-45 ${isLeft ? 'border-r-0 border-t-0' : 'border-l-0 border-b-0'}`} />
              </div>
            </div>
          );
        })}
      </div>
    </StationCard>
  );
}
