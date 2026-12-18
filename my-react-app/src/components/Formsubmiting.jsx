import React, { useState } from 'react'

function Formsubmiting() {
    const[name,setName] = useState("");
 

function handlesubmit(e){
   e.preventDefault()
    alert("hello  " + name);
}
  return (
    <div>
        <h1> Registration form</h1>
        <form onSubmit={handlesubmit}> 
            <input type="text"
            placeholder='enter the name'
            value={name}
            onChange={(e) => setName(e.target.value)}
            required />
            <button type='submit'>submit</button>
        </form>
       
            
        
      
    </div>
  )
}

export default Formsubmiting
