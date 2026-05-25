import React from "react";
import { useState } from "react";
import "./Bmi.css"
const BmiCalculator=()=>{
    const [weight,SetWeight] = useState("");
    const [ height,setHeight] = useState("");
    const[ bmi,setBmi] = useState(null)
    const[category,setCategory] = useState("")
    const calculateBmi=()=>{
        const heightinmeter = height/100;
        const bmivalue = Math.floor(weight/(heightinmeter*heightinmeter));
        setBmi(bmivalue);

        if (bmivalue < 18.5) {
        setCategory("kuposhit");
         } else if (bmivalue >= 18.5 && bmivalue < 24.9) {
       setCategory("thik hai");
     }  else if (bmivalue >= 25 && bmivalue < 29.9) {
      setCategory("motapa");
     } else {
      setCategory("bohot jyada motapa");
         }
              };
    

      
    
    return(
    <div className="container">
        <h1>BMI CALCULATOR</h1>
        <label htmlFor="weight">weight(in kg)</label>
       <input type="number" placeholder="weight" id="weight" value={weight} onChange={(e) => SetWeight(e.target.value)}/><br /><br />
       <label htmlFor="height">height(in cm)</label>
       <input type="number"placeholder="height" id="height" value={height} onChange={(e) => setHeight(e.target.value)}/><br /><br />   

       <button onClick={calculateBmi}>calculate</button>
       <p id="result">your bmi is :.{bmi}</p>
       <p>Category:{category}</p>
    </div>
        
    )
}
export default BmiCalculator
