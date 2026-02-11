import { useState } from "react";

function Skills(){
    const [skill,setSkill] = useState([])
    const handleSkill = (event)=>{
        console.log(event.target.value, event.target.checked);
        if(event.target.checked){
            setSkill(event.target.value)
        }
        
    }
    return(
        <div>
            <h3>Select your skills</h3>
            <input onChange={handleSkill} type="checkbox" id="php" value="php"/>
            <label htmlFor="php">Php</label>
            <br /><br />
            <input onChange={handleSkill} type="checkbox" id="c++" value="c++"/>
            <label htmlFor="c++">C++</label>
            <br /><br />
            <input onChange={handleSkill} type="checkbox" id="java" value="java"/>
            <label htmlFor="java">JAVA</label>
            <br /><br />
            <input onChange={handleSkill} type="checkbox" id="js" value="js"/>
            <label htmlFor="js">JS</label>
            <br /><br />
        </div>
    )
}
export default Skills;