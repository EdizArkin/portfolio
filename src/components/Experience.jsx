import React from 'react';
import { EXPERIENCE } from '../constants';
import Section from './Section';

const Experience = () => {
    return (
        <Section id="experience" title="Experience">
            <ol className="mt-14 space-y-14">
                {EXPERIENCE.map(({ role, organization, period, description, links }) => (
                    <li key={period} className="page-grid gap-y-2 md:items-baseline">
                        <p className="text-small text-muted">{period}</p>
                        <div>
                            <h3 className="text-lead">{role}</h3>
                            <p className="text-muted">{organization}</p>
                            <p className="mt-2 max-w-2xl text-pretty">{description}</p>
                            {links && (
                                <ul className="mt-4 flex flex-wrap gap-x-8 gap-y-3">
                                    {links.map((link) => (
                                        <li key={link.href}><a href={link.href} className="link">{link.label}</a></li>
                                    ))}
                                </ul>
                            )}
                        </div>
                    </li>
                ))}
            </ol>
        </Section>
    );
};

export default Experience;
