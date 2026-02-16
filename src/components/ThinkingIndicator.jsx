import { useState, useEffect } from 'react';

const THINKING_PHRASES = [
  'بذار ببینم...',
  'دارم فکر می‌کنم...',
  'مغزم داره کار می‌کنه...',
  'جادو در جریانه...',
  'دارم بهترینو پیدا می‌کنم...',
  'یه لحظه، داره جواب آماده میشه...',
  'دارم بررسی می‌کنم...',
  'ایده‌ها دارن میان...',
];

function getRandomPhrase(exclude) {
  const filtered = THINKING_PHRASES.filter((p) => p !== exclude);
  return filtered[Math.floor(Math.random() * filtered.length)];
}

export default function ThinkingIndicator() {
  const [phrase, setPhrase] = useState(() => getRandomPhrase(''));

  useEffect(() => {
    const interval = setInterval(() => {
      setPhrase((prev) => getRandomPhrase(prev));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="thinking-container">
      {/* Animated gradient border */}
      <div className="thinking-border-glow" />

      <div className="thinking-inner">
        {/* Orbiting particles */}
        <div className="thinking-orbit">
          <div className="thinking-particle thinking-particle-1" />
          <div className="thinking-particle thinking-particle-2" />
          <div className="thinking-particle thinking-particle-3" />
        </div>

        {/* AI Brain icon */}
        <div className="thinking-brain-wrap">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path
              d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z"
              fill="url(#brainBg)"
              opacity="0.15"
            />
            <path
              d="M9.5 6.5C9.5 5.67 10.17 5 11 5h2c.83 0 1.5.67 1.5 1.5S13.83 8 13 8h-2c-.83 0-1.5-.67-1.5-1.5z"
              fill="url(#brainGrad)"
            />
            <path
              d="M7 10c0-1.1.9-2 2-2h6c1.1 0 2 .9 2 2v1c0 1.1-.9 2-2 2H9c-1.1 0-2-.9-2-2v-1z"
              fill="url(#brainGrad)"
            />
            <path
              d="M8.5 15c0-.83.67-1.5 1.5-1.5h4c.83 0 1.5.67 1.5 1.5s-.67 1.5-1.5 1.5h-4c-.83 0-1.5-.67-1.5-1.5z"
              fill="url(#brainGrad)"
            />
            <path
              d="M10 18c0-.55.45-1 1-1h2c.55 0 1 .45 1 1s-.45 1-1 1h-2c-.55 0-1-.45-1-1z"
              fill="url(#brainGrad)"
              opacity="0.7"
            />
            <defs>
              <linearGradient id="brainGrad" x1="7" y1="5" x2="17" y2="19" gradientUnits="userSpaceOnUse">
                <stop stopColor="#007AFF" />
                <stop offset="0.5" stopColor="#5856D6" />
                <stop offset="1" stopColor="#AF52DE" />
              </linearGradient>
              <radialGradient id="brainBg" cx="12" cy="12" r="10" gradientUnits="userSpaceOnUse">
                <stop stopColor="#007AFF" />
                <stop offset="1" stopColor="#AF52DE" />
              </radialGradient>
            </defs>
          </svg>
        </div>

        {/* Phrase with crossfade */}
        <span key={phrase} className="thinking-phrase">
          {phrase}
        </span>

        {/* Wave bars */}
        <div className="thinking-wave">
          {[0, 1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="thinking-wave-bar"
              style={{ animationDelay: `${i * 0.12}s` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
