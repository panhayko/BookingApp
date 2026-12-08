import { useNavigate } from "react-router-dom";
import { Button, Modal } from "react-bootstrap";

interface ConfirmOrderModalProps {
    show: boolean;
    onHide: () => void;
    totalAmount: number;
}

export function ConfirmOrderModal({
    show,
    onHide,
    totalAmount,
}: ConfirmOrderModalProps) {
    const navigate = useNavigate();

    const handleNext = () => {
        onHide();
        navigate("/checkout");
    };

    return (
        <Modal show={show} onHide={onHide} centered size="sm">
            <div className="bg-primary text-white text-center py-4 px-3 rounded-top">
                <div
                    className="rounded-circle border border-2 border-white d-inline-flex align-items-center justify-content-center fw-bold fs-4"
                    style={{ width: 56, height: 56 }}
                >
                    ?
                </div>
            </div>

            <Modal.Body className="text-center px-4 py-4">
                <h5 className="fw-bold mb-2">Checkout Details</h5>
                <p className="text-muted small mb-3">
                    Proceed to checkout for{" "}
                    <strong>MMK {totalAmount.toLocaleString()}</strong>?
                </p>

                <div className="d-flex justify-content-center gap-2 pt-1">
                    <Button variant="primary" className="px-4" onClick={handleNext}>
                        Next
                    </Button>
                    <Button variant="danger" className="px-4" onClick={onHide}>
                        Previous
                    </Button>
                </div>
            </Modal.Body>
        </Modal>
    );
}