import React from 'react';
import './Projects.css';
import InnovativeWay from '../assets/images/InnovativeWay.jpg';
import GenerateQuoute from '../assets/images/QouteGenerator.jpg';

const Projects = () => {
    const projects = [
        {
            id: 1,
            title: "Information Tech Services",
            description: "Innovative Tech Solutions provides IT, cybersecurity, and digital marketing to empower your business and secure your future.",
            tech: ["React", "CSS3", "JavaScript"],
            liveLink: "https://innovative-virid.vercel.app",
            githubLink: "https://github.com/jalal-sadat/Innovative-Tech",
            image: InnovativeWay,
        },
        {
            id: 2,
            title: "Quote Generator",
            description: "Admin dashboard for managing products, orders, and customers with real-time analytics.",
            tech: ["CSS3", "HTML5", "JavaScript"],
            liveLink: "https://jalal-sadat.github.io/Quote-Generator",
            githubLink: "https://github.com/jalal-sadat/Quote-Generator",
            image: GenerateQuoute,
        },
      
    ];

    return (
        <section id='projects' className='projects-component'>
            <div className="projects-container">
                <h1>My Projects</h1>
                
                <div className="projects-grid">
                    {projects.map(project => (
                        <div key={project.id} className="project-card">
                            <div className="project-image">
                                <img src={project.image} alt={project.title} />
                            </div>
                            
                            <div className="project-content">
                                <h3>{project.title}</h3>
                                <p>{project.description}</p>
                                
                                <div className="project-tech">
                                    {project.tech.map((tech, index) => (
                                        <span key={index} className="tech-tag">{tech}</span>
                                    ))}
                                </div>
                                
                                <div className="project-links">
                                    <a href={project.liveLink} target="_blank" rel="noopener noreferrer" className="live-link">
                                        Live Demo
                                    </a>
                                    <a href={project.githubLink} target="_blank" rel="noopener noreferrer" className="github-link">
                                        GitHub
                                    </a>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;