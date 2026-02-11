import { useState } from "react";

function UserInput(){
    const [val,setVal]=useState("")
    return(
        <div>
            <h1>Get input</h1>
            <input type="text" value={val} onChange={(event)=>setVal(event.target.value)} placeholder="Enter the value" />
            <h1>{val}</h1>
            <button onClick={()=>setVal("")}>Clear</button>
        </div>
    )
}
export default UserInput;