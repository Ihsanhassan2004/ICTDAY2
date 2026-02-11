import { Button } from '@mui/material'
import React, { useEffect, useState } from 'react'

const Name = () => {
    var[name,setName]=useState()

    const in1=()=>{
        setName("REACT")
    }
    const in2=()=>{
        setName("JAVA")
    }
    const in3=()=>{
        setName("PYTHON")
        
        
    }
    useEffect(()=>{
         in2()
        },[])
      return (
    <div>
       <h2> WELCOME {name}</h2>
      <Button variant='contained' onClick={in1}>REACT</Button>
      <Button variant='contained' onClick={in2}>JAVA</Button>
      <Button variant='contained' onClick={in3}>PYTHON</Button>
    </div>
  )
}

export default Name
