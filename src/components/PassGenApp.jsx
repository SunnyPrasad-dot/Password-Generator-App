import { useState } from "react";
import "../components/PassGenApp.css"

export function PassGenApp() {
  let [length, setLength] = useState(8);
  let [number, setNumber] = useState(false);
  let [special, setSpecial] = useState(false);
  let [password, setPassword] = useState("");

  function generatePassword() {
    let small = "abcdefghijklmnopqrstuvwxyz";
    let capital = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    let numbers = "0123456789";
    let symbols = "!@#$%^&*";

    let allChars = small;
    let result = "" ;

    result += capital[Math.floor(Math.random() * capital.length)];    // One Letter Capital 

    if (number) {
      allChars += numbers;
      result += numbers[Math.floor(Math.random() * numbers.length)];  // Generate Number
    }

    if (special) {
      allChars += symbols;
      result += symbols[Math.floor(Math.random() * symbols.length)];  // Generate Special Char
    }

    for (let i = result.length; i < length; i++) {
      let randomIndex = Math.floor(Math.random() * allChars.length);   // To Complete Passward Length
      result += allChars[randomIndex];
    }

    setPassword(result);
  }

  return (
    <div className="box">
      <h2>Password Generator</h2>

      <input type="number" value={length} min="1" onChange={(e) => setLength(e.target.value)}/>

      <div>
        <input type="checkbox" onChange={() => setNumber(!number)} />
        Include Numbers
      </div>

      <div>
        <input type="checkbox" onChange={() => setSpecial(!special)}/>
        Include Special Characters
      </div>

      <button onClick={generatePassword}>
        Generate
      </button>

      <p>{password}</p>
    </div>
  );
}
