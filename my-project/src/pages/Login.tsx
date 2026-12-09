import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";

export function Login() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const navigate = useNavigate();

    async function handleSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            const baseUrl = "https://dummyjson.com";
            const endpoint = "/auth/login";

            const response = await fetch(baseUrl + endpoint, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    username: username.trim(),
                    password: password,
                }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "wrong");
            }


            localStorage.setItem("user", JSON.stringify(data));
            navigate("/");
        } catch (err) {
            setError((err as Error).message);
        } finally {
            setLoading(false);
        }
    }

    return (
        <div
            className="container d-flex justify-content-center align-items-center"
            style={{ minHeight: "calc(100vh - 100px)" }}
        >
            <div className="w-100">
                <form
                    onSubmit={handleSubmit}
                    className="col-lg-4 col-md-6 col-sm-8 col-11 mx-auto border rounded-3 p-4 shadow-sm bg-white"
                >
                    <h4 className="text-center mb-4">Login</h4>

                    {error && (
                        <div className="alert alert-danger py-2 small" role="alert">
                            {error}
                        </div>
                    )}

                    <div className="mb-3">
                        <label htmlFor="login-username" className="form-label">
                            Username
                        </label>
                        <input
                            id="login-username"
                            type="text"
                            className="form-control"
                            placeholder="Enter username"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            disabled={loading}
                            required
                        />
                    </div>

                    <div className="mb-4">
                        <label htmlFor="login-password" className="form-label">
                            Password
                        </label>
                        <input
                            id="login-password"
                            type="password"
                            className="form-control"
                            placeholder="Enter password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            disabled={loading}
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        className="btn btn-primary w-100"
                        disabled={loading}
                    >
                        {loading ? "Signing in..." : "Sign in"}
                    </button>


                </form>
            </div>
        </div>
    );
}
