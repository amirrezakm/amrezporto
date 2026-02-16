export default function AppShell({ children }) {
  return (
    <div className="relative w-full h-full max-w-[430px] max-h-[932px] bg-bg-primary flex flex-col overflow-hidden shadow-2xl"
      style={{
        borderRadius: 'clamp(0px, 2vw, 44px)',
      }}
    >
      {/* Status Bar */}
      <div className="flex items-center justify-between px-6 pt-3 pb-1 bg-bg-primary z-50 shrink-0">
        <span className="text-sm font-semibold text-text-primary" style={{ fontVariantNumeric: 'tabular-nums' }}>
          ۹:۴۱
        </span>
        <div className="flex items-center gap-1.5">
          <svg width="18" height="12" viewBox="0 0 18 12" fill="none">
            <rect x="0" y="6" width="3" height="6" rx="1" fill="#1D1D1F"/>
            <rect x="5" y="4" width="3" height="8" rx="1" fill="#1D1D1F"/>
            <rect x="10" y="2" width="3" height="10" rx="1" fill="#1D1D1F"/>
            <rect x="15" y="0" width="3" height="12" rx="1" fill="#1D1D1F"/>
          </svg>
          <svg width="16" height="12" viewBox="0 0 16 12" fill="none">
            <path d="M8 2.5C10.5 2.5 12.7 3.5 14.2 5.2L15.6 3.8C13.8 1.7 11.1 0.5 8 0.5C4.9 0.5 2.2 1.7 0.4 3.8L1.8 5.2C3.3 3.5 5.5 2.5 8 2.5Z" fill="#1D1D1F"/>
            <path d="M8 6.5C9.7 6.5 11.2 7.2 12.2 8.2L13.6 6.8C12.3 5.5 10.2 4.5 8 4.5C5.8 4.5 3.7 5.5 2.4 6.8L3.8 8.2C4.8 7.2 6.3 6.5 8 6.5Z" fill="#1D1D1F"/>
            <circle cx="8" cy="11" r="1.5" fill="#1D1D1F"/>
          </svg>
          <div className="flex items-center">
            <div className="w-6 h-3 rounded-[2px] border border-text-primary relative">
              <div className="absolute inset-[1px] right-[1px] bg-text-primary rounded-[1px]" style={{ width: '75%' }}/>
            </div>
            <div className="w-[2px] h-1.5 bg-text-primary rounded-r-sm ml-[1px]"/>
          </div>
        </div>
      </div>

      {children}
    </div>
  );
}
