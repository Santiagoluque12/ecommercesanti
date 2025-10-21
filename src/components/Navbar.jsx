import App from "../App"
import CardWidget from'./CardWidget'

function Navbar () {
    return (
        <>
        <h1>Black Jack</h1>
        <h2>Categorias</h2>
        <div>
        <button>Maquinas</button>
        <button>Patilleras</button>
        <button>Afeitadoras</button>
        <button>Tijeras</button>
        <CardWidget/>
        </div>
        </>
    )

}
export default Navbar
