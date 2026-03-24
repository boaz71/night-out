"use client";

interface FilterOption {
  k: string;
  l: string;
}

interface FilterBarProps {
  options: FilterOption[];
  selected: string;
  onSelect: (key: string) => void;
  activeColor?: string;
  colorMap?: Record<string, string>;
}

export default function FilterBar({ options, selected, onSelect, activeColor = "#FFB627", colorMap }: FilterBarProps) {
  return (
    <div className="flex gap-1 overflow-x-auto scrollbar-none">
      {options.map((opt) => {
        const isActive = selected === opt.k;
        const color = colorMap?.[opt.k] ?? activeColor;
        return (
          <button
            key={opt.k}
            onClick={() => onSelect(opt.k)}
            className="shrink-0 px-3 py-1 rounded-full text-[11px] cursor-pointer whitespace-nowrap transition-all duration-150"
            style={{
              border: `1px solid ${isActive ? color : "rgba(255,255,255,0.05)"}`,
              background: isActive ? `${color}15` : "transparent",
              color: isActive ? color : "#8888AA",
              fontWeight: isActive ? 700 : 400,
            }}
          >
            {opt.l}
          </button>
        );
      })}
    </div>
  );
}
