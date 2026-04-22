import { Button, TextField } from '@mui/material'
import React from 'react'

const Signup = () => {
  return (
    <div>
      <h2>Sign up Here</h2>
      <TextField  label="username" variant="outlined" /><br></br>
      <TextField  label="email" variant="outlined" /><br></br>
      <TextField  label="number" variant="outlined" /><br></br>
      <TextField  label="password" variant="outlined" /><br></br><br></br>
    <Button  variant="contained"  color="success">Signup</Button>
    </div>
  )
}

export default Signup
