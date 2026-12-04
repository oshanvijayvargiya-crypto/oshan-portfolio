import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function Waveform({ isPlaying }) {
  const barCount = 32;
  const [bars, setBars] = useState(() =>
    Array.from({ length: barCount }, (_, i) => 0.25 + ((i * 7) % 10) * 0.06)
  );

  useEffect(() => {
    if (!isPlaying) return undefined;

    const interval = window.setInterval(() => {
      setBars((prev) =>
        prev.map((h) => {
          const change = (Math.random() - 0.5) * 0.55;
          return Math.max(0.15, Math.min(1, h + change));
        })
      );
    }, 110);

    return () => window.clearInterval(interval);
  }, [isPlaying]);

  return (
    <div className="deck-waveform" aria-hidden="true">
      {bars.map((height, i) => (
        <motion.div
          key={i}
          className="deck-waveform-bar"
          animate={{
            height: `${height * 100}%`,
            opacity: isPlaying ? 0.85 + height * 0.15 : 0.35,
          }}
          transition={{ duration: 0.1 }}
          style={{
            backgroundColor: i < barCount * 0.38 ? '#ff6b1a' : '#57534e',
          }}
        />
      ))}
    </div>
  );
}
