import React, { useState } from 'react';
import ICPC from '../assets/images/ICPC.jpg';
import Mathematic from '../assets/images/Mathematic Certificate.jpg'
import Kateb from '../assets/images/Kateb.jpg'
import './About.css';


const About = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [activeContent, setActiveContent] = useState(null);

    const tabContents = {
        codechef: {
            title: "CodeChef Achievements",
            content: (
                <div>
                    <h3>3300+ Problems Solved</h3>
                    <p>I have successfully solved over 3300 problems on CodeChef, which has helped me develop:</p>
                    <ul>
                        <li>Strong problem-solving skills</li>
                        <li>Advanced algorithmic thinking</li>
                        <li>Efficient coding practices</li>
                        <li>Time management during contests</li>
                    </ul>
                    <p>Check out my profile: <a href='https://www.codechef.com/users/jalal6' target='_blank' rel="noopener noreferrer">CodeChef Profile</a></p>
                </div>
            )
        },
        icpc: {
            title: "ICPC Achievement",
            content: (
                <div>
                    <h3>8th Place - ICPC 2025-2026</h3>
                    <p>Achieving 8th place in the ICPC programming contest demonstrates:</p>
                    <ul>
                        <li>Excellent teamwork and collaboration</li>
                        <li>Ability to solve complex problems under pressure</li>
                        <li>Strong algorithmic and data structure knowledge</li>
                        <li>Quick thinking and efficient coding skills</li>
                    </ul>
                    <p>This achievement has been a milestone in my competitive programming journey.</p>
                    <div className='certificate-container'> 
                     <img src={ICPC} alt="ICPC achievement" className='certificate-image'/>
                    </div>
                </div>
            )
        },
        degrees: {
            title: "Educational Background",
            content: (
                <div>
                    <h3>Two Degrees: Mathematics & Computer Science</h3>
                    <p><strong>Bachelor's in Mathematics</strong> - Kabul University</p>
                    <p><strong>Computer Science</strong> - Kateb University (Currently Enrolled)</p>
                    <p>This unique combination provides:</p>
                    <ul>
                        <li>Strong analytical and logical thinking from Mathematics</li>
                        <li>Modern programming and development skills from CS</li>
                        <li>Ability to approach problems from multiple perspectives</li>
                        <li>Bridge between theoretical and practical computing</li>
                    </ul>
                    
                    <div className='certificate-container'> 
                      <img src={Mathematic} alt="Mathematic Certificate" className='certificate-image'/>
                    </div> 
                   
                    <div className='certificate-container'> 
                      <img src={Kateb} alt="Kateb achievement" className='certificate-image'/>
                    </div>

                </div>
            )
        }
    };

    const openTab = (type) => {
        setActiveContent(type);
        setIsOpen(true);
        // Prevent body scroll when modal is open
        document.body.style.overflow = 'hidden';
    };

    const closeTab = () => {
        setIsOpen(false);
        setActiveContent(null);
        // Re-enable body scroll
        document.body.style.overflow = 'auto';
    };

    // Close modal when clicking outside
    const handleOutsideClick = (e) => {
        if (e.target.classList.contains('modal-overlay')) {
            closeTab();
        }
    };

    return (
        <>
            <section id='about' className='about-component'>
                <div className="about-container">
                    <h1>About Me</h1>
                    
                    <div className="about-content">
                        <p>
                            I am a passionate developer with a strong academic background in both 
                            <strong> Mathematics</strong> and <strong>Computer Science</strong>. 
                            I hold a Bachelor's degree in Mathematics from Kabul University and I am 
                            currently studying Computer Science at Kateb University.
                        </p>
                        <p>
                            With a solid problem-solving foundation, I have solved <strong><a href='https://www.codechef.com/users/jalal6' target='_blank'>3300+ problems </a></strong> 
                             on <strong>CodeChef</strong>, which has significantly strengthened my logical thinking 
                            and algorithmic skills. Additionally, I achieved <strong>8<sup>th</sup> place</strong> in the 
                            <strong> ICPC 2025-2026 programming contest</strong>, demonstrating my ability to 
                            perform under pressure and work effectively as a team.
                        </p>
                        
                        <p>
                            I am currently focused on <strong>frontend development</strong>, with a strong 
                            foundation in <strong>HTML5, CSS3, JavaScript, and React.js</strong>.
                        </p>
                    </div>
                    
                    <div className="about-stats">
                        <div className="stat stat01" onClick={() => openTab('codechef')}>
                            <h3>3300+</h3>
                            <p>CodeChef Problems</p>
                        </div>
                        <div className="stat stat02" onClick={() => openTab('icpc')}>
                            <h3>8<sup>th</sup></h3>
                            <p>ICPC 2025-2026</p>
                        </div>
                        <div className="stat stat03" onClick={() => openTab('degrees')}>
                            <h3>2</h3>
                            <p>Degrees (Math + CS)</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Modal Tab */}
            {isOpen && (
                <div className="modal-overlay" onClick={handleOutsideClick}>
                    <div className="modal-content">
                        <div className="modal-header">
                            <h2>{activeContent && tabContents[activeContent].title}</h2>
                            <button className="close-button" onClick={closeTab}>&times;</button>
                        </div>
                        <div className="modal-body">
                            {activeContent && tabContents[activeContent].content}
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default About;
