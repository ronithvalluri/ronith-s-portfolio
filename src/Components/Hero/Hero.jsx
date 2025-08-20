import React from 'react'
import './Hero.css'
import profile_img from '../../assets/profile_img.svg'
import AnchorLink from 'react-anchor-link-smooth-scroll'
import resumePDF from '../../assets/resume.pdf'

const Hero = () => {
  return (
    <div id='home' className='hero'>
        <img src={profile_img} alt="" />
        <h1><span>I'm Ronith,</span> Software developer based in India.</h1>
        <p>I am a Software Developer from India, currently working at Aditya Birla Capital. I graduated in Computer Science and Engineering from Vellore Institute of Technology.</p>
        <div className="hero-action">
            <div className="hero-connect"><AnchorLink className='anchor-link' offset={50} href='#contact'>Connect with me</AnchorLink></div>
            <a 
          href={resumePDF} 
          target="_blank" 
          rel="noopener noreferrer" 
          className="hero-resume"
        >
          My Resume
        </a>
        </div>
    </div>
  )
}

export default Hero