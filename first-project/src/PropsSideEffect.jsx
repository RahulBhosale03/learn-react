import { useEffect, useState } from "react"

export function PropsSideEffect() {

    const [counter, setCounter] = useState(0);

    const countHandle = () => {
        console.log("counter called!!");
    }

    useEffect(() => {
        countHandle();
    },[])

    return (
        <div>
            <h1>Side Effect Handle</h1>
            <button onClick={() => setCounter(counter + 1)}>Counter {counter}</button>
        </div>
    )
}

