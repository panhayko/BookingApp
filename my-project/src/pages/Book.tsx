import { useState, useEffect } from "react";
import { Col, Row, Pagination, Form } from "react-bootstrap";
import storeItems from "../data/items.json";
import { StoreItem } from "../components/Storeitem";

const ITEMS_PER_PAGE = 6;

export function Book() {
    const [searchQuery, setSearchQuery] = useState("");
    const [currentPage, setCurrentPage] = useState(1);

    const filteredItems = storeItems.filter((item) => {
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

            {paginatedItems.length === 0 ? (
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

            {totalPages > 1 && (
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