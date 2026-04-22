import { Button, TextField } from '@mui/material'
import React, { useState } from 'react'

const Name = () => {
   const[name,setname]=useState()
    

    const inpt1=()=>{
        setname("React")
    }
    const inpt2=()=>{
        setname("Javascript")
    }
    const inpt3=()=>{
        setname("HTML")
    }
    
  return (
    <div>
        <br/>
      <h2>welcome {name}</h2>
        <Button onClick={inpt1} variant='contained' color='success' >REACT</Button>
        <Button onClick={inpt2} variant='contained' color='secondary' >JAVASCRIPT</Button>
        <Button onClick={inpt3} variant='contained' color='error' >HTML</Button>
    </div>
  )
}

export default Name
