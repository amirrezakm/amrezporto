export default function TypingIndicator() {
  return (
    <div className="inline-flex items-center gap-1 bg-bg-primary rounded-2xl rounded-tl-lg px-4 py-3 shadow-sm border border-border/10">
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          className="w-2 h-2 bg-text-tertiary rounded-full"
          style={{
            animation: 'bouncing-dots 1.4s infinite ease-in-out both',
            animationDelay: `${i * 0.16}s`,
          }}
        />
      ))}
    </div>
  );
}
