import React from 'react';
import { TECH_STACK } from '../constants';

const TechStack = () => {
    return (
        <section id="skills" className="py-16 relative z-10">
            <div className="container mx-auto px-4 max-w-5xl">
                <h2 className="text-3xl font-bold mb-10">Skills</h2>
                <dl className="grid gap-x-6 gap-y-4 md:grid-cols-[16rem_1fr]">
                    {TECH_STACK.map((group) => (
                        <React.Fragment key={group.category}>
                            <dt className="font-semibold">{group.category}</dt>
                            <dd className="text-gray-300">{group.skills.join(', ')}</dd>
                        </React.Fragment>
                    ))}
                </dl>
            </div>
        </section>
    );
};

export default TechStack;
