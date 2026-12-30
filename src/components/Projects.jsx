import React from 'react';
import { OTHER_PROJECTS, PROJECTS } from '../constants';
import CheckpointSlider from './CheckpointSlider';
import DemandMatrix from './DemandMatrix';
import IntervalChart from './IntervalChart';

const Meta = ({ lines }) => (
    <p className="text-small text-muted">{lines.map((line) => <span key={line} className="block">{line}</span>)}</p>
);

const ProjectLinks = ({ title, links, details }) => (
    <>
        <ul className="float-left mr-8 flex gap-x-8">
            {links.map((link) => (
                <li key={link.href}><a href={link.href} aria-label={`${link.label}: ${title}`} className="link">{link.label}</a></li>
            ))}
        </ul>
        {details && (
            <details className="details">
                <summary aria-label={`Details: ${title}`}>Details</summary>
                <div className="clear-both max-w-2xl space-y-4 pt-6 text-muted">
                    {details.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                </div>
            </details>
        )}
    </>
);

const Projects = () => {
    return (
        <section id="work" className="space-y-32 pb-24 pt-16 md:space-y-48 md:pb-36 md:pt-20">
            <h2 className="sr-only">Selected work</h2>
            {PROJECTS.map(({ title, meta, summary, intervals, demand, training, links, details }) => (
                <article key={title} className="page-grid gap-y-5 md:items-baseline">
                    <Meta lines={meta} />
                    <div className="min-w-0">
                        <h3 className="text-balance text-title">{title}</h3>
                        <p className="mt-5 max-w-2xl text-pretty text-lead">{summary}</p>
                        <div className="mb-10 mt-14">
                            {intervals && <IntervalChart {...intervals} />}
                            {demand && <DemandMatrix {...demand} />}
                            {training && <CheckpointSlider {...training} />}
                        </div>
                        <ProjectLinks title={title} links={links} details={details} />
                    </div>
                </article>
            ))}

            <div>
                <div className="page-grid">
                    <h2 className="text-title md:col-start-2">More projects</h2>
                </div>
                <ul className="mt-12 space-y-10">
                    {OTHER_PROJECTS.map(({ title, meta, summary, links, details }) => (
                        <li key={title} className="page-grid gap-y-2 md:items-baseline">
                            <Meta lines={meta} />
                            <div className="flow-root">
                                <h3 className="text-lead">{title}</h3>
                                <p className="mb-3 mt-1 max-w-2xl text-pretty">{summary}</p>
                                {links && <ProjectLinks title={title} links={links} details={details} />}
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
};

export default Projects;
