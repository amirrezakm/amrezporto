export default function MessageBubble({ type, content }) {
  const isUser = type === 'user';

  return (
    <div
      className={`
        inline-block px-4 py-2.5 text-[14px] leading-relaxed whitespace-pre-line
        ${isUser
          ? 'bg-user-bubble text-white rounded-2xl rounded-tr-lg'
          : 'bg-bg-primary text-text-primary rounded-2xl rounded-tl-lg shadow-sm border border-border/10'
        }
      `}
    >
      {content}
    </div>
  );
}
