import { useState } from "react"

const Simpleform=()=>{
    const [name,setname]=useState('')
    const[email,setemail]=useState('')
    const[message,setmessage]=useState('')
    const[success,setsuccess]=useState(false)
    const [resetMsg, setResetMsg] = useState(false);
    const handlesubmit=(e)=>{
        e.preventDefault()
        alert(`Name: ${name}
            \n Email: ${email}
            \n Message: ${message}`)
            setsuccess(true)   
    }
    const handlereset=(e)=>{
        e.preventDefault();
        setname('');
        setemail('');
        setmessage('');
        setsuccess(false);
        setResetMsg(true);
    }
    return(
        <div>
            <form onSubmit={handlesubmit} >
                <input type="text" value={name} onChange={(e)=>setname(e.target.value)} placeholder="Enter your name" />
                <input type="text" value={email} onChange={(e)=>setemail(e.target.value)} placeholder="Enter your email" />
                <input type="text" value={message} onChange={(e)=>setmessage(e.target.value)} placeholder="Enter your Content"  />

                <button type="submit">submit</button>
                <button type="reset" onClick={handlereset}>Reset</button>
            </form>
            {success && <p>Form Submitted Successfully </p>}
            {resetMsg && <p>Form reset successfully</p>}
        </div>
    )
}
export default Simpleform