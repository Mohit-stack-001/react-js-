import { useState } from "react";
import "./App.css";

const PasswordGenerator=()=>{
    const[num,setNum]= useState(false);
    const[alpha,setAlpha]= useState(false);
    const[char,setChar]= useState(false);
    const[pass,setPass]=useState("");
    const [length, setLength] = useState(10);


    const generatePass=()=>{
        const numbers="0123456789";
        const letters="abcdefghijklmnopqrstuvwxyz";
        const symbols="!@#$%^&*";

        let characters="";
        if (num) characters += numbers;
        if(alpha) characters += letters;
        if (char) characters += symbols;

        if(!characters){
            alert("please select an option");
            return; 
        }

        let password =""
        for (let i = 0; i < length; i++) {
        password += characters[Math.floor(Math.random()*characters.length)];
        }
        setPass(password);
    };
    const copyPassword = () => {
    navigator.clipboard.writeText(pass);
    alert("Copied");
  };



    return(
        <div>
            <h2>password generator</h2>

            <input type="text"
            value={pass} />
            
            <div>
                <label>
                    <input type="checkbox" 
                    checked={num}
                    onChange={()=>setNum(!num)}/> only numbers
                </label><br /><br />
                <label >
                    <input type="checkbox"
                    checked={alpha}
                    onChange={()=>setAlpha(!alpha)} />
                    only alphabets

                </label> <br /><br />

                <label >
                    <input type="checkbox"
                    checked={char}
                    onChange={()=>setChar(!char)} />
                    only characterstic
                </label> <br /><br />
                <label>
                     Length:
                    <input
                   type="number"
                   value={length}
                   onChange={(e) => setLength(e.target.value)}
          />
        </label><br /><br />
            </div>

            <button onClick={generatePass} >GENERATE</button>
        </div>

    )
}
export default PasswordGenerator;