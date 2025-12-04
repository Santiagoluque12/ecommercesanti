import CardWidget from "./Card";
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import { Link } from 'react-router';


function NavBar({ categorias }) {
    return (
        <Navbar className="bg-body-tertiary" bg='dark' data-bs-theme="dark" fixed='top'>
            <Container >
                <Navbar.Brand as={Link} to="/"><img src="https://static.vecteezy.com/system/resources/thumbnails/043/485/693/small/ap-letter-logo-design-template-elements-ap-letter-logo-design-vector.jpg" alt="FullAp" className="logo" />
                </Navbar.Brand>
                <Navbar.Toggle aria-controls="responsive-navbar-nav" />
                <Navbar.Collapse id="responsive-navbar-nav">
                    <Nav className="me-auto">
                        <NavDropdown title="Categorias" id="collapsible-nav-dropdown">
                            {categorias.map(cat => (
                                <NavDropdown.Item as={Link} to={`/categorias/${cat}`} key={cat}>
                                    {cat}
                                </NavDropdown.Item>
                            ))}
                        </NavDropdown>
                    </Nav>
                </Navbar.Collapse>
                <CardWidget />
            </Container>
        </Navbar>
    )

}
export default NavBar;