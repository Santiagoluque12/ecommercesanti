import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import Card from './Card'


function NavBar() {
    return (
        <Navbar expand="lg" className="bg-body-tertiary" data-bs-theme="dark" fixed="top">
            <Container>
                <Navbar.Brand href="#home" >Black Jack</Navbar.Brand>
                <Navbar.Toggle aria-controls="basic-navbar-nav" />
                <Navbar.Collapse id="basic-navbar-nav">
                    <Nav className="me-auto">
                        <Nav.Link href="#home">Inicio</Nav.Link>
                        <NavDropdown title="Categorias" id="basic-nav-dropdown">
                            <NavDropdown.Item href="#action/3.1">Maquinas</NavDropdown.Item>
                            <NavDropdown.Item href="#action/3.2">
                                Patilleras
                            </NavDropdown.Item>
                            <NavDropdown.Item href="#action/3.3">Afeitadoras</NavDropdown.Item>
                            <NavDropdown.Item href="#action/3.4">Tijeras</NavDropdown.Item>
                            <NavDropdown.Divider />
                            <NavDropdown.Item href="#action/3.6">
                                Separated link
                            </NavDropdown.Item>
                        </NavDropdown>
                    </Nav>
                </Navbar.Collapse>
                <Card />
            </Container>
        </Navbar>
    )

}
export default NavBar

