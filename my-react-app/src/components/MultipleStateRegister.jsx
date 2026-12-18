import React, { useState } from 'react'

function MultipleStateRegister() {
    const [name, setName] = useState("")
    const [email, setEmail] = useState("")

    function handlesubmit(e) {
        e.preventDefault()
        alert("Name  " + name +
            "\nEmail  " + email);
    }

    return (
        <div>
            <h1>Student Registeration</h1>
            <form onSubmit={handlesubmit}>
                <input type="text"
                    value={name}
                    placeholder='enter the name'
                    onChange={(e) => setName(e.target.value)} />
                <br />

                <input type="email"
                    value={email}
                    placeholder='enter the email'
                    onChange={(e) => setEmail(e.target.value)}
                />
                <button type='submit'>submit</button>
            </form>
        </div>
    )
}

export default MultipleStateRegister
