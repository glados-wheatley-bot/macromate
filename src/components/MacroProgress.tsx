"use client";

interface MacroProgressProps {
  label: string;
  current: number;
  target: number;
  unit: string;
  color: string;
}

export function MacroProgress({
  label,
  current,
  target,
  unit,
  color,
}: MacroProgressProps) {
  const percentage = Math.min((current / target) * 100, 100);
  const isOver = current > target;

  return (
    <div className="bg-secondary rounded-lg p-4">
      <div className="flex justify-between items-center mb-2">
        <span className="text-gray-400 text-sm font-medium">{label}</span>
        <span className={`text-sm font-semibold ${isOver ? "text-primary" : "text-foreground"}`}>
          {Math.round(current)} / {target} {unit}
        </span>
      </div>
      <div className="h-3 bg-gray-700 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full progress-animate transition-all duration-300 ${
            isOver ? "bg-primary" : ""
          }`}
          style={{
            width: `${percentage}%`,
            backgroundColor: isOver ? undefined : color,
          }}
        />
      </div>
      <div className="text-right mt-1">
        <span className="text-xs text-gray-500">
          {Math.round(target - current)} {unit} remaining
        </span>
      </div>
    </div>
  );
}
