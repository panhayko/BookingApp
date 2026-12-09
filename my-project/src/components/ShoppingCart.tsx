import { useState } from "react";
import { Offcanvas, Stack, Button } from "react-bootstrap";
import { useShoppingCart } from "../context/ShoppingContext";
import { formatCurrency } from "../utilities/formatCurrency";
import { useBooks } from "../context/BookContext";
import { ConfirmOrderModal } from "./ConfirmOrderModal";

export type BookItem = {
    id: string | number;
    name: string;
    author?: string;
    price: number;
    imgUrl: string;
};

type ShoppingCartProps = {
    isOpen: boolean;
};

export function ShoppingCart({ isOpen }: ShoppingCartProps) {
    const { closeCart, cartItems, removeFromCart } = useShoppingCart();
    const { books } = useBooks();
    const [showConfirmModal, setShowConfirmModal] = useState(false);

    const findBookItem = (id: string | number) => {
        return books.find((i) => String(i.id) === String(id));
    };

    const total = cartItems.reduce((sum, cartItem) => {
        const item = findBookItem(cartItem.id);
        return sum + (item?.price || 0) * cartItem.quantity;
    }, 0);

    const handleOpenCheckoutModal = () => {
        closeCart();
        setShowConfirmModal(true);
    };

    return (
        <>
            <Offcanvas show={isOpen} onHide={closeCart} placement="end">
                <Offcanvas.Header closeButton>
                    <Offcanvas.Title>Cart</Offcanvas.Title>
                </Offcanvas.Header>
                <Offcanvas.Body>
                    <Stack gap={3}>
                        {cartItems.length === 0 ? (
                            <div className="text-muted">Cart is empty.</div>
                        ) : (
                            <>
                                {cartItems.map((cartItem) => {
                                    const item = findBookItem(cartItem.id);
                                    if (!item) return null;

                                    return (
                                        <div
                                            key={String(cartItem.id)}
                                            className="d-flex align-items-center justify-content-between gap-2 border-bottom pb-2"
                                        >
                                            <div className="d-flex align-items-center gap-2">
                                                <img
                                                    src={item.imgUrl}
                                                    alt={item.name}
                                                    style={{
                                                        width: "60px",
                                                        height: "75px",
                                                        objectFit: "cover",
                                                        borderRadius: "4px",
                                                    }}
                                                />
                                                <div>
                                                    <div className="fw-semibold small">
                                                        {item.name}{" "}
                                                        {cartItem.quantity > 1 && (
                                                            <span className="text-muted">
                                                                x{cartItem.quantity}
                                                            </span>
                                                        )}
                                                    </div>
                                                    <div className="text-muted small">
                                                        {formatCurrency(item.price)}
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="text-end">
                                                <div className="small fw-semibold mb-1">
                                                    {formatCurrency(item.price * cartItem.quantity)}
                                                </div>
                                                <Button
                                                    variant="outline-danger"
                                                    size="sm"
                                                    onClick={() => removeFromCart(cartItem.id)}
                                                >
                                                    &times;
                                                </Button>
                                            </div>
                                        </div>
                                    );
                                })}

                                <div className="d-flex justify-content-between fw-bold pt-2">
                                    <span>Total</span>
                                    <span>{formatCurrency(total)}</span>
                                </div>

                                <Button
                                    variant="success"
                                    className="w-100 mt-2 fw-semibold"
                                    onClick={handleOpenCheckoutModal}
                                >
                                    Proceed to Checkout
                                </Button>
                            </>
                        )}
                    </Stack>
                </Offcanvas.Body>
            </Offcanvas>

            <ConfirmOrderModal
                show={showConfirmModal}
                onHide={() => setShowConfirmModal(false)}
                totalAmount={total}
            />
        </>
    );
}
