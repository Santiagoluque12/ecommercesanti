import Card from 'react-bootstrap/Card';
import { Container } from 'react-bootstrap';
import { Row } from 'react-bootstrap';
import { Col } from 'react-bootstrap';
import  "../App"
import { useNavigate } from 'react-router';



function ItemList ({items}){
  const navigate = useNavigate()
    return(
        <Container className='mt-4'>
            <Row >
              {items.map(item=>(
                <Col key={item.id} lg={3}>
        <Card className='mb-4'>
        <Card.Img variant="top" src={item.image} className='tamañoimg' />
        <Card.Body>
          <Card.Title>{item.title}</Card.Title>
          <Card.Text>
            {item.descroption}
          </Card.Text>
        </Card.Body>
        <Card.Footer>
          {item.price}
        </Card.Footer>
      <button onClick={()=>{navigate(`/item/${item.id}`)} }>Ver mas</button>
      </Card>
      </Col>))}
      </Row>
      </Container>
              )
}
export default ItemList