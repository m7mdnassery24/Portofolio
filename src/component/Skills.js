import React ,{useMemo}from "react";

import { CircularProgressbar, buildStyles } from "react-circular-progressbar";

import "react-circular-progressbar/dist/styles.css";

const Skills=()=> {
 
    const mySkills = [
        { name: "HTML / CSS", percent: 95 },
        { name: "HTML5 / CSS3", percent: 90 },
        { name: "JavaScript", percent: 80 },
        { name: "React.js", percent: 80 },
        { name: "Bootstrap", percent: 90 },
        { name: "Tailwind Css", percent: 90 },
        { name: "Rebonsive desighn", percent: 90 },
    ];

    return (
        
        <div className="container mt-5 text-light text-center bg-dark rounded-5 " id="skills" style={{overflow:"hidden"}}>
            <h2 className="fw-bold mt-2 " style={{ fontSize: "40px" }}>Skills</h2>
            <p className="text-muted mb-5">You Can See My Skills Here</p>

            <div className="row justify-content-center gap-5  ">
                {mySkills.map((skill, index) => (
                    <div className="col-8 col-md-2 bg-dark p-4 rounded-4 border border-secondary skillcard" key={index}>

                        <div style={{ width: 130, height: 130, margin: "auto" }} className="mb-3">
                            <CircularProgressbar
                                value={skill.percent}
                                text={`${skill.percent}%`}
                                styles={buildStyles({
                                    pathColor: `#7f00ff`,   
                                    trailColor: "#1a1a24",  
                                    textColor: "#ffffff",   
                                    strokeLinecap: "round", 
                                    textSize: "18px"     
                                })}
                            />
                        </div>

                        <h5 className="fw-bold text-light mt-2 mb-0">{skill.name}</h5>
                    </div>
                ))}

            </div>
            <br/>
        </div>
  

      
    );
}

export default React.memo(Skills);