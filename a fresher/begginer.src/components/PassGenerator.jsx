import { useState } from "react";
import "./PassGenerator.css";

function PassGenerator() {
    // state for password length (default is 8)
    const [passwordLength, setPasswordLength] = useState(8);
    
    // state for checkbox options
    const [includeNumbers, setIncludeNumbers] = useState(false);
    const [includeSpecialChars, setIncludeSpecialChars] = useState(false);
    
    // state for generated password
    const [generatedPassword, setGeneratedPassword] = useState("");
    
    // arrays for different character types
    const lowercaseLetters = "abcdefghijklmnopqrstuvwxyz";
    const uppercaseLetters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const numbers = "0123456789";
    const specialCharacters = "!@#$%^&*()_+~`|}{[]:;?><,./-=";
    
    // this function generates the password
    function generatePassword() {
        // make sure length is at least 1
        let length = passwordLength;
        if (length < 1) {
            length = 1;
        }
        
        // start with lowercase and uppercase (at least 1 uppercase is required)
        let characterPool = lowercaseLetters + uppercaseLetters;
        
        // add numbers if checkbox is checked
        if (includeNumbers) {
            characterPool = characterPool + numbers;
        }
        
        // add special characters if checkbox is checked
        if (includeSpecialChars) {
            characterPool = characterPool + specialCharacters;
        }
        
        // create an array to store password characters
        let passwordArray = [];
        
        // first, add at least one uppercase letter
        passwordArray.push(uppercaseLetters[Math.floor(Math.random() * uppercaseLetters.length)]);
        
        // add number if includeNumbers is checked
        if (includeNumbers) {
            passwordArray.push(numbers[Math.floor(Math.random() * numbers.length)]);
        }
        
        // add special character if includeSpecialChars is checked
        if (includeSpecialChars) {
            passwordArray.push(specialCharacters[Math.floor(Math.random() * specialCharacters.length)]);
        }
        
        // fill the rest with random characters from the pool
        while (passwordArray.length < length) {
            let randomIndex = Math.floor(Math.random() * characterPool.length);
            passwordArray.push(characterPool[randomIndex]);
        }
        
        // shuffle the password array so uppercase, number, special are not always at the beginning
        // using Fisher-Yates shuffle algorithm
        let shuffledPassword = [];
        for (let i = passwordArray.length - 1; i > 0; i--) {
            let j = Math.floor(Math.random() * (i + 1));
            let temp = passwordArray[i];
            passwordArray[i] = passwordArray[j];
            passwordArray[j] = temp;
        }
        
        // join the array into a string
        let finalPassword = passwordArray.join("");
        
        // set the generated password
        setGeneratedPassword(finalPassword);
    }
    
    return (
        <div className="passgen-container">
            <h1>Password Generator</h1>
            
            <div className="passgen-form">
                {/* Password Length Input */}
                <div className="form-group">
                    <label>Password Length:</label>
                    <input 
                        type="number" 
                        value={passwordLength}
                        onChange={(e) => setPasswordLength(parseInt(e.target.value))}
                        min="1"
                    />
                </div>
                
                {/* Checkbox for Numbers */}
                <div className="checkbox-group">
                    <label>
                        <input 
                            type="checkbox" 
                            checked={includeNumbers}
                            onChange={(e) => setIncludeNumbers(e.target.checked)}
                        />
                        Include Numbers
                    </label>
                </div>
                
                {/* Checkbox for Special Characters */}
                <div className="checkbox-group">
                    <label>
                        <input 
                            type="checkbox" 
                            checked={includeSpecialChars}
                            onChange={(e) => setIncludeSpecialChars(e.target.checked)}
                        />
                        Include Special Characters
                    </label>
                </div>
                
                {/* Generate Button */}
                <button className="generate-btn" onClick={generatePassword}>
                    Generate Password
                </button>
            </div>
            
            {/* Password Display Area */}
            {generatedPassword && (
                <div className="password-display">
                    <h2>Your Generated Password:</h2>
                    <p className="password-text">{generatedPassword}</p>
                </div>
            )}
        </div>
    );
}

export default PassGenerator;
