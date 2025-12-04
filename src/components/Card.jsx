import { useNavigate } from "react-router"
import { useContext } from "react"
import CartContext from "../context/CartContext"

function CardWidget() {
    const navigate = useNavigate()
    const { cantidadProductos } = useContext(CartContext)
    const numeroProductos = cantidadProductos()
    return (
        <>
            <button onClick={() => { navigate(`/productos/carrito`) }} className="boton">
                <ion-icon name="cart"></ion-icon>
                {numeroProductos}
            </button>
            <button className="boton" onClick={() => { navigate(`/carrito/usuario`) }}>
                <ion-icon name="person">
                </ion-icon>
            </button>
        </>
    )
}
export default CardWidget