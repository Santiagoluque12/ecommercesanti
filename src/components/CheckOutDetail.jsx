import Button from 'react-bootstrap/Button';
import Col from 'react-bootstrap/Col';
import Form from 'react-bootstrap/Form';
import Row from 'react-bootstrap/Row';
import Card from 'react-bootstrap/Card';
import { Link } from 'react-router';

function CheckOutDetail({ handleSumit, totalAPagar, productos }) {

    return (
        <Form className='form' onSubmit={handleSumit}>
            <Row className="mb-3">
                <Card.Text className="fs-2 fw-bold text-primary mb-4">
                    Llene el formulario para completar su compra.
                </Card.Text>
                <Form.Group as={Col} controlId="Email" >
                    <Form.Label>Email</Form.Label>
                    <Form.Control type="email" placeholder="Correo Electronico" required />
                </Form.Group>

                <Form.Group as={Col} controlId="Contraseña">
                    <Form.Label>Contraseña</Form.Label>
                    <Form.Control type="password" placeholder="Contraseña" required />
                </Form.Group>
            </Row>

            <Form.Group className="mb-3" controlId="Nombre">
                <Form.Label>Nombre Completo</Form.Label>
                <Form.Control placeholder="Nombre" required />
            </Form.Group>

            <Form.Group controlId="Telefono">
                <Form.Label>Numero de Telefono</Form.Label>
                <Form.Control type="text" placeholder="Telefono" required />
            </Form.Group>

            <Form.Group className="mb-3" controlId="Direccion">
                <Form.Label>Direccion</Form.Label>
                <Form.Control placeholder="Calle, Numeración" required />
            </Form.Group>

            <Row className="mb-3">
                <Form.Group as={Col} controlId="Ciudad">
                    <Form.Label>Ciudad</Form.Label>
                    <Form.Control required />
                </Form.Group>

                <Form.Group as={Col} controlId="MetodoDePago">
                    <Form.Label>Metodo de pago</Form.Label>
                    <Form.Select defaultValue="Transferencia">
                        <option>Tarjeta de Credito</option>
                        <option>Tarjeta de Debito</option>
                        <option>Transferencia</option>
                        <option>Efectivo en el Local</option>
                    </Form.Select>

                </Form.Group>

                <Form.Group as={Col} controlId="CodigoPostal">
                    <Form.Label>
                        Codigo Postal
                    </Form.Label>
                    <Form.Control />
                </Form.Group>
            </Row>
            <Card.Text className="fs-4 fw-bold text-danger">
                Cantidad de Productos: {productos}
            </Card.Text>
            <Card.Text className="fs-4 fw-bold text-success">
                TOTAL A PAGAR: $ {totalAPagar}
            </Card.Text>
            <Form.Group className="mb-3" id="formGridCheckbox">
                <Form.Check type="checkbox" label="Estoy de acuerdo con la compra." required />
            </Form.Group>
            <Button as={Link} to={"/productos/carrito"} className='w-100 mt-2' variant="outline-dark">
                Ver Detalle de la compra
            </Button>

            <Button as={Link} to={"/"} className='w-100 mt-2' variant="outline-primary">
                Seguir Comprando
            </Button>
            <Button variant="success" className="w-100 mt-2" type='submit'>
                Finalizar Compra
            </Button>
        </Form>
    )

}
export default CheckOutDetail