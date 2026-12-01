"use client";

export default function FilterPills({ filters, value, onChange, label }) {
  return (
    <div className="flex flex-wrap gap-2 mb-8" role="group" aria-label={label}>
      {filters.map((f) => (
        <button
          key={f.id}
          type="button"
          aria-pressed={value === f.id}
          onClick={() => onChange(f.id)}
          className="pill"
        >
          {f.label}
        </button>
      ))}
    </div>
  );
}
