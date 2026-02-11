import { AppBar, Button, Toolbar, Typography } from '@mui/material'
import React from 'react'
import { Link } from 'react-router-dom'

const NavBar = () => {
  return (
    <div>
      <AppBar color='error'>
        <Toolbar>
            <Typography ><a href='/'>home</a> &nbsp; </Typography>
             <Link to="/login">
             <Button variant='contained' color='secondary'> Login</Button></Link>
             &nbsp;
             <Link to="/signup">
             <Button variant='contained' color='secondary'> SignUp</Button></Link>
             &nbsp;
             <Link to="/data">
             <Button variant='contained' color='secondary'> Data</Button></Link>
              &nbsp;
             <Link to="/state">
             <Button variant='contained' color='secondary'> STATE</Button></Link>
             &nbsp;
             <Link to="/cou">
             <Button variant='contained' color='secondary'> COUNTER</Button></Link>
             &nbsp;
             <Link to="/nam">
             <Button variant='contained' color='secondary'> NAME</Button></Link>
             &nbsp;
             <Link to="/ca">
             <Button variant='contained' color='secondary'> CARDS</Button></Link>
        </Toolbar>
      </AppBar>
      <br />
      <br />
      <br />

    </div>
  )
}

export default NavBar
