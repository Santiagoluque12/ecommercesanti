import { useState, useEffect, useContext } from "react";
import Itemlist from "./ItemList.jsx";
import { conseguirProductos, obtenerProductosPorCategoria } from "../firebase/bd.js";
import { useParams } from "react-router";


function ItemListContainer({ }) {
    const { categoryId } = useParams()
    const [items, setItems] = useState([]);
    useEffect(() => {
        categoryId ? obtenerProductosPorCategoria(categoryId, setItems)
            : conseguirProductos(setItems)
    }, [categoryId]);
    return (
        <Itemlist items={items} />
    );
}

export default ItemListContainer;
