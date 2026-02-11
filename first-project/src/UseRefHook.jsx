import { useRef } from "react";
function UseRefHook(){

    const inputRef = useRef(null);
    const inputHandler=()=>{
        console.log("useRef ");
        
        inputRef.current.focus()
    }
    return(
        <div>
            <h1>useRef</h1>
            <input ref={inputRef} type="text " placeholder="Enter name" />
            <button onClick={inputHandler}>Click</button>
        </div>
    )
}
export default UseRefHook;