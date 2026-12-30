import React from 'react';
import { HERO_CONTENT } from '../constants';

const Hero = () => {
    return (
        <section id="about" className="min-h-screen flex items-center justify-center pt-20 relative z-10">
            <div className="container mx-auto px-4 flex flex-col md:flex-row items-center gap-12">
                <div
                    className="flex-1 text-center md:text-left"
                >
                    <h1 className="text-5xl md:text-7xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-white via-purple-200 to-gray-400">
                        {HERO_CONTENT.name}
                    </h1>
                    <h2 className="text-2xl md:text-3xl text-cosmic-purple mb-6 font-light tracking-wide">
                        {HERO_CONTENT.role}
                    </h2>
                    <p className="text-gray-300 text-lg mb-8 max-w-lg mx-auto md:mx-0 leading-relaxed">
                        {HERO_CONTENT.bio}
                    </p>
                </div>

                <div
                    className="flex-1 flex justify-center"
                >
                    <div className="relative w-64 h-64 md:w-96 md:h-96 rounded-full overflow-hidden border-4 border-cosmic-purple/30 shadow-[0_0_50px_rgba(157,78,221,0.3)]">
                        <div className="absolute inset-0 bg-gradient-to-tr from-cosmic-purple/20 to-transparent z-10"></div>
                        <img
                            src={HERO_CONTENT.image}
                            alt={HERO_CONTENT.name}
                            className="w-full h-full object-cover"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
