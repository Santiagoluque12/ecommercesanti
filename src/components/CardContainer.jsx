import { useContext } from 'react';
import CartContext from '../context/CartContext';
import { Link } from 'react-router';
import CartDetail from './CartDetail';
import Button from 'react-bootstrap/Button';

function CardContainer() {
    const { Carrito, VaciarCart, EliminarItem, DisminuirItem, AumentarItem } = useContext(CartContext)
    if (Carrito.length === 0) {
        return <div className='carritoVacio'>
            <h1 className="text-center mt-5"> El carrito está vacío.</h1>
            <Button as={Link} to={"/"} className='mt-4' variant="outline-success" size="lg">Añadir Productos</Button>
        </div>

    }
    const totalCarrito = Carrito.reduce((acc, prod) => acc + (prod.price * prod.quantity), 0);
    return (
        <CartDetail Carrito={Carrito} totalCarrito={totalCarrito} VaciarCart={VaciarCart} EliminarItem={EliminarItem} DisminuirItem={DisminuirItem} AumentarItem={AumentarItem} />
    )

}
export default CardContainer