import { useState, useEffect } from "react"
import NavBar from "./Navbar";
import { conseguirCategorias } from "../firebase/bd.js";
function NavBarContainer() {
    const [categorias, setCategorias] = useState([])

    useEffect(() => {
        conseguirCategorias()
            .then(categ => setCategorias(categ))
    }, [])
    return (
        <NavBar categorias={categorias} />
    )

}
export default NavBarContainer

