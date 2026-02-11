import { Button } from '@mui/material'
import React, { useState } from 'react'

const Coun = () => {
    var[num,setNum]=useState(0)
    const addnum =()=>{
        setNum(num+1)
    }
    const minum =()=>{
        setNum(num-1)
    }
  return (
    <div>
      <h3>count {num}</h3>
      <Button variant='contained' color='error' onClick={addnum}>+</Button>&nbsp;&nbsp;
      <Button variant='contained' color='success' onClick={minum}>-</Button>
    </div>
  )
}

export default Coun
