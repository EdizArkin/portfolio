import React from 'react';
import { TECH_STACK } from '../constants';
import Section from './Section';

const TechStack = () => {
    return (
        <Section id="skills" title="Skills">
            <dl className="mt-14 space-y-6">
                {TECH_STACK.map(({ category, skills }) => (
                    <div key={category} className="page-grid gap-y-1 md:items-baseline">
                        <dt className="text-small text-muted">{category}</dt>
                        <dd className="max-w-2xl text-pretty">{skills.join(', ')}</dd>
                    </div>
                ))}
            </dl>
        </Section>
    );
};

export default TechStack;
