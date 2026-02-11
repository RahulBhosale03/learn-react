import { useState } from "react";

function ControlledComp(){
    const[name,setName]=useState('');
    const[password,setPassword]=useState('');
    const[email,setEmail]=useState('');
    return(
        <div>
            <h1>Controlled Componenet</h1>
            <form action="" method="get">
                <input type="text " value={name} onChange={(event) =>setName(event.target.value)} placeholder="Enter name" />
                <br /><br />
                <input type="password " value={password} onChange={(event) =>setPassword(event.target.value)} placeholder="Enter password" />
                <br /><br />
                <input type="text " value={email} onChange={(event) =>setEmail(event.target.value)} placeholder="Enter email" />
                <br /><br />
                <button>submit </button>
                <button onClick={()=>{setName('');setEmail('');setPassword('')}}>clear</button>
                <h2>{name}</h2>
                <h2>{password}</h2>
                <h2>{email}</h2>
            </form>
        </div>
        
    )
}

export default ControlledComp;