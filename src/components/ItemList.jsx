import { Container } from 'react-bootstrap';
import { Row } from 'react-bootstrap';
import Item from "./Item"


function Itemlist({ items }) {
    return (
        <Container >
            <Row >{items.map(item => <Item item={item} key={item.id} />
            )}
            </Row>
        </Container>
    )
}
export default Itemlist 