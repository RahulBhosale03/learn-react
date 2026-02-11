import { useState } from "react";

function Radio(){

    const [gender ,setGender] = useState('')
    const [city ,setCity] = useState('')
    
    return(
        <div>
            <h1>Handle Radio and DropDown</h1>
            <h2>Select Gender</h2>

            <input type="radio" onChange={(event)=>setGender(event.target.value)} name="gender" id="male" value={"male"} />
            <label htmlFor="male">male</label>
            <br /><br />
            <input type="radio" onChange={(event)=>setGender(event.target.value)} name="gender" id="female" value={"female"} />
            <label htmlFor="female">Female</label>
            <h3>Selected Gender : {gender}</h3>
            <br /><br /><br />


            <h1>Select City</h1>
            <select onChange={(event)=>setCity(event.target.value)} defaultValue={"karad"}>
                <option  value="satara">Satara</option>
                <option value="karad">Karad</option>
                <option value="baramati">Baramati</option>
            </select>
            <h3>Selected City : {city}</h3>
        </div>
    )
}
export default Radio;