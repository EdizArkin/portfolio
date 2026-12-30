import React from 'react';
import { GPT2_RUN, HERO_CONTENT } from '../constants';

const Hero = () => {
    const last = GPT2_RUN.samples.at(-1);

    return (
        <section id="about" className="pt-32 pb-16 relative z-10">
            <div className="container mx-auto px-4 max-w-5xl">
                <div className="flex flex-col md:flex-row md:items-center gap-10">
                    <div className="flex-1">
                        <h1 className="text-4xl md:text-6xl font-bold mb-4">{HERO_CONTENT.name}</h1>
                        <p className="text-xl md:text-2xl text-neon-cyan mb-6">{HERO_CONTENT.role}</p>
                        {HERO_CONTENT.bio.map((paragraph) => (
                            <p key={paragraph} className="text-gray-300 text-lg mb-4 leading-relaxed">{paragraph}</p>
                        ))}
                        <ul className="flex flex-wrap gap-x-6 gap-y-3 mt-6">
                            {HERO_CONTENT.links.map((link) => (
                                <li key={link.label}><a href={link.href} className="text-neon-cyan underline underline-offset-4">{link.label}</a></li>
                            ))}
                        </ul>
                    </div>
                    <img src={HERO_CONTENT.image} alt={HERO_CONTENT.name} width="1562" height="1777" className="w-40 md:w-64 h-auto rounded-lg shrink-0" />
                </div>

                <figure className="mt-14 border-t border-white/20 pt-6">
                    <h2 className="text-2xl font-bold mb-2">{GPT2_RUN.title}</h2>
                    <p className="text-gray-300 mb-4">{GPT2_RUN.setup}</p>
                    <blockquote className="font-mono text-gray-100 mb-2">{last.text}</blockquote>
                    <p className="text-sm text-gray-400 mb-4">Model output at step {last.step.toLocaleString('en-US')}, prompt: “{GPT2_RUN.prompt}”</p>
                    <figcaption className="text-gray-300 max-w-3xl">
                        {GPT2_RUN.result} <a href={GPT2_RUN.link.href} className="text-neon-cyan underline underline-offset-4">{GPT2_RUN.link.label}</a>
                    </figcaption>
                </figure>
            </div>
        </section>
    );
};

export default Hero;
