import { Button, Card, Col, Row } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { formatCurrency } from "../utilities/formatCurrency";
import { useShoppingCart } from "../context/ShoppingContext";

type StoreItemProps = {
    id: number;
    name: string;
    author?: string;
    price: number;
    imgUrl: string;
};

export function StoreItem({ id, name, author, price, imgUrl }: StoreItemProps) {
    const navigate = useNavigate();
    const { getItemQuantity, increaseCartQuantity } = useShoppingCart();
    const quantity = getItemQuantity(id);

    const handleAddToCartAndGoDetail = () => {
        increaseCartQuantity(id);
        navigate(`/book/${id}`);
    };

    const goToDetail = () => navigate(`/book/${id}`);

    return (
        <Card className="h-100 w-100 shadow-sm overflow-hidden">
            <Row className="g-0 h-100 align-items-stretch">
                <Col xs={4} sm={5}>
                    <div
                        className="w-100 h-100 bg-light p-2 d-flex align-items-center justify-content-center"
                        style={{ height: "180px", cursor: "pointer" }}
                        onClick={goToDetail}
                    >
                        <Card.Img
                            src={imgUrl}
                            alt={name}
                            className="w-100 h-100 rounded-0"
                            style={{ objectFit: "contain" }}
                        />
                    </div>
                </Col>
                <Col xs={8} sm={7}>
                    <Card.Body className="d-flex flex-column h-100 p-3">
                        <Card.Title
                            className="fs-6 fw-bold mb-1"
                            style={{ cursor: "pointer" }}
                            onClick={goToDetail}
                        >
                            {name}
                        </Card.Title>
                        {author && <div className="text-muted small mb-2">{author}</div>}
                        <div className="fw-bold text-primary mb-3">
                            {formatCurrency(price)}
                        </div>
                        <div className="mt-auto">
                            <Button
                                variant="success"
                                size="sm"
                                className="w-100"
                                onClick={handleAddToCartAndGoDetail}
                            >
                                + Add to Cart{quantity > 0 && ` (${quantity})`}
                            </Button>
                        </div>
                    </Card.Body>
                </Col>
            </Row>
        </Card>
    );
}