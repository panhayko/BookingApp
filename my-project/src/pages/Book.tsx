import { useState, useEffect } from "react";
import { Col, Row, Pagination, Form, Spinner, Alert } from "react-bootstrap";
import { StoreItem } from "../components/Storeitem";

const ITEMS_PER_PAGE = 6;

interface OpenLibraryDoc {
    key: string;
    title: string;
    author_name?: string[];
    cover_i?: number;
}

interface BookItem {
    id: number;
    name: string;
    author: string;
    price: number;
    imgUrl: string;
}

export function Book() {
    const [books, setBooks] = useState<BookItem[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    const [searchQuery, setSearchQuery] = useState("");
    const [currentPage, setCurrentPage] = useState(1);

    useEffect(() => {
        async function fetchBooks() {
            try {
                const baseUrl = "https://openlibrary.org";
                const endpoint = "/search.json?q=programming&limit=24";
                const response = await fetch(baseUrl + endpoint);

                if (!response.ok) {
                    throw new Error("No error from api");
                }

                const data = await response.json();

                const coverBase = "https://covers" + ".openlibrary.org/b/id/";
                const fallbackImg = "https://placehold.co" + "/300x400?text=No+Cover";

                const formattedBooks: BookItem[] = data.docs.map(
                    (doc: OpenLibraryDoc, index: number) => ({
                        id: index + 1,
                        name: doc.title,
                        author: doc.author_name ? doc.author_name[0] : "Unknown Author",
                        price: Number((((index % 10) + 1) * 5.99).toFixed(2)),
                        imgUrl: doc.cover_i
                            ? coverBase + doc.cover_i + "-M.jpg"
                            : fallbackImg,
                    })
                );

                setBooks(formattedBooks);
            } catch (err) {
                setError((err as Error).message);
            } finally {
                setLoading(false);
            }
        }

        fetchBooks();
    }, []);

    const filteredItems = books.filter((item) => {
        const keywords = searchQuery.trim().toLowerCase().split(/\s+/).filter(Boolean);
        if (keywords.length === 0) return true;

        const targetText = `${item.name} ${item.author ?? ""}`.toLowerCase();
        return keywords.every((word) => targetText.includes(word));
    });

    useEffect(() => {
        setCurrentPage(1);
    }, [searchQuery]);

    const totalPages = Math.max(1, Math.ceil(filteredItems.length / ITEMS_PER_PAGE));
    const safeCurrentPage = Math.min(currentPage, totalPages);
    const startIndex = (safeCurrentPage - 1) * ITEMS_PER_PAGE;
    const paginatedItems = filteredItems.slice(
        startIndex,
        startIndex + ITEMS_PER_PAGE
    );

    const handlePageChange = (page: number) => {
        setCurrentPage(page);
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    return (
        <>
            <h1 className="mb-3">Books</h1>

            <Form.Control
                type="text"
                placeholder="Search books..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="mb-4"
                style={{ maxWidth: "420px" }}
            />

            {loading ? (
                <div className="d-flex align-items-center gap-2 my-4">
                    <Spinner animation="border" size="sm" />
                    <span>Loading books...</span>
                </div>
            ) : error ? (
                <Alert variant="danger">{error}</Alert>
            ) : paginatedItems.length === 0 ? (
                <p className="text-muted">No books found matching "{searchQuery}".</p>
            ) : (
                <Row xs={1} md={2} lg={3} className="g-3">
                    {paginatedItems.map((item) => (
                        <Col key={item.id}>
                            <StoreItem {...item} />
                        </Col>
                    ))}
                </Row>
            )}

            {!loading && !error && totalPages > 1 && (
                <div className="d-flex justify-content-center mt-4">
                    <Pagination>
                        <Pagination.Prev
                            disabled={safeCurrentPage === 1}
                            onClick={() => handlePageChange(safeCurrentPage - 1)}
                        >
                            &lt; Prev
                        </Pagination.Prev>

                        {Array.from({ length: totalPages }, (_, index) => {
                            const pageNumber = index + 1;
                            return (
                                <Pagination.Item
                                    key={pageNumber}
                                    active={pageNumber === safeCurrentPage}
                                    onClick={() => handlePageChange(pageNumber)}
                                >
                                    {pageNumber}
                                </Pagination.Item>
                            );
                        })}

                        <Pagination.Next
                            disabled={safeCurrentPage === totalPages}
                            onClick={() => handlePageChange(safeCurrentPage + 1)}
                        >
                            Next &gt;
                        </Pagination.Next>
                    </Pagination>
                </div>
            )}
        </>
    );
}
