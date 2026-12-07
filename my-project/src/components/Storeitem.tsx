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
        <Card
            className="w-100 shadow-sm overflow-hidden"
            style={{ height: "190px" }}
        >
            <Row className="g-0 h-100">
                <Col xs={4} sm={5} className="h-100">
                    <div
                        className="w-100 h-100 bg-light p-2 d-flex align-items-center justify-content-center"
                        style={{ cursor: "pointer" }}
                        onClick={goToDetail}
                    >
                        <img
                            src={imgUrl}
                            alt={name}
                            style={{
                                maxWidth: "100%",
                                maxHeight: "100%",
                                objectFit: "contain",
                            }}
                        />
                    </div>
                </Col>
                <Col xs={8} sm={7} className="h-100 d-flex">
                    <Card.Body className="d-flex flex-column justify-content-between w-100 p-3">
                        <div>
                            <Card.Title
                                className="fs-6 fw-bold mb-1"
                                style={{
                                    cursor: "pointer",
                                    display: "-webkit-box",
                                    WebkitLineClamp: 2,
                                    WebkitBoxOrient: "vertical",
                                    overflow: "hidden",
                                    minHeight: "2.4em",
                                }}
                                onClick={goToDetail}
                            >
                                {name}
                            </Card.Title>
                            <div className="text-muted small mb-1 text-truncate">
                                {author || "\u00A0"}
                            </div>
                            <div className="fw-bold text-primary">
                                {formatCurrency(price)}
                            </div>
                        </div>

                        <Button
                            variant="success"
                            size="sm"
                            className="w-100"
                            onClick={handleAddToCartAndGoDetail}
                        >
                            + Add to Cart{quantity > 0 && ` (${quantity})`}
                        </Button>
                    </Card.Body>
                </Col>
            </Row>
        </Card>
    );
}
