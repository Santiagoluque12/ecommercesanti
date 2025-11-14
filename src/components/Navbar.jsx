import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import CartWidget from './Card'; 
import { Link } from 'react-router-dom';

function NavBar() {
    return (
        <Navbar expand="lg" className="bg-body-tertiary" data-bs-theme="dark" fixed="top">
            <Container>
                <Navbar.Brand as={Link} to="/" >Black Jack</Navbar.Brand>
                <Navbar.Toggle aria-controls="basic-navbar-nav" />
                <Navbar.Collapse id="basic-navbar-nav">
                    <Nav className="me-auto">
                        <Nav.Link as={Link} to="/">Inicio</Nav.Link>
                        <NavDropdown title="Categorias" id="basic-nav-dropdown">
                            <NavDropdown.Item as={Link} to="/category/electronics">Electrónica</NavDropdown.Item>
                            <NavDropdown.Item as={Link} to="/category/jewelery">
                                Joyería
                            </NavDropdown.Item>
                            <NavDropdown.Item as={Link} to="/category/men's clothing">Ropa Hombre</NavDropdown.Item>
                            <NavDropdown.Item as={Link} to="/category/women's clothing">Ropa Mujer</NavDropdown.Item>
                            <NavDropdown.Divider />
                            <NavDropdown.Item as={Link} to="/">
                                Todos los Productos
                            </NavDropdown.Item>
                        </NavDropdown>
                    </Nav>
                </Navbar.Collapse>
                <CartWidget />
            </Container>
        </Navbar>
    );
}

export default NavBar;
