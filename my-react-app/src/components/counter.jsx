import React, { useState } from 'react'


function counter() {
    const[count , setcount] = useState(0);

function increase(){
    if(count>0){
        setcount(count+1);
    } 
}    
function decrease(){
    if(count>0){
        setcount(count-1)
    }
}
function reset(){
    setcount(0)
}
  return (
    <div>
        <h1 className='head'>This is the cunter</h1>
        <div className = ""></div>
      
    </div>
  )
}

export default counter
