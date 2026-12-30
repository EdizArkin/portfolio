import React from 'react';
import { EXPERIENCE } from '../constants';

const Experience = () => {
    return (
        <section id="experience" className="py-16 relative z-10">
            <div className="container mx-auto px-4 max-w-5xl">
                <h2 className="text-3xl font-bold mb-10">Experience</h2>
                <ol className="space-y-8">
                    {EXPERIENCE.map((job) => (
                        <li key={job.period} className="grid gap-x-6 gap-y-1 md:grid-cols-[12rem_1fr]">
                            <p className="text-gray-400">{job.period}</p>
                            <div>
                                <h3 className="text-lg font-semibold">{job.role}</h3>
                                <p className="text-gray-400 mb-2">{job.organization}</p>
                                <p className="text-gray-300 leading-relaxed">{job.description}</p>
                                {job.links && (
                                    <ul className="flex flex-wrap gap-x-6 gap-y-3 mt-2">
                                        {job.links.map((link) => (
                                            <li key={link.href}><a href={link.href} className="text-neon-cyan underline underline-offset-4">{link.label}</a></li>
                                        ))}
                                    </ul>
                                )}
                            </div>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    );
};

export default Experience;
