import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";

export function Login() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    function handleSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();
        navigate("/");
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
                            required
                        />
                    </div>

                    <button type="submit" className="btn btn-primary w-100">
                        Sign in
                    </button>
                </form>
            </div>
        </div>
    );
}