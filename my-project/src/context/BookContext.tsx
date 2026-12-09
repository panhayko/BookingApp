import { createContext, useContext, useState, useEffect, type ReactNode } from "react";

interface OpenLibraryDoc {
    key: string;
    title: string;
    author_name?: string[];
    cover_i?: number;
}

export interface BookItem {
    id: number;
    name: string;
    author: string;
    price: number;
    imgUrl: string;
}

interface BookContextType {
    books: BookItem[];
    loading: boolean;
    error: string | null;
}

const BookContext = createContext<BookContextType>({
    books: [],
    loading: true,
    error: null,
});

export function BookProvider({ children }: { children: ReactNode }) {
    const [books, setBooks] = useState<BookItem[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        async function fetchBooks() {
            try {
                const baseUrl = "https://openlibrary.org";
                const endpoint = "/search.json?q=programming&limit=24";
                const response = await fetch(baseUrl + endpoint);

                if (!response.ok) {
                    throw new Error("no data from Api");
                }

                const data = await response.json();

                const coverBase = "https://covers" + ".openlibrary.org/b/id/";
                const fallbackImg = "https://placehold.co" + "/300x400?text=No+Cover";

                const formattedBooks: BookItem[] = data.docs.map(
                    (doc: OpenLibraryDoc, index: number) => ({
                        id: index + 1,
                        name: doc.title,
                        author: doc.author_name ? doc.author_name[0] : "Unknown Author",
                        price: ((index % 10) + 1) * 6000,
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

    return (
        <BookContext.Provider value={{ books, loading, error }}>
            {children}
        </BookContext.Provider>
    );
}

export function useBooks() {
    return useContext(BookContext);
}
