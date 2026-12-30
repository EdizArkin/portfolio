import React from 'react';
import { PUBLICATIONS } from '../constants';

const Academic = () => {
    return (
        <section id="publications" className="py-16 relative z-10">
            <div className="container mx-auto px-4 max-w-5xl">
                <h2 className="text-3xl font-bold mb-10">Publications</h2>
                <ul className="space-y-8">
                    {PUBLICATIONS.map((pub) => (
                        <li key={pub.doi}>
                            <h3 className="text-lg font-semibold">{pub.title}</h3>
                            <p className="text-gray-300">{pub.venue}</p>
                            {pub.note && <p className="text-gray-300">{pub.note}</p>}
                            <a href={pub.href} className="text-neon-cyan underline underline-offset-4 break-words">doi:{pub.doi}</a>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
};

export default Academic;
