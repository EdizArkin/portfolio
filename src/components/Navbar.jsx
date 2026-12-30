import React from 'react';
import { NAV_LINKS } from '../constants';

const Navbar = () => {
    return (
        <nav aria-label="Main" className="absolute inset-x-0 top-0">
            <ul className="mx-auto flex max-w-6xl justify-between gap-x-4 sm:gap-x-8 px-6 py-6 text-small sm:justify-end md:px-10">
                {NAV_LINKS.map((link) => (
                    <li key={link.href}><a href={link.href} className="decoration-star underline-offset-[6px] hover:underline">{link.label}</a></li>
                ))}
            </ul>
        </nav>
    );
};

export default Navbar;
