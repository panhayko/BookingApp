
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Badge, Button, Card, Col, Nav, Row } from "react-bootstrap";
import storeItems from "../data/items.json";
import { formatCurrency } from "../utilities/formatCurrency";
import { useShoppingCart } from "../context/ShoppingContext";

type BookItem = {
    id: number;
    name: string;
    author?: string;
    price: number;
    imgUrl: string;
};

export function BookDetail() {
    const { id } = useParams<{ id: string }>();
    const bookId = Number(id);

    const book = (storeItems as BookItem[]).find((item) => item.id === bookId);

    const { addToCart } = useShoppingCart();

    const [selectedQty, setSelectedQty] = useState(1);
    const [activeTab, setActiveTab] = useState<"description" | "details" | "reviews">("description");

    useEffect(() => {
        setSelectedQty(1);
        window.scrollTo({ top: 0, behavior: "smooth" });
    }, [bookId]);

    if (!book) {
        return (
            <div className="py-5 text-center">
                <h2 className="mb-3">Book not found</h2>
                <Button as={Link as any} to="/book" variant="primary">
                    Back to Books
                </Button>
            </div>
        );
    }

    const currentAuthor = book.author?.trim().toLowerCase();

    const relatedBooks = (storeItems as BookItem[])
        .filter(
            (item) =>
                item.id !== book.id &&
                item.author?.trim().toLowerCase() !== currentAuthor
        )
        .slice(0, 3);
    const handleAddToCart = () => {
        if (!book) return;
        addToCart(book.id, selectedQty);
        setSelectedQty(1);
    };

    return (
        <>
            <div className="mb-3 text-muted small">
                <Link to="/" className="text-decoration-none text-muted">
                    Home
                </Link>
                {" / "}
                <Link to="/book" className="text-decoration-none text-muted">
                    Book
                </Link>
                {" / "}
                <span className="text-dark fw-semibold">{book.name}</span>
            </div>

            <Row className="g-4">
                <Col lg={8}>
                    <Card className="border-0 shadow-sm p-3 p-md-4">
                        <Row className="g-4 align-items-start">
                            <Col md={5}>
                                <img
                                    src={book.imgUrl}
                                    alt={book.name}
                                    className="img-fluid rounded w-100"
                                    style={{ maxHeight: "360px", objectFit: "cover" }}
                                />
                            </Col>

                            <Col md={7}>
                                <Badge bg="light" text="dark" className="border mb-2">
                                    Book Detail
                                </Badge>

                                <h2 className="fw-bold mb-1">{book.name}</h2>
                                {book.author && (
                                    <p className="text-muted mb-2">
                                        By <strong>{book.author}</strong>
                                    </p>
                                )}

                                <h4 className="text-primary fw-bold my-3">
                                    {formatCurrency(book.price)}
                                </h4>

                                <p className="text-success small fw-semibold mb-3">
                                    In Stock • Ready to order
                                </p>

                                <div className="d-flex align-items-center gap-2 mb-3">
                                    <span className="small text-muted me-1">Quantity:</span>
                                    <Button
                                        variant="outline-secondary"
                                        size="sm"
                                        onClick={() => setSelectedQty((prev) => Math.max(1, prev - 1))}
                                    >
                                        -
                                    </Button>
                                    <span className="px-2 fw-semibold">{selectedQty}</span>
                                    <Button
                                        variant="outline-secondary"
                                        size="sm"
                                        onClick={() => setSelectedQty((prev) => prev + 1)}
                                    >
                                        +
                                    </Button>
                                </div>

                                <div className="d-flex flex-wrap gap-2">
                                    <Button variant="success" onClick={handleAddToCart}>
                                        + Add to Cart
                                    </Button>

                                    <Button as={Link as any} to="/book" variant="outline-secondary">
                                        Back to Book
                                    </Button>
                                </div>
                            </Col>
                        </Row>

                        <Nav variant="tabs" className="mt-4 pt-2">
                            <Nav.Item>
                                <Nav.Link
                                    active={activeTab === "description"}
                                    onClick={() => setActiveTab("description")}
                                >
                                    Description
                                </Nav.Link>
                            </Nav.Item>
                            <Nav.Item>
                                <Nav.Link
                                    active={activeTab === "details"}
                                    onClick={() => setActiveTab("details")}
                                >
                                    Details
                                </Nav.Link>
                            </Nav.Item>
                            <Nav.Item>
                                <Nav.Link
                                    active={activeTab === "reviews"}
                                    onClick={() => setActiveTab("reviews")}
                                >
                                    Reviews
                                </Nav.Link>
                            </Nav.Item>
                        </Nav>

                        <div className="pt-3 text-muted small">
                            {activeTab === "description" && (
                                <p className="mb-0">
                                    <strong>{book.name}</strong>
                                    {book.author ? ` by ${book.author}` : ""} — available in our
                                    catalog.
                                </p>
                            )}
                            {activeTab === "details" && (
                                <ul className="mb-0 ps-3">
                                    <li>ID: #{book.id}</li>
                                    <li>Title: {book.name}</li>
                                    {book.author && <li>Author: {book.author}</li>}
                                    <li>Price: {formatCurrency(book.price)}</li>
                                </ul>
                            )}
                            {activeTab === "reviews" && (
                                <p className="mb-0">No reviews yet.</p>
                            )}
                        </div>
                    </Card>
                </Col>

                <Col lg={4}>
                    <Card className="border-0 shadow-sm p-3">
                        <h5 className="fw-bold mb-3">You May Also Like</h5>
                        <div className="d-flex flex-column gap-3">
                            {relatedBooks.map((rel) => (
                                <Link
                                    key={rel.id}
                                    to={`/book/${rel.id}`}
                                    className="d-flex align-items-center gap-3 text-decoration-none text-dark border rounded p-2"
                                >
                                    <img
                                        src={rel.imgUrl}
                                        alt={rel.name}
                                        style={{
                                            width: "56px",
                                            height: "72px",
                                            objectFit: "cover",
                                            borderRadius: "4px",
                                        }}
                                    />
                                    <div className="flex-grow-1">
                                        <div className="fw-semibold small">{rel.name}</div>
                                        {rel.author && (
                                            <div className="text-muted" style={{ fontSize: "0.78rem" }}>
                                                {rel.author}
                                            </div>
                                        )}
                                        <div className="text-primary fw-bold small mt-1">
                                            {formatCurrency(rel.price)}
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </Card>
                </Col>
            </Row>
        </>
    );
}