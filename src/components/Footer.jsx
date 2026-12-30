import React from 'react';
import { EMAIL, SOCIAL_LINKS } from '../constants';
import Section from './Section';

const Footer = () => {
    return (
        <footer>
            <Section id="contact" title="Contact">
                <div className="page-grid mt-10">
                    <div className="md:col-start-2">
                        <a href={`mailto:${EMAIL}`} className="link text-lead">{EMAIL}</a>
                        <ul className="mt-6 flex flex-wrap gap-x-8 gap-y-3">
                            {SOCIAL_LINKS.map((link) => (
                                <li key={link.href}><a href={link.href} className="link">{link.label}</a></li>
                            ))}
                        </ul>
                    </div>
                </div>
            </Section>
            <div className="page-grid pb-12 text-small text-muted">
                <p className="max-w-2xl md:col-start-2">
                    © 2026 Ediz Arkın Kobak. The stars are real: the sky over Samsun on 30 December 2026 at 20:30, drawn from the{' '}
                    <a href="https://github.com/astronexus/HYG-Database" className="link">HYG Database</a>{' '}
                    (<a href="https://creativecommons.org/licenses/by-sa/4.0/" className="link">CC BY-SA 4.0</a>).
                </p>
            </div>
        </footer>
    );
};

export default Footer;
