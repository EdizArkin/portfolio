import React from 'react';
import { PUBLICATIONS } from '../constants';
import Section from './Section';

const Academic = () => {
    return (
        <Section id="publications" title="Publications">
            <ul className="mt-14 space-y-14">
                {PUBLICATIONS.map(({ title, meta, venue, doi, href }) => (
                    <li key={doi} className="page-grid gap-y-2 md:items-baseline">
                        <p className="text-small text-muted">{meta.map((line) => <span key={line} className="block">{line}</span>)}</p>
                        <div>
                            <h3 className="max-w-3xl text-pretty text-lead">{title}</h3>
                            <p className="mb-4 mt-2 max-w-2xl text-pretty text-muted">{venue}</p>
                            <a href={href} className="link break-words">doi:{doi}</a>
                        </div>
                    </li>
                ))}
            </ul>
        </Section>
    );
};

export default Academic;
