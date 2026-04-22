import React from 'react';

interface InputFieldProps {
  id: string;
  label: string;
  value: number;
  onChange: (value: number) => void;
  unit?: string;
  min?: number;
  max?: number;
  step?: number;
  hint?: string;
}

export const InputField: React.FC<InputFieldProps> = ({
  id,
  label,
  value,
  onChange,
  unit,
  min,
  max,
  step,
  hint,
}) => (
  <div className="space-y-1">
    <label htmlFor={id} className="block text-xs font-semibold uppercase tracking-wide text-slate-600">
      {label}
    </label>
    <div className="relative">
      <input
        id={id}
        type="number"
        value={Number.isFinite(value) ? value : ''}
        min={min}
        max={max}
        step={step}
        onChange={(event) => onChange(Number(event.target.value))}
        className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-secondary focus:outline-none focus:ring-2 focus:ring-blue-100"
      />
      {unit && (
        <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs font-medium text-slate-500">
          {unit}
        </span>
      )}
    </div>
    {hint && <p className="text-xs text-slate-500">{hint}</p>}
  </div>
);
