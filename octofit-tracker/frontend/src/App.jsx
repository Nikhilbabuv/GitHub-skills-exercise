import { Container, Navbar, Nav } from 'react-bootstrap';
import { Routes, Route, Link } from 'react-router-dom';

const Home = () => (
  <div className="py-5">
    <h1>OctoFit Tracker</h1>
    <p>Welcome to OctoFit Tracker. Start logging activities and tracking goals.</p>
  </div>
);

const About = () => (
  <div className="py-5">
    <h2>About</h2>
    <p>OctoFit Tracker is a multi-tier fitness application with activity logging, teams, and leaderboards.</p>
  </div>
);

function App() {
  return (
    <>
      <Navbar bg="dark" variant="dark" expand="lg">
        <Container>
          <Navbar.Brand as={Link} to="/">OctoFit Tracker</Navbar.Brand>
          <Navbar.Toggle aria-controls="main-nav" />
          <Navbar.Collapse id="main-nav">
            <Nav className="me-auto">
              <Nav.Link as={Link} to="/">Home</Nav.Link>
              <Nav.Link as={Link} to="/about">About</Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
      <Container className="mt-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </Container>
    </>
  );
}

export default App;
