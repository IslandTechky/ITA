import React from 'react';

export default function SectionLabel({ text }) {
  return (
    <div className="flex items-center gap-3 mb-4">
      <div className="w-2 h-2 rounded-full bg-blue-500 line-glow" />
      <span className="text-xs font-mono uppercase tracking-[0.2em] text-blue-400">
        {text}
      </span>
      <div className="h-px flex-1 bg-gradient-to-r from-blue-500/30 to-transparent max-w-[100px]" />
    </div>
  );
}