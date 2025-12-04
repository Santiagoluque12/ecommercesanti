import Card from 'react-bootstrap/Card';
import SumarAlCarrito from './AñadirAlCarrito.jsx';
import BotonVerMas from './BotonVerMas.jsx';

function ItemDetail({ producto }) {
    return (
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Card border='dark' className='mt-5' style={{ width: '40rem' }}>
                <h1>{producto.categorias}</h1>
                <Card.Img variant="top" src={producto.imagen} />
                <Card.Body>
                    <h1>{producto.nombre}</h1>
                    <Card.Text>{producto.descripcion}</Card.Text>
                    <Card.Title>${producto.precio}</Card.Title>
                </Card.Body>
                <SumarAlCarrito producto={producto} />
                <BotonVerMas />
            </Card>
        </div>
    )
}
export default ItemDetail