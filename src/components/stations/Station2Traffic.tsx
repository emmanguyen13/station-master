import React from 'react';
import { Station2Data, ThemeConfig, VocabItem } from '../../types/station';
import StationCard from './StationCard';

interface Props {
  data: Station2Data;
  theme: ThemeConfig;
}

function TrafficSection({ color, label, words, emoji }: { color: string; label: string; words: VocabItem[]; emoji: string }) {
  if (words.length === 0) return null;
  return (
    <div className={`rounded-xl p-3 ${color}`}>
      <p className="font-bold text-sm mb-2">{emoji} {label}</p>
      <div className="flex flex-wrap gap-2">
        {words.map((w, i) => (
          <span key={i} className="bg-white/80 px-3 py-1.5 rounded-full text-sm font-medium shadow-sm">
            {w.word}
            <span className="text-xs opacity-60 ml-1">({w.meaning})</span>
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Station2Traffic({ data, theme }: Props) {
  return (
    <StationCard stationNumber={2} title={data.title} instruction={data.instruction} theme={theme}>
      <div className="space-y-3">
        <TrafficSection
          color="bg-red-100 border border-red-200"
          label="Red Light - Challenging!"
          words={data.redWords}
          emoji="🔴"
        />
        <TrafficSection
          color="bg-yellow-100 border border-yellow-200"
          label="Yellow Light - Learning"
          words={data.yellowWords}
          emoji="🟡"
        />
        <TrafficSection
          color="bg-green-100 border border-green-200"
          label="Green Light - I Know It!"
          words={data.greenWords}
          emoji="🟢"
        />
      </div>
    </StationCard>
  );
}
