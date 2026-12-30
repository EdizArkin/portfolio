import React from 'react';

// Shading is linear in the value and capped so that the light text keeps AA contrast.
const DemandMatrix = ({ windows, days, passengersMillions, caption, source }) => {
    const max = Math.max(...passengersMillions.flat());

    return (
        <figure>
            <table className="w-full table-fixed border-separate border-spacing-0.5 text-center text-[0.75rem] tracking-tight sm:tracking-normal sm:text-small">
                <caption className="sr-only">Passengers in millions by weekday and hour of day</caption>
                <thead>
                    <tr className="text-muted">
                        <th scope="col" className="w-9 sm:w-14"><span className="sr-only">Day</span></th>
                        {windows.map((hours) => <th key={hours} scope="col" className="whitespace-nowrap p-0 pb-2 font-[370]">{hours}</th>)}
                    </tr>
                </thead>
                <tbody>
                    {days.map((day, row) => (
                        <tr key={day}>
                            <th scope="row" className="text-left font-[370] text-muted">{day}</th>
                            {passengersMillions[row].map((value, column) => (
                                <td key={windows[column]} className="h-9 sm:h-12" style={{ backgroundColor: `rgb(242 200 121 / ${(0.46 * value) / max})` }}>{value.toFixed(1)}</td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
            <figcaption className="mt-6 max-w-2xl text-small text-muted">
                {caption} <a href={source.href} className="link text-ink">{source.label}</a>.
            </figcaption>
        </figure>
    );
};

export default DemandMatrix;
