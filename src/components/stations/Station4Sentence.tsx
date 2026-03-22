import React from 'react';
import { Station4Data, ThemeConfig } from '../../types/station';
import StationCard from './StationCard';

interface Props {
  data: Station4Data;
  theme: ThemeConfig;
}

export default function Station4Sentence({ data, theme }: Props) {
  return (
    <StationCard stationNumber={4} title={data.title} instruction={data.instruction} theme={theme}>
      <div className="space-y-4">
        {data.patterns.map((p, i) => (
          <div key={i} className={`${theme.cardBg} rounded-xl p-4 border ${theme.borderColor}`}>
            <p className="text-xs font-bold mb-2 opacity-50">Puzzle #{i + 1}</p>
            <div className="flex flex-wrap gap-2 mb-3">
              {p.scrambledWords.map((word, j) => (
                <span
                  key={j}
                  className={`px-3 py-1.5 rounded-lg border-2 border-dashed ${theme.borderColor} font-medium text-sm cursor-default`}
                >
                  {word}
                </span>
              ))}
            </div>
            <div className="border-b-2 border-gray-300 pb-1">
              <span className="text-xs text-gray-400">Write the correct sentence:</span>
            </div>
            <div className="h-8 border-b border-gray-200 mt-1" />
          </div>
        ))}
      </div>
    </StationCard>
  );
}
