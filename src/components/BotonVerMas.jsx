import Button from 'react-bootstrap/Button'
import { Link } from 'react-router'

function BotonVerMas() {
    return (
        <Button className='mt-1' variant="secondary" as={Link} to={"/"}>
            Ver mas productos
        </Button>)
}
export default BotonVerMas