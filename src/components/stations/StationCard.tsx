import React from 'react';
import { ThemeConfig } from '../../types/station';

interface StationCardProps {
  stationNumber: number;
  title: string;
  instruction: string;
  theme: ThemeConfig;
  children: React.ReactNode;
}

export default function StationCard({ stationNumber, title, instruction, theme, children }: StationCardProps) {
  const colorClass = theme.stationColors[stationNumber - 1] || theme.stationColors[0];
  const emoji = theme.decorEmoji[stationNumber - 1] || theme.decorEmoji[0];

  return (
    <div className={`rounded-2xl border-2 ${colorClass} p-5 print:break-inside-avoid`}>
      <div className="flex items-center gap-2 mb-3">
        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-sm ${theme.headerBg}`}>
          {stationNumber}
        </div>
        <h3 className={`text-lg font-bold ${theme.accentColor} ${theme.fontClass}`}>
          {emoji} {title}
        </h3>
      </div>
      <p className={`text-sm ${theme.textColor} mb-4 italic opacity-80`}>
        {instruction}
      </p>
      <div className={theme.textColor}>
        {children}
      </div>
    </div>
  );
}
