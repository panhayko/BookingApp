import { useLocation, useNavigate } from "react-router-dom";
import { Alert, Badge, Button, Card, Col, Container, ListGroup, Row } from "react-bootstrap";
import { formatCurrency } from "../utilities/formatCurrency";

interface OrderedItem {
    id: number | string;
    name: string;
    price: number;
    quantity: number;
}

interface SavedOrder {
    id?: number | string;
    customer?: {
        fullName: string;
        phone: string;
        address: string;
    };
    paymentMethod?: string;
    items: OrderedItem[];
    totalAmount: number;
    status?: string;
    createdAt?: string;
}

export function OrderConfirmation() {
    const location = useLocation();
    const navigate = useNavigate();

    const order = (location.state as { order?: SavedOrder } | null)?.order;

    if (!order) {
        return (
            <Container className="py-5 text-center">
                <Alert variant="warning" className="d-inline-block px-4">
                    No checkout details found. Please place an order first.
                </Alert>
                <div className="mt-3">
                    <Button variant="primary" onClick={() => navigate("/")}>
                        Back to Store
                    </Button>
                </div>
            </Container>
        );
    }

    return (
        <Container className="py-4" style={{ maxWidth: "760px" }}>
            <Card className="shadow-sm border-0">
                <Card.Body className="p-4 p-md-5">
                    {/* Header & Status */}
                    <div className="text-center mb-4">
                        <div
                            className="rounded-circle bg-success text-white d-inline-flex align-items-center justify-content-center mb-3 fs-4 fw-bold"
                            style={{ width: 56, height: 56 }}
                        >
                            ✓
                        </div>
                        <h3 className="fw-bold mb-1">Order Confirmed!</h3>
                        <p className="text-muted small mb-2">
                            Thank you for your order. Below are your checkout details.
                        </p>
                        {order.id && (
                            <Badge bg="light" text="dark" className="border px-3 py-2">
                                Order ID: #{order.id}
                            </Badge>
                        )}
                    </div>

                    <hr />

                    {/* Customer & Order Meta Details */}
                    <Row className="g-3 mb-4 small">
                        <Col md={6}>
                            <h6 className="fw-bold text-uppercase text-muted mb-2" style={{ fontSize: "0.75rem" }}>
                                Customer Information
                            </h6>
                            <div className="mb-1">
                                <strong>Name:</strong> {order.customer?.fullName || "-"}
                            </div>
                            <div className="mb-1">
                                <strong>Phone:</strong> {order.customer?.phone || "-"}
                            </div>
                            <div>
                                <strong>Address:</strong> {order.customer?.address || "-"}
                            </div>
                        </Col>

                        <Col md={6} className="text-md-end">
                            <h6 className="fw-bold text-uppercase text-muted mb-2" style={{ fontSize: "0.75rem" }}>
                                Order Info
                            </h6>
                            <div className="mb-1">
                                <strong>Status:</strong>{" "}
                                <Badge bg="success">{order.status || "Confirmed"}</Badge>
                            </div>
                            <div className="mb-1">
                                <strong>Payment:</strong>{" "}
                                <Badge bg="primary">{order.paymentMethod || ""}</Badge>
                            </div>
                            <div>
                                <strong>Date:</strong>{" "}
                                {order.createdAt
                                    ? new Date(order.createdAt).toLocaleString()
                                    : new Date().toLocaleString()}
                            </div>
                        </Col>
                    </Row>

                    {/* Ordered Items List */}
                    <h6 className="fw-bold text-uppercase text-muted mb-2" style={{ fontSize: "0.75rem" }}>
                        Ordered Items
                    </h6>
                    <ListGroup variant="flush" className="border rounded mb-3">
                        {order.items.map((item) => (
                            <ListGroup.Item
                                key={item.id}
                                className="d-flex justify-content-between align-items-center py-3"
                            >
                                <div>
                                    <div className="fw-semibold small">{item.name}</div>
                                    <small className="text-muted">
                                        {formatCurrency(item.price)} &times; {item.quantity}
                                    </small>
                                </div>
                                <span className="fw-semibold small">
                                    {formatCurrency(item.price * item.quantity)}
                                </span>
                            </ListGroup.Item>
                        ))}
                    </ListGroup>

                    {/* Total */}
                    <div className="d-flex justify-content-between align-items-center bg-light p-3 rounded mb-4">
                        <span className="fw-bold">Total Paid / Payable</span>
                        <span className="fw-bold fs-5 text-primary">
                            {formatCurrency(order.totalAmount)}
                        </span>
                    </div>

                    <div className="text-center">
                        <Button variant="primary" className="px-4" onClick={() => navigate("/")}>
                            Continue Shopping
                        </Button>
                    </div>
                </Card.Body>
            </Card>
        </Container>
    );
}