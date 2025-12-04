import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { Link } from 'react-router';



function CartDetail(
    { Carrito,
        totalCarrito,
        VaciarCart,
        EliminarItem,
        DisminuirItem,
        AumentarItem }
) {
    return (
        <div>
            {Carrito.map(prod =>
                <Card key={prod.id} style={{ margin: '10px' }}>
                    <Card.Header as="h1">{prod.nombre}</Card.Header>
                    <Card.Body>
                        <Card.Img variant="top" className='imagenCart'
                            src={prod.imagen} />
                        <div>
                            <Card.Text className='fs-5 fw-bold'>
                                Cantidad: {prod.quantity}
                            </Card.Text>
                            <Card.Text className='fs-5 fw-bold'>
                                Precio: $ {prod.precio}
                            </Card.Text>
                            <Card.Text className='fs-5 fw-bold'>
                                Subtotal: $ {(prod.quantity * prod.precio)}
                            </Card.Text>
                        </div>
                    </Card.Body>
                    <div className="botonesCarrito p-4 d-flex justify-content-between">
                        <Button onClick={() => DisminuirItem(prod.id)} variant="danger" size="lg">
                            Restar Productos
                        </Button>
                        <Button onClick={() => EliminarItem(prod.id)} variant="dark" size="lg">
                            Eliminar Productos
                        </Button>
                        <Button onClick={() => AumentarItem(prod.id)} variant="primary" size="lg">
                            Sumar Productos
                        </Button>
                    </div>
                </Card>
            )}
            <Card style={{ margin: '10px', }}>
                <Card.Header as="h1">Resumen de Compra</Card.Header>
                <Card.Body>
                    <Card.Title>Variedad de Productos: {Carrito.length}</Card.Title>
                    <Card.Text className="fs-4 fw-bold text-success">
                        TOTAL: $ {totalCarrito}
                    </Card.Text>
                    <Button variant="success" className="w-100" as={Link} to="/carrito/usuario">Finalizar Compra</Button>
                    <Button onClick={VaciarCart} variant="dark" className="w-100 mt-2" >Vaciar Carrito</Button>
                    <Button as={Link} to={"/"} className='w-100 mt-2' variant="outline-primary">
                        Seguir Comprando</Button>
                </Card.Body>
            </Card>
        </div>

    )

}
export default CartDetail