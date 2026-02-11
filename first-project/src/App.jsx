import { useState } from "react";
import User from "./User";
import UserInput from "./UserInput";
import ControlledComp from "./ControlledComponent";
import Skills from "./Skills";
import Radio from "./RadioAndDropDown";
import MapLoop from "./MapLoop";
import ReuseCompo from "./ReuseComponent";
import ReuseCompo1 from "./ReuseComponent";
import { PropsSideEffect } from "./PropsSideEffect";
import UseRefHook from "./UseRefHook";
import UncontrolledCompo from "./UncontrolledCompo";

function App(){

  let userObject={
    name : "Rahul Bhosale",
    age : 23,
    email : "rahuldbhosale03@gmail.com"
  }

  let userObject2={
    name : "rahul bhosale",
    age : 23,
    email : "rahuldbhosale03@gmail.com"
  }
  return(
    <div>
      {/* <h1>Props in react Js</h1> */}
      {/* <User name = "Rahul Bhosale" age={23} email="rahuldbhosale03@gmail.com"/> */}
      {/* <User user={userObject}/>
      <User user={userObject2}/> */}
      {/* <UserInput/> */}
      {/* <ControlledComp/> */}
      {/* <Skills/> */}
      {/* <Radio/> */}
      {/* <MapLoop/> */}
      {/* <ReuseCompo/> */}
      {/* <ReuseCompo1/> */}
      {/* <PropsSideEffect /> */}
      {/* < UseRefHook /> */}
      < UncontrolledCompo />
      
    </div>
  )
}
export default App