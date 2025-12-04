import { useContext } from 'react';
import CartContext from '../context/CartContext';
import Button from 'react-bootstrap/Button'
import { Link } from 'react-router';

function SumarAlCarrito({ producto }) {
    const { AgregarAlCarrito } = useContext(CartContext)
    const AñadirAlCarrito = () => {
        const ProductoConCantidad = { ...producto, quantity: 1 }
        AgregarAlCarrito(ProductoConCantidad)
        return Swal.fire({
            title: "Producto Añadido!",
            icon: "success",
            draggable: true
        });
    }
    return (

        <Button className='mt-1' variant="primary" onClick={AñadirAlCarrito} >
            Agregar al Carrito
        </Button>)
}
export default SumarAlCarrito