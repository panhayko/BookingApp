import { Link } from "react-router-dom";
import { Badge, Button, Card, Col, Container, Row } from "react-bootstrap";

export function Home() {
    return (
        <Container className="py-5">
            <Card className="border-0 shadow-sm bg-light mb-5">
                <Card.Body className="p-4 p-md-5">
                    <Badge bg="success" className="mb-3">
                        Welcome to Booking App
                    </Badge>
                    <h1 className="display-6 fw-bold mb-3">
                        Discover Stories Worth Reading
                    </h1>
                    <p className="text-muted fs-6 mb-4" style={{ maxWidth: "620px" }}>
                        Explore curated books from favorite authors, check availability,
                        pick your quantity, and add titles to your cart seamlessly.
                    </p>
                    <div className="d-flex flex-wrap gap-2">
                        <Button as={Link as any} to="/book" variant="success" size="lg">
                            Explore Books
                        </Button>
                        <Button
                            as={Link as any}
                            to="/about"
                            variant="outline-secondary"
                            size="lg"
                        >
                            About Us
                        </Button>
                    </div>
                </Card.Body>
            </Card>

            <Row className="g-4">
                <Col md={4}>
                    <Card className="h-100 border-0 shadow-sm">
                        <Card.Body className="p-4">
                            <h2 className="h6 fw-bold mb-2">Curated Catalog</h2>
                            <p className="text-muted small mb-0">
                                Browse titles with clear pricing, stock details, and book
                                descriptions.
                            </p>
                        </Card.Body>
                    </Card>
                </Col>

                <Col md={4}>
                    <Card className="h-100 border-0 shadow-sm">
                        <Card.Body className="p-4">
                            <h2 className="h6 fw-bold mb-2">Smart Suggestions</h2>
                            <p className="text-muted small mb-0">
                                See related picks in You May Also Like tailored around your
                                selected book.
                            </p>
                        </Card.Body>
                    </Card>
                </Col>

                <Col md={4}>
                    <Card className="h-100 border-0 shadow-sm">
                        <Card.Body className="p-4">
                            <h2 className="h6 fw-bold mb-2">Simple Cart Flow</h2>
                            <p className="text-muted small mb-0">
                                Adjust quantities in book detail view and add items to your cart
                                whenever ready.
                            </p>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
}

