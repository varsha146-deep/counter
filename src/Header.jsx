import React from 'react'

import { Container, Navbar } from 'react-bootstrap'
function Header() {
  return (
    <div>
        
       <Navbar className="bg-danger">
        <Container>
          <Navbar.Brand href="#home">
            <img
              src="https://cdn.dribbble.com/userupload/24605599/file/original-7c24f7f0799eb39c60c9debc6c559a5b.gif"
              width="70"
              height="80"
              className="d-inline-block align-top"
              alt="React Bootstrap logo"
            />
          </Navbar.Brand>
        </Container>
      </Navbar>
      
    </div>
  )
}

export default Header
