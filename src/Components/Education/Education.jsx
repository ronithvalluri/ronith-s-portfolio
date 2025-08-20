import React from "react";
import "./Education.css";
import theme_pattern from "../../assets/theme_pattern.svg";

const Education = () => {
  const educationData = [
    {
      degree: "B.Tech",
      field: "Computer Science and Engineering",
      college: "Vellore Institute of Technology",
      duration: "2021 - 2025",
      location: "Vellore, Tamil Nadu",
      score: "CGPA: 9.33",
    },
    {
      degree: "Intermediate Education",
      field: "Maths, Physics, Chemistry",
      college: "Sri Shiridi Sai Junior College",
      duration: "2019 - 2021",
      location: "Rajahmundry, Andhra Pradesh",
      score: "Score: 92%",
    },
    {
      degree: "Secondary Education",
      field: "ICSE",
      college: "The Future Kids School",
      duration: "2017 - 2019",
      location: "Rajahmundry, Andhra Pradesh",
      score: "Score: 89%",
    },
  ];

  return (
    <div id='education' className="education">
      <div className="education-title">
        <h1>Education</h1>
        <img src={theme_pattern} alt="" />
      </div>
      <div className="education-container">
        {educationData.map((edu, index) => (
          <div key={index} className="education-card">
            <h2>{edu.degree}</h2>
            <h3>{edu.field}</h3>
            <p>{edu.college}</p>
            <p>{edu.duration}</p>
            <p>{edu.location}</p>
            <p><strong>{edu.score}</strong></p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Education;
