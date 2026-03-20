import { useState } from "react";
import Task1 from "./assets/components/Task1.jsx";
import Task2 from "./assets/components/Task2.jsx";
import sample from "./assets/components/sample.jsx"
import StudentList from "./assets/components/sample.jsx";
import LoginStatus from "./assets/components/task3.jsx";
import Vegetables from "./assets/components/Task4_list.jsx";
import Message from "./assets/components/Task4_usestate.jsx";
import Simpleform from "./assets/components/form.jsx";
import Counter from "./assets/components/count.jsx";
import Temperature from "./assets/components/temperature.jsx";
import Age from "./assets/components/Age.jsx";
import Speed from "./assets/components/speed.jsx";


function App() {
  const [showTask1, setShowTask1] = useState(false);
  const [showTask2, setShowTask2] = useState(false);
  const [showTask3, setShowTask3]=useState(false);
  const [showsample,setshowsamble]=useState(false);
  const[Task4_list,setTask4_list]=useState(false);
  const[Task4_usestate,setTask4_usestate]=useState(false);
  const[count,setcount]=useState(false)
  const[form,setform]=useState(false)
  const[temperature,settemperature]=useState(false)
  const[speed,setspeed]=useState(false)
  const[age,setage]=useState(false)

  const numbers = [1, 2, 3, 4]; 
  const person = { name: "Joel", age: 21 }; 
  const isStudent = true; 

  const user = {
    name: "Manu",
    isLoggedIn: true
  };
  return (
  <div style={{ padding: "20px" }}>

    
    <div
      style={{
        display: "flex",
        justifyContent: "flex-end", 
        gap: "10px",
        marginBottom: "20px"
      }}
    >
      <button onClick={() => setShowTask1(!showTask1)}>
        react-jsx-elements
      </button>

      <button onClick={() => setShowTask2(!showTask2)}>
        Task2
      </button>

      <button onClick={() => setShowTask3(!showTask3)}>
        Task3
      </button>

      <button onClick={() => setshowsamble(!showsample)}>
        Sample
      </button>

      <button onClick={()=>setTask4_list(!Task4_list)}>
        Task4_list
        </button>

        <button onClick={()=>setTask4_usestate(!Task4_usestate)}>
          Task4_usestate
        </button>

        <button onClick={()=>setcount(!count)}>
          Count
        </button>

        <button onClick={()=>setform(!form)}>
          Form
        </button>

        <button onClick={()=>settemperature(!temperature)}>
          Temperature
        </button>

        <button onClick={()=>setspeed(!speed)}>
          Speed
        </button>

        <button onClick={()=>setage(!age)}>
          Age
        </button>
    </div>

    {/* Center Content */}
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "70vh",
        border: "1px solid #ccc",
        borderRadius: "10px"
      }}
    >
      {showTask1 && <Task1 />}

      {showTask2 && (
        <Task2 
          numbers={numbers}
          person={person}
          isStudent={isStudent}
        />
      )}

      {showTask3 && <LoginStatus user={user} />}

      {showsample && <StudentList />}

      {Task4_list && <Vegetables/> }

      {Task4_usestate && <Message/> }

      {count && <Counter/>}

      {form && <Simpleform/>}

      {temperature && <Temperature/>}
      
      {age && <Age/> }
   
      {speed && <Speed/>}
      


    
    </div>

  </div>
);
}

export default App;