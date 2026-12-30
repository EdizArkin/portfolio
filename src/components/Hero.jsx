import React from 'react';
import { HERO_CONTENT } from '../constants';
import IconLink from './IconLink';

const Hero = ({ paused, onTogglePause }) => {
    const [cv, ...links] = HERO_CONTENT.links;

    return (
        <section id="about" className="relative min-h-[88svh] overflow-x-clip pt-28 md:pt-40">
            <div className="page-grid gap-y-7 pb-24">
                <img src={HERO_CONTENT.image} alt={HERO_CONTENT.name} width="560" height="700" className="h-auto w-28 object-cover md:mt-4 md:h-64 md:w-full" />
                <div className="calm">
                    <h1 className="-ml-[0.05em] text-name">{HERO_CONTENT.name}</h1>
                    <p className="mt-5 max-w-2xl text-pretty text-lead md:mt-6">{HERO_CONTENT.summary}</p>
                    <ul className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-4">
                        <li><a href={cv.href} className="block bg-star px-5 py-2.5 font-medium text-night hover:bg-ink">{cv.label}</a></li>
                        {links.map((link) => (
                            <li key={link.label}><IconLink {...link} /></li>
                        ))}
                    </ul>
                </div>
            </div>
            <div className="needs-js absolute inset-x-0 bottom-4 mx-auto flex max-w-6xl justify-end px-6 motion-reduce:hidden md:px-10">
                <button type="button" onClick={onTogglePause} className="py-2 text-small hover:text-star">{paused ? 'Resume the sky' : 'Pause the sky'}</button>
            </div>
        </section>
    );
};

export default Hero;
