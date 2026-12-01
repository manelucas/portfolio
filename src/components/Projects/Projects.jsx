import React, { useEffect } from 'react'
import Card from './Card/Card'
import projects from '../../data/projects'

const groups = [
    {
        id: 'work',
        heading: 'Work',
        intro: 'Client sites and products I helped build.'
    },
    {
        id: 'personal',
        heading: 'Personal projects',
        intro: 'Things I\'ve built myself, from a fix for Bristol\'s house-share hunt to games I play with family and friends.'
    }
];

const Projects = () => {

    // Fade each card in as it scrolls into view
    useEffect(() => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.15 });

        document.querySelectorAll('.card-wrapper').forEach(element => observer.observe(element));

        return () => observer.disconnect();
    }, []);

    return (
        <section id="projects">
            <div className="section-heading">
                <h2>Projects & Work</h2>
            </div>
            <div className="content-section">
                {groups.map(group => (
                    <section key={group.id} className="project-group" aria-labelledby={`projects-${group.id}`}>
                        <h3 id={`projects-${group.id}`} className="project-group__heading">{group.heading}</h3>
                        <p className="project-group__intro">{group.intro}</p>
                        <div className="row g-4">
                            {projects.filter(project => project.category === group.id).map((project, index) => (
                                <div key={project.title} className="col-12 col-md-6 col-lg-4">
                                    <div className="card-wrapper faded-animation h-100" style={{ transitionDelay: `${(index % 3) * 100}ms` }}>
                                        <Card {...project} />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                ))}
            </div>
        </section>
    )
}

export default Projects
