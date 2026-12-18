import React from 'react'

function Arrayprop({skill,subject}) {
  return (
    <>
      <h2>This is a example of the arrayprops</h2>
      <h3>skills</h3>
      <ul>
        {skill.map((skill)=> 
        (<li key={skill}>{skill}</li>))}
      </ul>

    <div>
        <h2>All subject is here </h2>
        <h3>Third semester</h3>
        <ul>
            {subject.map((subject)=>
            (<li key={subject}>{subject}</li>))}
        </ul>
    </div>
    </>
    
  )
}

export default Arrayprop
