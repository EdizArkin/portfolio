import React, { useState } from 'react';

const LOW = 4.5;
const HIGH = 11.5;
const y = (loss) => ((HIGH - loss) / (HIGH - LOW)) * 100;

// Real validation losses and outputs of one training run. Without JavaScript the last checkpoint is shown.
const CheckpointSlider = ({ prompt, samples, valLoss, caption, source }) => {
    const [index, setIndex] = useState(samples.length - 1);
    const { step, valLoss: loss, text } = samples[index];
    const lastStep = valLoss.at(-1)[0];
    const x = (value) => (value / lastStep) * 100;
    const stepLabel = step.toLocaleString('en-US');

    return (
        <figure>
            <p aria-live="polite" className="min-h-[7.5rem] max-w-2xl text-lead sm:min-h-[4.5rem]">
                <span className="text-muted">{prompt}</span>{text.slice(prompt.length)}
            </p>
            <p className="mt-6 flex justify-between gap-x-6">
                <span className="font-medium">Step {stepLabel}</span>
                <span><span className="text-muted">Validation loss</span><span className="ml-3 font-medium">{loss.toFixed(2)}</span></span>
            </p>
            <div aria-hidden="true" className="relative mt-4 h-40 border-b border-rule sm:h-52">
                <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="h-full w-full overflow-visible">
                    <polyline points={valLoss.map(([s, l]) => `${x(s)},${y(l)}`).join(' ')} fill="none" stroke="#A4AFC4" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
                </svg>
                <span className="absolute w-px bg-star/50" style={{ left: `${x(step)}%`, top: `${y(loss)}%`, bottom: 0 }} />
                <span className="absolute h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-star" style={{ left: `${x(step)}%`, top: `${y(loss)}%` }} />
            </div>
            <input
                type="range"
                min="0"
                max={samples.length - 1}
                value={index}
                onChange={(event) => setIndex(Number(event.target.value))}
                id="checkpoint"
                aria-valuetext={`Step ${stepLabel}, validation loss ${loss.toFixed(2)}`}
                className="checkpoint-range needs-js"
            />
            <label htmlFor="checkpoint" className="needs-js block text-small">Drag to see what the model wrote at earlier checkpoints.</label>
            <figcaption className="mt-4 max-w-2xl text-small text-muted">
                {caption} <a href={source.href} className="link text-ink">{source.label}</a>.
            </figcaption>
        </figure>
    );
};

export default CheckpointSlider;
