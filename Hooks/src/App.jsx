import React, { useEffect,useState } from 'react'

const App = () => {

  const [counter, setCounter] = useState(0);
  const [num, setNum] = useState(0);

  function problem(){
    console.log("Function in Problem");
  }
  useEffect( () => {
   problem();
  },[counter])

  return (
    <div>
      <h1>This is Counter first:{counter}</h1>
      <h1>This is Counter Second:{num}</h1>
      <button onClick={()=>setCounter(counter+1)}>First One</button>
      <button onClick={()=>setNum(num+1)}>Second One</button>
    </div>
  )
}

export default App