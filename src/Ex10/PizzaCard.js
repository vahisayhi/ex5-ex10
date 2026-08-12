import {Card} from "react-bootstrap";


export default function PizzaCard({ pizza }) {
    return (
        <div>
            <div>
                <Card>
                    <Card.Img src={pizza.image} />
                    <Card.Body>
                        <Card.Title>{pizza.name}</Card.Title>
                        <Card.Text>
                            <span className="text-decoration-line-through text-secondary">{pizza.oldPrice.toFixed(2)}</span>
                            <span className="text-warning fw-bold" style={{ color: 'gold', fontSize: '1.25rem' }}>${pizza.newPrice.toFixed(2)}</span>
                        </Card.Text>
                        <button className="btn btn-dark w-100"> Buy </button>
                    </Card.Body>
                </Card>
            </div>

        </div>
    )
}