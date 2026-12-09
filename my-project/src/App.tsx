import { Routes, Route } from "react-router-dom";
import { Container } from "react-bootstrap";
import { Navbar } from "./components/Navbar";
import { Home } from "./pages/Home";
import { Book } from "./pages/Book";
import { BookDetail } from "./pages/BookDetail";
import { About } from "./pages/About";
import { Login } from "./pages/Login";
import { ShoppingCartProvider } from "./context/ShoppingContext";
import { BookProvider } from "./context/BookContext";
import { Contact } from "./pages/Contact";
import { OrderConfirmation } from "./pages/OrderConfirmation";
import { Checkout } from "./pages/Checkout";

function App() {
    return (
        <BookProvider>
            <ShoppingCartProvider>
                <Navbar />
                <Container className="mb-4">
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/book" element={<Book />} />
                        <Route path="/book/:id" element={<BookDetail />} />
                        <Route path="/about" element={<About />} />
                        <Route path="/login" element={<Login />} />
                        <Route path="/contact" element={<Contact />} />
                        <Route path="/order-confirmation" element={<OrderConfirmation />} />
                        <Route path="/checkout" element={<Checkout />} />
                    </Routes>
                </Container>
            </ShoppingCartProvider>
        </BookProvider>
    );
}

export default App;
