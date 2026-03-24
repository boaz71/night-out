"use client";

interface LoadingStateProps {
  icon: string;
  title: string;
  subtitle: string;
  color?: string;
}

export function LoadingSpinner({ icon, title, subtitle, color = "#FFB627" }: LoadingStateProps) {
  return (
    <div className="text-center py-10 animate-pop-in">
      <div className="text-[38px] mb-3">{icon}</div>
      <div className="font-bold text-base mb-1.5" style={{ color }}>{title}</div>
      <div className="text-nightdim text-sm">{subtitle}</div>
    </div>
  );
}

interface ErrorStateProps {
  onRetry: () => void;
  message?: string;
  color?: string;
}

export function ErrorState({ onRetry, message, color = "#A855F7" }: ErrorStateProps) {
  return (
    <div className="text-center p-6 bg-nightbg2 rounded-[14px] border border-nightborder2">
      <div className="text-[28px] mb-2">😕</div>
      <div className="text-nightlight font-bold">שגיאה</div>
      {message && <div className="text-[11px] text-nightdim mt-1 opacity-70">{message}</div>}
      <button
        onClick={onRetry}
        className="mt-3 px-5 py-2 border-none rounded-lg text-white font-bold cursor-pointer"
        style={{ background: color }}
      >
        נסה שוב
      </button>
    </div>
  );
}

interface InfoBannerProps {
  text: string;
  color?: string;
}

export function InfoBanner({ text, color = "rgba(201,149,42,0.7)" }: InfoBannerProps) {
  return (
    <div
      className="rounded-[10px] px-3 py-2 mb-3 text-xs leading-relaxed"
      style={{
        background: `${color}10`,
        border: `1px solid ${color}30`,
        color,
      }}
    >
      ℹ️ {text}
    </div>
  );
}
