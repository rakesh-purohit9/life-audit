'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface RadarChartProps {
  data: { label: string; value: number; max?: number }[];
  size?: number;
  className?: string;
}

export function RadarChart({ data, size = 200, className }: RadarChartProps) {
  const center = size / 2;
  const radius = (size - 40) / 2;
  const angleStep = (2 * Math.PI) / data.length;

  const points = data.map((item, index) => {
    const max = item.max ?? 100;
    const normalizedValue = item.value / max;
    const angle = index * angleStep - Math.PI / 2;
    const x = center + radius * normalizedValue * Math.cos(angle);
    const y = center + radius * normalizedValue * Math.sin(angle);
    return { x, y, ...item };
  });

  const pathD = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ') + ' Z';

  const gridLevels = [0.25, 0.5, 0.75, 1];

  return (
    <div className={cn('relative', className)}>
      <svg width={size} height={size} className="overflow-visible">
        {gridLevels.map((level) => (
          <polygon
            key={level}
            points={data
              .map((_, index) => {
                const angle = index * angleStep - Math.PI / 2;
                const x = center + radius * level * Math.cos(angle);
                const y = center + radius * level * Math.sin(angle);
                return `${x},${y}`;
              })
              .join(' ')}
            fill="none"
            stroke="var(--border)"
            strokeWidth="1"
            opacity={0.3}
          />
        ))}
        {data.map((_, index) => {
          const angle = index * angleStep - Math.PI / 2;
          const x = center + radius * Math.cos(angle);
          const y = center + radius * Math.sin(angle);
          return (
            <line
              key={index}
              x1={center}
              y1={center}
              x2={x}
              y2={y}
              stroke="var(--border)"
              strokeWidth="1"
              opacity={0.3}
            />
          );
        })}
        <motion.path
          d={pathD}
          fill="var(--accent-mint-muted)"
          stroke="var(--accent-mint)"
          strokeWidth="2"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1, ease: 'easeOut' }}
        />
        {points.map((point, index) => (
          <motion.circle
            key={index}
            cx={point.x}
            cy={point.y}
            r="4"
            fill="var(--accent-mint)"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.5 + index * 0.1 }}
          />
        ))}
        {data.map((item, index) => {
          const angle = index * angleStep - Math.PI / 2;
          const labelRadius = radius + 20;
          const x = center + labelRadius * Math.cos(angle);
          const y = center + labelRadius * Math.sin(angle);
          return (
            <text
              key={index}
              x={x}
              y={y}
              textAnchor="middle"
              dominantBaseline="middle"
              className="text-xs fill-text-secondary"
            >
              {item.label}
            </text>
          );
        })}
      </svg>
    </div>
  );
}

interface BarChartProps {
  data: { label: string; value: number; color?: string }[];
  maxValue?: number;
  className?: string;
  horizontal?: boolean;
}

export function BarChart({
  data,
  maxValue,
  className,
  horizontal = false,
}: BarChartProps) {
  const max = maxValue ?? Math.max(...data.map((d) => d.value));

  if (horizontal) {
    return (
      <div className={cn('space-y-3', className)}>
        {data.map((item, index) => (
          <div key={index} className="space-y-1">
            <div className="flex justify-between text-sm">
              <span className="text-text-secondary">{item.label}</span>
              <span className="text-text-primary font-medium">{item.value}</span>
            </div>
            <div className="h-2 bg-surface-hover rounded-full overflow-hidden">
              <motion.div
                className="h-full rounded-full"
                style={{ backgroundColor: item.color || 'var(--accent-mint)' }}
                initial={{ width: 0 }}
                animate={{ width: `${(item.value / max) * 100}%` }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              />
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className={cn('flex items-end gap-2 h-40', className)}>
      {data.map((item, index) => (
        <div key={index} className="flex-1 flex flex-col items-center gap-2">
          <motion.div
            className="w-full rounded-t-lg"
            style={{ backgroundColor: item.color || 'var(--accent-mint)' }}
            initial={{ height: 0 }}
            animate={{ height: `${(item.value / max) * 100}%` }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          />
          <span className="text-xs text-text-muted truncate max-w-full">
            {item.label}
          </span>
        </div>
      ))}
    </div>
  );
}

interface DonutChartProps {
  data: { label: string; value: number; color: string }[];
  size?: number;
  thickness?: number;
  className?: string;
  showLegend?: boolean;
}

export function DonutChart({
  data,
  size = 120,
  thickness = 16,
  className,
  showLegend = true,
}: DonutChartProps) {
  const total = data.reduce((acc, item) => acc + item.value, 0);
  const radius = (size - thickness) / 2;
  const circumference = 2 * Math.PI * radius;

  let cumulativePercentage = 0;

  return (
    <div className={cn('flex items-center gap-6', className)}>
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="-rotate-90">
          {data.map((item, index) => {
            const percentage = item.value / total;
            const strokeDasharray = circumference;
            const strokeDashoffset = circumference * (1 - percentage);
            const rotation = cumulativePercentage * 360;
            cumulativePercentage += percentage;

            return (
              <motion.circle
                key={index}
                cx={size / 2}
                cy={size / 2}
                r={radius}
                fill="none"
                stroke={item.color}
                strokeWidth={thickness}
                strokeDasharray={strokeDasharray}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
                style={{
                  transform: `rotate(${rotation}deg)`,
                  transformOrigin: 'center',
                }}
                initial={{ strokeDashoffset: circumference }}
                animate={{ strokeDashoffset }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
              />
            );
          })}
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-lg font-semibold text-text-primary">{total}</span>
        </div>
      </div>
      {showLegend && (
        <div className="space-y-2">
          {data.map((item, index) => (
            <div key={index} className="flex items-center gap-2">
              <div
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: item.color }}
              />
              <span className="text-sm text-text-secondary">{item.label}</span>
              <span className="text-sm font-medium text-text-primary">{item.value}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
