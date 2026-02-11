import { Button, TextField } from '@mui/material'
import React, { useState } from 'react'

const State = () => {
    var[name,setName]=useState("ENTER YOUR NAME")
    var[input,setInput]=useState()

    const inputHandler =(a)=>{
        setName(a.target.value)
    }
    
    const newFun =()=>{
        setInput(name)
    }
  return (
    <div>
      <h1>WELCOME {input}</h1>
      <TextField variant='outlined' onChange={inputHandler}/><br/><br />
      <Button variant='outlined' onClick={newFun}>SUBMIT</Button>
    </div>
  )
}

export default State
