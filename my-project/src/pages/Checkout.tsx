import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { Alert, Button, Card, Col, Container, Form, ListGroup, Row } from "react-bootstrap";
import { useShoppingCart } from "../context/ShoppingContext";
import { formatCurrency } from "../utilities/formatCurrency";
import storeItems from "../data/items.json";

type BookItem = {
    id: number;
    name: string;
    author?: string;
    price: number;
    imgUrl: string;
};

export function Checkout() {
    const navigate = useNavigate();
    const { cartItems, clearCart } = useShoppingCart();

    const [fullName, setFullName] = useState("");
    const [phone, setPhone] = useState("");
    const [address, setAddress] = useState("");
    const [paymentMethod, setPaymentMethod] = useState("Cash on Delivery");
    const [submitting, setSubmitting] = useState(false);
    const [errorMsg, setErrorMsg] = useState("");

    const detailedCartItems = cartItems.map((cartItem) => {
        const item = (storeItems as BookItem[]).find((i) => i.id === cartItem.id);
        return {
            id: cartItem.id,
            name: item?.name ?? `Book #${cartItem.id}`,
            price: item?.price ?? 0,
            quantity: cartItem.quantity,
        };
    });

    const totalAmount = detailedCartItems.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    const handlePlaceOrder = async (e: FormEvent) => {
        e.preventDefault();

        if (detailedCartItems.length === 0) {
            setErrorMsg("Your cart is empty.");
            return;
        }

        if (!fullName.trim() || !phone.trim() || !address.trim()) {
            setErrorMsg("Please fill in your name, phone number, and delivery address.");
            return;
        }

        setErrorMsg("");
        setSubmitting(true);

        try {
            const res = await fetch("http://localhost:3001/orders", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    customer: {
                        fullName: fullName.trim(),
                        phone: phone.trim(),
                        address: address.trim(),
                    },
                    paymentMethod,
                    items: detailedCartItems,
                    totalAmount,
                    status: "Confirmed",
                    createdAt: new Date().toISOString(),
                }),
            });

            if (!res.ok) {
                setErrorMsg("Failed to submit order.");
                return;
            }

            const savedOrder = await res.json();
            clearCart();
            navigate("/order-confirmation", { state: { order: savedOrder } });
        } catch (error) {
            console.error("Order submit error:", error);
            setErrorMsg("Network error! Please check json-server on port 3001.");
        } finally {
            setSubmitting(false);
        }
    };

    if (detailedCartItems.length === 0) {
        return (
            <Container className="py-5 text-center">
                <h4>Your cart is empty</h4>
                <p className="text-muted">Please add items before checking out.</p>
                <Button variant="primary" onClick={() => navigate("/")}>
                    Back to Store
                </Button>
            </Container>
        );
    }

    return (
        <Container className="py-4">
            <h3 className="fw-bold mb-4">Customer Information &amp; Checkout</h3>

            <Row className="g-4">
                <Col md={7}>
                    <Card className="shadow-sm border-0">
                        <Card.Body className="p-4">
                            <h5 className="fw-semibold mb-3">Delivery &amp; Payment Details</h5>

                            {errorMsg && (
                                <Alert variant="danger" className="py-2 small">
                                    {errorMsg}
                                </Alert>
                            )}

                            <Form onSubmit={handlePlaceOrder}>
                                <Form.Group className="mb-3" controlId="checkoutFullName">
                                    <Form.Label className="fw-semibold small">Full Name</Form.Label>
                                    <Form.Control
                                        type="text"
                                        placeholder="Enter your full name"
                                        value={fullName}
                                        onChange={(e) => setFullName(e.target.value)}
                                        disabled={submitting}
                                    />
                                </Form.Group>

                                <Form.Group className="mb-3" controlId="checkoutPhone">
                                    <Form.Label className="fw-semibold small">Phone Number</Form.Label>
                                    <Form.Control
                                        type="tel"
                                        placeholder="09xxxxxxxxx"
                                        value={phone}
                                        onChange={(e) => setPhone(e.target.value)}
                                        disabled={submitting}
                                    />
                                </Form.Group>

                                <Form.Group className="mb-3" controlId="checkoutAddress">
                                    <Form.Label className="fw-semibold small">Delivery Address</Form.Label>
                                    <Form.Control
                                        as="textarea"
                                        rows={3}
                                        placeholder="Street, Township, City..."
                                        value={address}
                                        onChange={(e) => setAddress(e.target.value)}
                                        disabled={submitting}
                                    />
                                </Form.Group>

                                <Form.Group className="mb-4" controlId="checkoutPayment">
                                    <Form.Label className="fw-semibold small">Payment Method</Form.Label>
                                    <div className="d-flex flex-column gap-2 border rounded p-3 bg-light">
                                        {["Cash on Delivery", "KBZPay", "WavePay", "AYA Pay"].map((method) => (
                                            <Form.Check
                                                key={method}
                                                type="radio"
                                                id={`payment-${method}`}
                                                name="paymentMethod"
                                                label={method}
                                                value={method}
                                                checked={paymentMethod === method}
                                                onChange={(e) => setPaymentMethod(e.target.value)}
                                                disabled={submitting}
                                            />
                                        ))}
                                    </div>
                                </Form.Group>

                                <div className="d-flex gap-2">
                                    <Button
                                        type="button"
                                        variant="outline-secondary"
                                        onClick={() => navigate(-1)}
                                        disabled={submitting}
                                    >
                                        Back
                                    </Button>
                                    <Button
                                        type="submit"
                                        variant="success"
                                        className="px-4 fw-semibold"
                                        disabled={submitting}
                                    >
                                        {submitting ? "Placing Order..." : "Confirm & Place Order"}
                                    </Button>
                                </div>
                            </Form>
                        </Card.Body>
                    </Card>
                </Col>

                <Col md={5}>
                    <Card className="shadow-sm border-0">
                        <Card.Body className="p-4">
                            <h5 className="fw-semibold mb-3">Order Summary</h5>
                            <ListGroup variant="flush" className="mb-3">
                                {detailedCartItems.map((item) => (
                                    <ListGroup.Item
                                        key={item.id}
                                        className="d-flex justify-content-between align-items-center px-0"
                                    >
                                        <div>
                                            <div className="fw-semibold small">{item.name}</div>
                                            <small className="text-muted">Qty: {item.quantity}</small>
                                        </div>
                                        <span className="small fw-semibold">
                                            {formatCurrency(item.price * item.quantity)}
                                        </span>
                                    </ListGroup.Item>
                                ))}
                            </ListGroup>

                            <div className="d-flex justify-content-between border-top pt-3 fw-bold">
                                <span>Total</span>
                                <span className="text-primary">{formatCurrency(totalAmount)}</span>
                            </div>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
}