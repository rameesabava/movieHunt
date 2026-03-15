import React from 'react'
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';

function Header() {
    return (
        <>
            <Box sx={{ flexGrow: 1 }}>
                <AppBar position="static" sx={{ backgroundColor: '#897c7c' }}>
                    <Toolbar>
                        <img style={{ width: '5%' }} src="/icon.png" alt="icon" />
                        <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
                            MovieHunt
                        </Typography>
                        <Button color="inherit">Home</Button>
                    </Toolbar>
                </AppBar>
            </Box>

        </>
    )
}

export default Header