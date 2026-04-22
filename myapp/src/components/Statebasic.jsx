import { Button, TextField } from '@mui/material'
import React, { useState } from 'react'

const Statebasic = () => {
    var[name,setname]=useState("Anha")
    const[a, seta]=useState()

    const inputHandler=(e)=>{
        setname(e.target.value)
    }

    const submit=()=>{
       seta(name)

    }
  return (
    <div>
        <br/><br/><br/>
      <h1>Welcome{a}</h1>
      <TextField varient='outlined' onChange={inputHandler}/><br/><br/>
      <Button onClick={submit} variant='outlined' color='secondary'>enter</Button>
    </div>
  )
}

export default Statebasic
