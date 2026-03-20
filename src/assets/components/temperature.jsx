import { useState } from "react";
function Temperature(){
    const[degree,setdegree]=useState("")
    
    const getMessage=()=>{
        const temp=Number(degree);
        if(degree ==="")return ""
        if(temp>40){
            return"High Fever"
        }
        else if(temp>30 && temp<40){
            return "Normal"
        }
        else{
            return "Low Temperature"
        }
    }

    return(
        <div>
            <input type="number" value={degree} onChange={(e)=>setdegree(e.target.value)}/>
            <h1>{getMessage()}</h1>
        </div>
    )

}
export default Temperature;