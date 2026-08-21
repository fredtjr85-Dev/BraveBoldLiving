import React from 'react';
import { LiveButterfly } from './LiveButterfly';

export const AmbientFloatingButterflies: React.FC<{ count?: number }> = ({ count = 3 }) => {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-0 select-none">
      {/* Butterfly 1: Top right floating */}
      <div
        className="absolute top-12 right-[8%] animate-ambient-drift-1 opacity-70 hover:opacity-100 transition-opacity"
        style={{ animationDuration: '14s' }}
      >
        <LiveButterfly size="sm" variant="gold" flying={true} />
      </div>

      {/* Butterfly 2: Mid left fluttering */}
      {count >= 2 && (
        <div
          className="absolute top-[45%] left-[4%] animate-ambient-drift-2 opacity-60 hover:opacity-100 transition-opacity"
          style={{ animationDuration: '18s' }}
        >
          <LiveButterfly size="xs" variant="teal" flying={true} />
        </div>
      )}

      {/* Butterfly 3: Bottom right gentle drift */}
      {count >= 3 && (
        <div
          className="absolute bottom-16 right-[18%] animate-ambient-drift-3 opacity-50 hover:opacity-100 transition-opacity"
          style={{ animationDuration: '22s' }}
        >
          <LiveButterfly size="sm" variant="iridescent" flying={true} />
        </div>
      )}
    </div>
  );
};
