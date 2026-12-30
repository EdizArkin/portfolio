import React from 'react';
import { EMAIL, SOCIAL_LINKS } from '../constants';
import IconLink from './IconLink';
import Section from './Section';

const Footer = () => {
    return (
        <footer>
            <Section id="contact" title="Contact">
                <div className="page-grid mt-10">
                    <div className="md:col-start-2">
                        <a href={`mailto:${EMAIL}`} className="link text-lead">{EMAIL}</a>
                        <ul className="-ml-3 mt-5 flex flex-wrap gap-x-2">
                            {SOCIAL_LINKS.map((link) => (
                                <li key={link.href}><IconLink {...link} /></li>
                            ))}
                        </ul>
                    </div>
                </div>
            </Section>
            <div className="page-grid pb-12 text-small text-muted">
                <p className="max-w-2xl md:col-start-2">
                    © 2026 Ediz Arkın Kobak. The stars are real: the night over Samsun on 30 December 2026 from 20:30, one minute per second. Only the shooting stars are imagined. Star data from the{' '}
                    <a href="https://github.com/astronexus/HYG-Database" className="link">HYG Database</a>{' '}
                    (<a href="https://creativecommons.org/licenses/by-sa/4.0/" className="link">CC BY-SA 4.0</a>).
                </p>
            </div>
        </footer>
    );
};

export default Footer;
