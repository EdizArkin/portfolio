import React from 'react';
import { EARLIER_WORK, PROJECTS } from '../constants';

const PARTS = [['problem', 'Problem'], ['approach', 'Approach'], ['result', 'Result'], ['limits', 'Limits']];

const DemandTable = ({ windows, days, passengersMillions, caption }) => {
    const max = Math.max(...passengersMillions.flat());

    return (
        <div className="overflow-x-auto mt-6" tabIndex={0} role="region" aria-label="Passenger demand table">
            <table className="w-full text-sm text-center tabular-nums">
                <caption className="caption-bottom text-left text-gray-400 pt-3">{caption}</caption>
                <thead>
                    <tr>
                        <th scope="col" className="text-left font-normal text-gray-400 pr-2">Hour</th>
                        {windows.map((w) => <th key={w} scope="col" className="font-normal text-gray-400 p-2 whitespace-nowrap">{w}</th>)}
                    </tr>
                </thead>
                <tbody>
                    {days.map((day, r) => (
                        <tr key={day}>
                            <th scope="row" className="text-left font-normal text-gray-400 pr-2">{day}</th>
                            {passengersMillions[r].map((v, c) => (
                                <td key={windows[c]} className="p-2" style={{ backgroundColor: `rgb(11 107 87 / ${v / max})` }}>{v.toFixed(1)}</td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

const Projects = () => {
    return (
        <section id="work" className="py-16 relative z-10">
            <div className="container mx-auto px-4 max-w-5xl">
                <h2 className="text-3xl font-bold mb-10">Selected work</h2>
                {PROJECTS.map((project) => (
                    <article key={project.title} className="border-t border-white/20 py-10">
                        <h3 className="text-2xl font-bold">{project.title}</h3>
                        <p className="text-gray-400 mt-1 mb-6">{project.meta}</p>
                        <dl className="grid gap-x-6 gap-y-4 md:grid-cols-[8rem_1fr]">
                            {PARTS.map(([key, label]) => (
                                <React.Fragment key={key}>
                                    <dt className="font-semibold">{label}</dt>
                                    <dd className="text-gray-300 leading-relaxed">
                                        {project[key]}
                                        {key === 'result' && project.resultSource && (
                                            <> <a href={project.resultSource.href} className="text-neon-cyan underline underline-offset-4">{project.resultSource.label}</a>.</>
                                        )}
                                    </dd>
                                </React.Fragment>
                            ))}
                        </dl>
                        {project.demand && <DemandTable {...project.demand} />}
                        {project.image && <img {...project.image} loading="lazy" className="w-full h-auto rounded-lg mt-6" />}
                        <p className="text-sm text-gray-400 mt-6">{project.techStack.join(', ')}</p>
                        <ul className="flex flex-wrap gap-x-6 gap-y-3 mt-3">
                            {project.links.map((link) => (
                                <li key={link.href}>
                                    <a href={link.href} aria-label={`${link.label}: ${project.title}`} className="text-neon-cyan underline underline-offset-4">{link.label}</a>
                                </li>
                            ))}
                        </ul>
                    </article>
                ))}

                <h2 className="text-2xl font-bold mt-10 mb-6">Earlier work</h2>
                <ul className="space-y-6">
                    {EARLIER_WORK.map((item) => (
                        <li key={item.title}>
                            <h3 className="font-semibold">
                                {item.href ? <a href={item.href} className="text-neon-cyan underline underline-offset-4">{item.title}</a> : item.title}
                                <span className="font-normal text-gray-400"> · {item.meta}</span>
                            </h3>
                            <p className="text-gray-300">{item.description}</p>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
};

export default Projects;
