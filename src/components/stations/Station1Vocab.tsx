import React from 'react';
import { Station1Data, ThemeConfig } from '../../types/station';
import StationCard from './StationCard';

interface Props {
  data: Station1Data;
  theme: ThemeConfig;
}

export default function Station1Vocab({ data, theme }: Props) {
  return (
    <StationCard stationNumber={1} title={data.title} instruction={data.instruction} theme={theme}>
      <div className="grid grid-cols-2 gap-3">
        {data.words.map((word, i) => (
          <div key={i} className={`${theme.cardBg} rounded-xl p-3 border ${theme.borderColor}`}>
            <div className="flex items-start justify-between">
              <div>
                <p className="font-bold text-base">{word.word}</p>
                <p className="text-xs opacity-60">{word.pronunciation}</p>
              </div>
              <div className="w-12 h-12 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center text-xs text-gray-400">
                Draw!
              </div>
            </div>
            <p className="text-sm mt-1">{word.meaning}</p>
            <p className="text-xs mt-1 opacity-70 italic">{word.exampleSentence}</p>
          </div>
        ))}
      </div>
    </StationCard>
  );
}
