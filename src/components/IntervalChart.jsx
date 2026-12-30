import React from 'react';

const MIN = 40;
const MAX = 100;
const TICKS = [40, 50, 60, 70, 80, 90, 100];
const at = (value) => `${((value - MIN) / (MAX - MIN)) * 100}%`;

// Accuracies with their intervals on one shared axis, next to chance level.
const IntervalChart = ({ rows, caption, source }) => {
    return (
        <figure>
            {rows.map(({ label, detail, value, margin, chance }) => (
                <div key={label} className="mb-6">
                    <p className="flex flex-wrap items-baseline justify-between gap-x-6">
                        <span className="font-medium">{label}<span className="ml-3 font-[370] text-muted">{detail}</span></span>
                        <span className="text-lead font-medium">{value.toFixed(2)}% <span className="ml-1 font-[370] text-muted">± {margin.toFixed(2)}</span></span>
                    </p>
                    <div aria-hidden="true" className="relative mt-3 h-8">
                        <span className="absolute inset-x-0 top-1/2 h-px bg-rule" />
                        <span className="absolute inset-y-0 border-l border-dashed border-muted" style={{ left: at(chance) }} />
                        <span className="absolute top-1/2 h-1.5 -translate-y-1/2 bg-star/40" style={{ left: at(value - margin), width: `${(2 * margin / (MAX - MIN)) * 100}%` }} />
                        <span className="absolute top-1/2 h-5 w-1 -translate-x-1/2 -translate-y-1/2 bg-star" style={{ left: at(value) }} />
                    </div>
                    <p className="relative h-6 text-small text-muted">
                        <span className="absolute -translate-x-1/2 whitespace-nowrap" style={{ left: at(chance) }}>Chance</span>
                    </p>
                </div>
            ))}
            <div aria-hidden="true" className="relative border-t border-rule pt-2 h-8 text-small text-muted">
                {TICKS.map((tick) => (
                    <span key={tick} className="absolute -translate-x-1/2 first:translate-x-0 last:-translate-x-full" style={{ left: at(tick) }}>{tick}</span>
                ))}
            </div>
            <figcaption className="mt-6 max-w-2xl text-small text-muted">
                {caption} <a href={source.href} className="link text-ink">{source.label}</a>.
            </figcaption>
        </figure>
    );
};

export default IntervalChart;
