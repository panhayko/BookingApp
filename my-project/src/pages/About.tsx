import { Link } from "react-router-dom";
import { Badge, Button, Card, Col, Container, Row } from "react-bootstrap";

export function About() {
    return (
        <Container className="py-5">
            <div className="mb-4">
                <Badge bg="secondary" className="mb-2">
                    About Us
                </Badge>
                <h1 className="fw-bold mb-2">About Booking App</h1>
                <p className="text-muted mb-0">
                    Curated Burmese and classic literature, easy browsing, and a smooth
                    reading &amp; ordering experience.
                </p>
            </div>


            <Row className="g-4 mb-5">
                <Col md={6}>
                    <Card className="h-100 border-0 shadow-sm">
                        <Card.Body className="p-4">
                            <h2 className="h5 fw-bold mb-3">Our Story</h2>
                            <p className="text-muted mb-3">
                                Booking App was created to make discovering and ordering
                                favorite books simple, organized, and enjoyable—whether you are
                                browsing by author or exploring new titles.
                            </p>
                            <p className="text-muted mb-0">
                                From beloved story collections to timeless novels, our catalog
                                brings readers closer to the stories they love.
                            </p>
                        </Card.Body>
                    </Card>
                </Col>

                <Col md={6}>
                    <Card className="h-100 border-0 shadow-sm">
                        <Card.Body className="p-4">
                            <h2 className="h5 fw-bold mb-3">What We Offer</h2>
                            <ul className="text-muted mb-0 ps-3">
                                <li className="mb-2">
                                    Detailed book views with pricing, stock status, and
                                    descriptions
                                </li>
                                <li className="mb-2">
                                    Smart recommendations in <strong>You May Also Like</strong>
                                </li>
                                <li>Quick quantity selection and cart management</li>
                            </ul>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>

            <Card className="border-0 bg-light">
                <Card.Body className="p-4 d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3">
                    <div>
                        <h3 className="h6 fw-bold mb-1">Ready to explore our books?</h3>
                        <p className="text-muted small mb-0">
                            Browse the catalog and find your next favorite read.
                        </p>
                    </div>
                    <div className="d-flex gap-2">
                        <Button as={Link as any} to="/book" variant="success">
                            Browse Books
                        </Button>
                        <Button as={Link as any} to="/" variant="outline-secondary">
                            Back to Home
                        </Button>
                    </div>
                </Card.Body>

                <Card.Footer className="border-0 bg-light">
                    <div className="text-center">
                        <p className="text-muted small mb-0">
                            &copy; {new Date().getFullYear()} Booking App. All rights reserved.
                        </p>
                    </div>
                </Card.Footer>
            </Card>
        </Container>
    );
}