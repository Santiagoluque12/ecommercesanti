import { useContext } from 'react';
import CartContext from '../context/CartContext';
import { createOrder } from '../firebase/bd';
import { serverTimestamp } from 'firebase/firestore';
import CheckOutDetail from './CheckOutDetail';
import { useNavigate } from 'react-router';



function CheckOutContainer() {
    const navigate = useNavigate()
    const { totalCarrito, cantidadProductos, VaciarCart } = useContext(CartContext)
    const handleSumit = async (e) => {
        e.preventDefault()
        const form = e.target
        const email = form.Email.value
        const nombre = form.Nombre.value
        const telefono = form.Telefono.value

        let order = {
            buyer: { email, nombre, telefono },
            total: totalCarrito(),
            items: cantidadProductos(),
            data: serverTimestamp(),
        }
        const orderId = await createOrder(order)
        if (orderId) {
            navigate("/")
            VaciarCart()
            return (Swal.fire({
                title: "Tu compra ha sido exitosa!",
                icon: "success",
                text: `El id de tu orden es:${orderId}`,
                draggable: true
            }))
        }

    }
    return (
        <CheckOutDetail
            handleSumit={handleSumit}
            totalAPagar={totalCarrito()}
            productos={cantidadProductos()}
        />

    )

}
export default CheckOutContainer