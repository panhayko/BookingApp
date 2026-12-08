import { type FormEvent, useState } from "react";
import { Link } from "react-router-dom";
import {
    Alert,
    Badge,
    Button,
    Card,
    Col,
    Container,
    Form,
    Row,
} from "react-bootstrap";

export function Contact() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [subject, setSubject] = useState("");
    const [message, setMessage] = useState("");
    const [submitted, setSubmitted] = useState(false);
    const [submitting, setSubmitting] = useState(false);

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        if (!name.trim() || !email.trim() || !message.trim()) return;

        setSubmitting(true);
        setSubmitted(false);

        try {
            const res = await fetch("http://localhost:3001/posts", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    name,
                    email,
                    subject,
                    message,
                }),
            });

            if (!res.ok) {
                alert("Failed to send message");
                return;
            }

            setSubmitted(true);
            setName("");
            setEmail("");
            setSubject("");
            setMessage("");
        } catch (error) {
            console.error("Error:", error);
            alert("Network error");
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <Container className="py-5">
            <div className="mb-4">
                <Badge bg="success" className="mb-2">
                    Contact Us
                </Badge>
                <h1 className="fw-bold mb-2">Get in Touch</h1>
                <p className="text-muted mb-0">
                    Have a question about book availability, orders, or author requests?
                    Send us a message.
                </p>
            </div>

            <Row className="g-4">
                <Col lg={7}>
                    <Card className="border-0 shadow-sm">
                        <Card.Body className="p-4">
                            <h2 className="h5 fw-bold mb-3">Send a Message</h2>

                            {submitted && (
                                <Alert
                                    variant="success"
                                    dismissible
                                    onClose={() => setSubmitted(false)}
                                >
                                    Thank you! Your message has been received.
                                </Alert>
                            )}

                            <Form onSubmit={handleSubmit}>
                                <Row className="g-3">
                                    <Col md={6}>
                                        <Form.Group controlId="contactName">
                                            <Form.Label>Your Name</Form.Label>
                                            <Form.Control
                                                type="text"
                                                placeholder="Enter your name"
                                                value={name}
                                                onChange={(e) => setName(e.target.value)}
                                                required
                                            />
                                        </Form.Group>
                                    </Col>

                                    <Col md={6}>
                                        <Form.Group controlId="contactEmail">
                                            <Form.Label>Email Address</Form.Label>
                                            <Form.Control
                                                type="email"
                                                placeholder="name@example.com"
                                                value={email}
                                                onChange={(e) => setEmail(e.target.value)}
                                                required
                                            />
                                        </Form.Group>
                                    </Col>

                                    <Col xs={12}>
                                        <Form.Group controlId="contactSubject">
                                            <Form.Label>Subject</Form.Label>
                                            <Form.Control
                                                type="text"
                                                placeholder="Book inquiry, order question, etc."
                                                value={subject}
                                                onChange={(e) => setSubject(e.target.value)}
                                            />
                                        </Form.Group>
                                    </Col>

                                    <Col xs={12}>
                                        <Form.Group controlId="contactMessage">
                                            <Form.Label>Message</Form.Label>
                                            <Form.Control
                                                as="textarea"
                                                rows={4}
                                                placeholder="Write your message here..."
                                                value={message}
                                                onChange={(e) => setMessage(e.target.value)}
                                                required
                                            />
                                        </Form.Group>
                                    </Col>

                                    <Col xs={12} className="d-flex flex-wrap gap-2 pt-2">
                                        <Button
                                            type="submit"
                                            variant="success"
                                            disabled={submitting}
                                        >
                                            {submitting ? "Sending..." : "Send Message"}
                                        </Button>
                                        <Button
                                            as={Link as any}
                                            to="/book"
                                            variant="outline-secondary"
                                        >
                                            Browse Books
                                        </Button>
                                    </Col>
                                </Row>
                            </Form>
                        </Card.Body>
                    </Card>
                </Col>

                <Col lg={5}>
                    <Card className="border-0 shadow-sm bg-light h-100">
                        <Card.Body className="p-4 d-flex flex-column justify-content-between">
                            <div>
                                <h2 className="h5 fw-bold mb-3">Contact Information</h2>
                                <p className="text-muted small mb-4">
                                    Reach out for book recommendations, order support, or general
                                    feedback about Booking App.
                                </p>

                                <div className="mb-3">
                                    <div className="fw-semibold small text-uppercase text-muted">
                                        Email
                                    </div>
                                    <div>support@bookingapp.local</div>
                                </div>

                                <div className="mb-3">
                                    <div className="fw-semibold small text-uppercase text-muted">
                                        Phone
                                    </div>
                                    <div>+95 755020651</div>
                                </div>

                                <div>
                                    <div className="fw-semibold small text-uppercase text-muted">
                                        Hours
                                    </div>
                                    <div>Mon – Fri, 9:00 AM – 5:00 PM</div>
                                </div>
                            </div>

                            <div className="pt-4 mt-4 border-top">
                                <Link
                                    to="/about"
                                    className="text-decoration-none small fw-semibold"
                                >
                                    Learn more about Booking App →
                                </Link>
                            </div>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
}