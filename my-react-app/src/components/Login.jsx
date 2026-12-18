import React, { useState } from 'react'
import Formsubmiting from './Formsubmiting';

function Login() {
    const [isLoggedIn, setIsLoggedIn] = useState(false)
    function handleLogin() {
        setIsLoggedIn(true);

    }
    if (isLoggedIn) {
        return (
            <div>
                <h1>welcome Back</h1>
                <Formsubmiting/>
                <button onClick={() => setIsLoggedIn(false)}>Logout</button>
            </div>
        )
    }
    return (
        <div>
            <h1>please Login</h1>
            <button onClick={handleLogin}>
                Login
            </button>
        </div>
    )
}
export default Login
