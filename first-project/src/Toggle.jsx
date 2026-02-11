import { useState } from "react";

function Toggle(){
  const [display,setDisplay]=useState(true);
  
  return(
    <>
    <h1>Toggle in react</h1>
    <button onClick={()=>setDisplay(!display)}>click</button>

    {
      display?<h1>Rahul bhosale</h1>:null
    }
    </>
  )
}
export default Toggle