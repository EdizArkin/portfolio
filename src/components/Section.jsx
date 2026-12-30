import React from 'react';

// Heading in the main column; each row puts its short facts in the side column.
const Section = ({ id, title, children }) => (
    <section id={id} className="py-16 md:py-24">
        <div className="page-grid">
            <h2 className="text-title md:col-start-2">{title}</h2>
        </div>
        {children}
    </section>
);

export default Section;
