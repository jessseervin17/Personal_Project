import { useEffect, useState } from 'react'
import axios from 'axios'
// import './App.css'

function App() {

  const [user, setUser] = useState(null)

  const test_connection = async() =>{
    let response = await axios.get("/api/v1/test/")
    console.log(response)
  }

  useEffect(()=>{
      test_connection()
    },[])

  return (
    <>
    <h1>Loaded!</h1>
    </>
  )
}

export default App
