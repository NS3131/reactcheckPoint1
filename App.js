// go to this website to see the documentation for react-bootstrap components.
// https://react-bootstrap.netlify.app/docs/components/cards

import React from 'react';
import Navbar from 'react-bootstrap/Navbar';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Card from 'react-bootstrap/Card';
import Button from 'react-bootstrap/Button';
import 'bootstrap/dist/css/bootstrap.min.css';



function App() {
  return (
    <>
      <div className="App">
        {/* Navbar */}
        <Navbar bg="light" expand="lg">
          <Container>
            <Navbar.Brand href="#home">My React-Bootstrap App</Navbar.Brand>
            <Navbar.Toggle aria-controls="basic-navbar-nav" />
            <Navbar.Collapse id="basic-navbar-nav">
              <Nav className="me-auto">
                <Nav.Link href="#home">Home</Nav.Link>
                <Nav.Link href="#about">About</Nav.Link>
                <Nav.Link href="#contact">Contact</Nav.Link>
              </Nav>
            </Navbar.Collapse>
          </Container>
        </Navbar>

        {/* Heading */}
        <Container className="mt-4">
          <h1>Welcome to My App</h1>
        </Container>

        {/* Cards */}
        <Container className="d-flex justify-content-around mt-4">
          {[1, 2, 3].map((num) => (
            <Card key={num} style={{ width: '18rem' }}>
              <Card.Body>
                <Card.Title>Card {num}</Card.Title>
                <Card.Text>
                  This is a description for card {num}. Stylish and sleek!
                </Card.Text>
                <Button variant="primary">Go somewhere</Button>
              </Card.Body>
            </Card>
          ))}
        </Container>
      </div>
    </>
  );
}

export default App;


