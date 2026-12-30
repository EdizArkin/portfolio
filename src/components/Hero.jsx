import React from 'react';
import { HERO_CONTENT } from '../constants';

const Hero = () => {
    const [cv, ...links] = HERO_CONTENT.links;

    return (
        <section id="about" className="flex min-h-svh flex-col justify-end bg-gradient-to-b from-transparent from-50% to-night/[.94] to-90% pt-[34svh]">
            <div className="page-grid gap-y-7 pb-12 md:pb-24">
                <img src={HERO_CONTENT.image} alt={HERO_CONTENT.name} width="560" height="700" className="h-auto w-28 object-cover md:mt-4 md:h-64 md:w-full" />
                <div>
                    <h1 className="-ml-[0.05em] text-name">{HERO_CONTENT.name}</h1>
                    <p className="mt-5 max-w-2xl text-pretty text-lead md:mt-6">{HERO_CONTENT.summary}</p>
                    <ul className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
                        <li><a href={cv.href} className="block bg-star px-5 py-2.5 font-medium text-night hover:bg-ink">{cv.label}</a></li>
                        {links.map((link) => (
                            <li key={link.label}><a href={link.href} className="link">{link.label}</a></li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
};

export default Hero;
