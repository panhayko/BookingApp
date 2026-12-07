import { Routes, Route } from "react-router-dom";
import { Container } from "react-bootstrap";
import { Navbar } from "./components/Navbar";
import { Home } from "./pages/Home";
import { Book } from "./pages/Book";
import { BookDetail } from "./pages/BookDetail"
import { About } from "./pages/About";
import { Login } from "./pages/Login";
import { ShoppingCartProvider } from "./context/ShoppingContext";
import { Contact } from "./pages/Contact"

function App() {
    return (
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
                </Routes>
            </Container>
        </ShoppingCartProvider>
    );
}

export default App;

