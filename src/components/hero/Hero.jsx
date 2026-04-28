import React from 'react';
import Nav from '../navbar/Nav';
import Jalal from '../../assets/images/Jalal.jpg'
import './Hero.css'


const Hero = () => {
    return (
        <>
            <Nav />

            <section class="hero" id='home'>
                <div class="content">
                    <img src={Jalal} alt="Jalal" />
                    <h1>Jalal Sadat</h1>
                    <p>Frontend Web Developer</p>
                </div>

                <div class="wave wave1"></div>
                <div class="wave wave2"></div>
            </section>
  </>
    );
};

export default Hero;