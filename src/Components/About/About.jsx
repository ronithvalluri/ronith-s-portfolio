import React from 'react'
import './About.css'
import theme_pattern from '../../assets/theme_pattern.svg'
import profile_img from '../../assets/about_profile.svg'

const About = () => {
  return (
    <div id='about' className='about'>
        <div className="about-title">
            <h1>About me</h1>
            <img src={theme_pattern} alt="" />
        </div>
        <div className="about-sections">
            <div className="about-left">
                <img src={profile_img} alt="" />
            </div>
            <div className="about-right">
                <div className="about-para">
                    <p>I am a skilled Software Developer with professional experience in building web applications and data-driven solutions. I am currently working at Aditya Birla Capital and have previously graduated in Computer Science and Engineering from Vellore Institute of Technology, contributing to impactful projects and growth.</p>
                    <p>My passion for software development is not only reflected in my professional journey but also in the dedication and problem-solving mindset I bring to every project I work on.</p>
                </div>
                <div className="about-skills">
                    <div className="about-skill"><p>Java & Python</p><hr style={{width:"90%"}} /></div>
                    <div className="about-skill"><p>Mern stack</p><hr style={{width:"60%"}} /></div>
                    <div className="about-skill"><p>Machine Learning</p><hr style={{width:"80%"}} /></div>
                    <div className="about-skill"><p>AWS</p><hr style={{width:"50%"}} /></div>
                </div>
            </div>
        </div>
        <div className="about-achievements">
            <div className="about-achievement">
                <h1>300+</h1>
                <p>LEETCODE PROBLEMS SOLVED</p>
            </div>
            <hr />
            <div className="about-achievement">
                <h1>BEST DRAMA AWARD</h1>
                <p>FOR YEAR 2023</p>
            </div>
            <hr />
            <div className="about-achievement">
                <h1>5+</h1>
                <p>PROJECTS HANDLED</p>
            </div>

        </div>
    </div>
  )
}

export default About