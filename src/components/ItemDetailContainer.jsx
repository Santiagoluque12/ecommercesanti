import { useEffect, useState } from "react"
import { useParams } from "react-router";
import ItemDetail from "./ItemDetail";
import { obtenerUnSoloProducto } from "../firebase/bd";


function ItemDetailContainer() {
    const [producto, setProducto] = useState([])
    const { id } = useParams()
    useEffect(() => {
        obtenerUnSoloProducto(id, setProducto)

    }, [id])

    return (
        <ItemDetail producto={producto} />
    )
}
export default ItemDetailContainer;