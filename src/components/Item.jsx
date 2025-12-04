import Card from 'react-bootstrap/Card';
import { Accordion, Col } from 'react-bootstrap';
import { Link } from 'react-router';
import SumarAlCarrito from './AñadirAlCarrito.jsx';
import Button from 'react-bootstrap/Button'


function Item({ item }) {
    return (
        <Col lg={3} className='mt-5'>
            <Card className='mt-5 h-100 d-flex flex-column'>
                <Card.Img variant="top" src={item.imagen} className='tamañoimg' />
                <Card.Body className="flex-grow-1">
                    <Card.Title className=' mb-4' as="h2">{item.nombre}</Card.Title>
                    <Accordion>
                        <Accordion.Item eventKey="0">
                            <Accordion.Header >Descripción</Accordion.Header>
                            <Accordion.Body>
                                {item.caracteristicas}
                            </Accordion.Body>
                        </Accordion.Item>
                    </Accordion>
                </Card.Body>
                <Card.Footer as="h4" className="fw-bold m-2 text-success">
                    ${item.precio}
                </Card.Footer>
                <Button className='mt-1' variant="dark" as={Link} to={`/producto/${item.id}`}>
                    Ver Mas
                </Button>
                <SumarAlCarrito producto={item} />
            </Card>
        </Col>
    )
}

export default Item
