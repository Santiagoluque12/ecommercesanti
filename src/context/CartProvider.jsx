import CartContext from "./CartContext";
import { useState } from "react";

function CartProvider({ children }) {
    const [Carrito, setCarrito] = useState([])

    const cantidadProductos = () => Carrito.reduce((acc, currentItem) => acc + currentItem.quantity, 0);

    const EnelCarrito = (id) => Carrito.some(item => item.id === id);

    const EliminarItem = (productId) => {
        setCarrito(prevCarrito =>
            prevCarrito.filter(item => item.id !== productId)
        );
    };

    const DisminuirItem = (productId) => {
        setCarrito(prevCarrito => {
            return prevCarrito.map(item => {
                if (item.id === productId && item.quantity > 1) {
                    return { ...item, quantity: item.quantity - 1 };
                }
                return item;
            }).filter(item => item.quantity > 0);
        });
    }

    const AumentarItem = (productId) => {
        setCarrito(prevCarrito => {
            return prevCarrito.map(item => {
                if (item.id === productId) {
                    return { ...item, quantity: item.quantity + 1 };
                }
                return item;
            })
        })
    };

    const VaciarCart = () => {
        setCarrito([]);
    };

    const AgregarAlCarrito = (productoAñadir) => {

        const productoLimpio = {
            ...productoAñadir,
            price: Number(productoAñadir.precio),
            quantity: Number(productoAñadir.quantity) || 1
        };

        if (EnelCarrito(productoAñadir.id)) {
            setCarrito(Carrito.map((item) => {
                if (item.id === productoAñadir.id) {
                    return {
                        ...item,
                        quantity: item.quantity + productoLimpio.quantity
                    };
                }
                return item;
            }));
        } else {
            setCarrito([...Carrito, productoLimpio]);
        }
    };

    const totalCarrito = () => {
        return Carrito.reduce((acc, prod) => {
            const precioNumerico = parseFloat(prod.precio) || 0;
            return acc + (prod.quantity * precioNumerico);
        }, 0);
    };

    const Value = {
        cantidadProductos,
        AgregarAlCarrito,
        Carrito,
        EliminarItem,
        VaciarCart,
        DisminuirItem,
        AumentarItem,
        totalCarrito
    }

    return (
        <CartContext.Provider value={Value}>
            {children}
        </CartContext.Provider>
    )
}
export default CartProvider