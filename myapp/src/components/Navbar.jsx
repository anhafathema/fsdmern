import { AppBar, Button, Toolbar } from '@mui/material'
import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {

  return (
    <div>
      <AppBar>
        <Toolbar> 
            <h3>MY GURLS</h3>
            <Link to="/">
            <Button variant='contained' color='secondary'>Login</Button>
            </Link>&nbsp;&nbsp;
            <Link to="/s">
            <Button variant='contained' color='secondary'>Sign up</Button>
            </Link>&nbsp;&nbsp;
            <Link to='/state'>
            <Button variant='contained' color='secondary'>Statebasic</Button>
            </Link>&nbsp;&nbsp;
            <Link to='/name'><Button variant='contained' color='secondary'>Name</Button>
            </Link>&nbsp;&nbsp;

            <Link to='/api'>
            <Button variant='contained' color='secondary'>Api</Button>
             </Link>&nbsp;&nbsp;
        </Toolbar>
      </AppBar>
    </div>
  )
}

export default Navbar
