
import { useState } from 'react'
import './App.css'
import Arrayprop from './components/Arrayprop'
import Password from './components/password'

import Login from './components/Login'
import Displaycounter from './Displaycounter'
import Counterreview from './Counterreview'
import MultipleStateRegister from './components/MultipleStateRegister'


function App() {
  const [count, setCount] = useState(0)


  return (
    <>

      {/* <Arrayprop
   skill = {["html","css","react"]}
   subject = {["DBMS","NM","DSA"]}
/> */}
      {/* <Password /> */}
    
      
{/* <Login/> */}
{/* <Displaycounter
count = {count}

/>
<Counterreview
 count = {count}
 setCount = {setCount}

/> */}
<MultipleStateRegister/>
    </>

  )
}

export default App
