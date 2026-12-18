import React, { useState } from 'react'

function Password() {
    const [show, setshow ]= useState(false);

  return (
    <div>
     <h1>This is password example</h1>
    <input type = {show? "text":"password"} placeholder="Enter a password"/>
<button onClick={()=> setshow(!show)}>
    {show ?"hide password":"show password"}
</button>
    </div>
  )
}

export default Password
