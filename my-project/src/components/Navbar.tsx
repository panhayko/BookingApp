import { Button, Container, Nav, Navbar as NavbarBs } from "react-bootstrap";
import { NavLink } from "react-router-dom";
import { useShoppingCart } from "../context/ShoppingContext";

export function Navbar() {
    const { openCart, cartQuantity } = useShoppingCart();

    return (
        <NavbarBs sticky="top" expand="sm" className="bg-white shadow-sm mb-3">
            <Container className="d-flex align-items-center gap-3">
                <h1 className="booking-title mb-0">Booking App</h1>

                <Nav className="me-auto flex-row gap-2">
                    <Nav.Link to="/" as={NavLink}>
                        Home
                    </Nav.Link>
                    <Nav.Link to="/book" as={NavLink}>
                        Book
                    </Nav.Link>
                    <Nav.Link to="/about" as={NavLink}>
                        About
                    </Nav.Link>
                    <Nav.Link to="/contact" as={NavLink}>
                        Contact
                    </Nav.Link>
                </Nav>

                <div className="d-flex align-items-center gap-3">
                    {cartQuantity > 0 && (
                        <Button
                            onClick={openCart}
                            style={{ width: "3rem", height: "3rem", position: "relative" }}
                            variant="outline-primary"
                            className="rounded-circle"
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 576 512"
                                fill="currentColor"
                                width="1.5rem"
                                height="1.5rem"
                            >
                                <path d="M96 0C60.7 0 32 28.7 32 64V416c0 35.3 28.7 64 64 64H480c35.3 0 64-28.7 64-64V64c0-35.3-28.7-64-64-64H96zM224 204.8V128c0-17.7 14.3-32 32-32s32 14.3 32 32v76.8h76.8c17.7 0 32 14.3 32 32s-14.3 32-32 32H288v76.8c0 17.7-14.3 32-32 32s-32-14.3-32-32V268.8H147.2c-17.7 0-32-14.3-32-32s14.3-32 32-32H224z" />
                            </svg>
                            <div
                                className="rounded-circle bg-danger d-flex justify-content-center align-items-center"
                                style={{
                                    color: "white",
                                    width: "1.5rem",
                                    height: "1.5rem",
                                    position: "absolute",
                                    bottom: 0,
                                    right: 0,
                                    transform: "translate(25%, 25%)",
                                }}
                            >
                                {cartQuantity}
                            </div>
                        </Button>
                    )}

                    <Nav.Link to="/login" as={NavLink}>
                        Login
                    </Nav.Link>
                </div>
            </Container>
        </NavbarBs>
    );
}