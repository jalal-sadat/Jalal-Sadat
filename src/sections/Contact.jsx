import React, { useState } from 'react';
import emailjs from '@emailjs/browser';
import './Contact.css';
import { FaWhatsapp, FaLinkedin, FaTelegramPlane, FaGithub } from 'react-icons/fa';

const Contact = () => {

    const errorInitial={
        name: null,
        email: null,
        message: null
    }

    const valueInitial={
        name: '',
        email: '',
        message: ''
    }

    const [input, setInput] = useState(valueInitial);
    const [error, setError] = useState(errorInitial);
    const [isSending, setIsSending] = useState(false);


    const handleChange=(e)=>{
        const {name, value} = e.target;
        setInput(prev => ({...prev, [name]: value}));

        if(error[name]){
            setError({
                ...error,
                [name]: null
            })
        }
    }

    const validate = () =>{
        
        let newError ={};
        if(!input.name.trim()){
            newError.name = 'Name is required';
        }else if(input.name.trim().length<3){
            newError.name = 'Name should be at least 3 characters';
        }

        if(!input.email.trim()){
            newError.email = 'Email is required';
        }else if(!/\S+@\S+\.\S+/.test(input.email)){
            newError.email = "Enter a valid email";
        }

        if(!input.message.trim()){
            newError.message = "Message is required";
        }

        return newError;
    }

    async function formSubmit(event){
        event.preventDefault();

        const validationErrors = validate();

        if(Object.keys(validationErrors).length === 0){
            setIsSending(true);
            const SERVICE_ID = 'service_kyy235d';
            const TEMPLATE_ID = 'template_07j1lso';
            const PUBLIC_KEY = '9E74fDG5210Qfp2HD';

            try{
                await emailjs.send(
                    SERVICE_ID,
                    TEMPLATE_ID,
                    {
                        from_name: input.name,
                        from_email: input.email,
                        message: input.message, 
                        reply_to: input.email
                    }, 
                    PUBLIC_KEY
                );

              
                setInput(valueInitial);
                setError(errorInitial);
            }catch(err){
                alert('Failed to send message, please try again' + err.message);
            }finally{
                setIsSending(false);
            }
        }else{
            setError(validationErrors);
        }

    }


    return (

        <section id='contact' className='contact-component'>
            <h1>Get In Touch</h1>
            <form onSubmit={formSubmit}>
              <div className='input-container'>
                <input type="text" placeholder='Name'
                    name='name'
                    value = {input.name}
                    onChange={handleChange}
                    disabled={isSending}
                />
                {error.name &&  <p>{error.name}</p>}
              </div>
             
              <div className='input-container'>
                <input type="email"  placeholder='Email'
                    name='email'
                    value = {input.email}
                    onChange={handleChange}
                    disabled={isSending}

                />
                {error.email && <p>{error.email}</p>}
              </div>
              <div className='input-container'>
                <textarea placeholder='Message'
                    name='message'
                    value = {input.message}
                    onChange={handleChange}
                    disabled={isSending}

                ></textarea>
                {error.message && <p>{error.message}</p>}
              </div>
                <button type='submit'
                    disabled={isSending}
                >{isSending ? 'Sending...' : 'Submit'}</button>
            </form>

            <div className='socail-media'>
                <a href="https://wa.me/797438023"
                target='_blank'
                rel='noopener noreferrer'
                
                 onClick={(e) => {
                    e.preventDefault();
                    window.location.href = atob("aHR0cHM6Ly93YS5tZS8xMjM0NTY3ODkw");
                  }}
                >
                    <FaWhatsapp size={30} color='#0077B5' />
                </a>

                <a href="https://linkedin.com/in/sayed-jalal-sadat-11972a348" 
                    target="_blank" rel="noopener noreferrer">
                    <FaLinkedin size={30} color="#0077B5" />
                </a>

                <a href="https://t.me/JalalSada_t" target="_blank" rel="noopener noreferrer">
                    <FaTelegramPlane size={30} color="#0088cc" />
                </a>
                <a href="https://github.com/jalal-sadat" target="_blank" rel="noopener noreferrer">
                <FaGithub size={30} color="#333" />
                </a>
            </div>
        </section>
    );
};

export default Contact;