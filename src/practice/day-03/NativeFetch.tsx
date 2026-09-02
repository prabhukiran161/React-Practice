import { useState, useContext, type SubmitEvent } from "react";
import { useNavigate } from "react-router-dom";
import { UserContext } from "../../context/UserContext";

export const NativeFetch = () => {
  const [username, setUsername] = useState("emilys");
  const [password, setPassword] = useState("emilyspass");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const userContext = useContext(UserContext);
  if (!userContext) {
    throw new Error("NativeFetch must be used inside UserProvider");
  }
  const { setUser } = userContext;

  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    setLoading(true);
    setError("");

    fetch("https://dummyjson.com/user/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        username,
        password,
      }),
    })
      .then((res) => {
        if (!res.ok) {
          throw new Error("Invalid Username or Password");
        }
        return res.json();
      })
      .then((data) => {
        setUser(data);
        navigate("/dashboard");
      })
      .catch((err) => setError(err.message))
      .finally(() => {
        setLoading(false);
      });
  };
  return (
    <div className="mt-10">
      <form
        onSubmit={handleSubmit}
        className="border border-gray-300 rounded-lg w-lg flex flex-col items-center py-20"
      >
        <div className="my-2">
          <label>Username : </label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="border border-gray-400 rounded-md px-2 w-50"
          />
        </div>
        <div className="mb-6">
          <label>Password : </label>
          <input
            type="text"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="border border-gray-400 rounded-md px-2 w-50"
          />
        </div>
        {error && <p>{error}</p>}
        <button
          type="submit"
          disabled={loading}
          className="bg-gray-200 px-4 py-1 rounded-md font-medium"
        >
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>
    </div>
  );
};
