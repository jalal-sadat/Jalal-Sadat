import { useState, useEffect } from 'react';
import './Nav.css'


const Nav = () => {

        const [isOpen, setIsOpen] = useState(true);

        useEffect(()=>{
            if(!isOpen){
                document.body.style.overflow = 'hidden';
            }else{
                document.body.style.overflow = 'unset';
            }

        },[isOpen])
        

    return (

        <nav className='navbar-component'>
            <h1>Jalal Sadat</h1>
            <div
                className="hambuger-icon"
                onClick={()=>setIsOpen(!isOpen)}
            >
                <div className={`line ${isOpen? '': 'line1' }`}></div>
                <div className={`line ${isOpen? '': 'line2'}`}></div>
                <div className={`line ${isOpen? '': 'line3'}`}></div>
            </div>
            
            <ul className={`nav-menu ${isOpen? 'active': ''}`} id='navMenu'>
                <li onClick={()=>setIsOpen(!isOpen)}>
                   <a href="#home">Home</a></li>

                <li onClick={()=>setIsOpen(!isOpen)}>
                    <a href="#about">About Me</a></li>

                <li onClick={()=>setIsOpen(!isOpen)}>
                    <a href="#projects">Projects</a></li>
                    
                <li onClick={()=>setIsOpen(!isOpen)}>
                    <a href="#contact">Contact</a></li>
            </ul>
        </nav>

    );
};

export default Nav;