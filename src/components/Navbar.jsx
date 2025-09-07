import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav style={{ padding: "1rem", background: "#ddd" }}>
      <Link to="/posts" style={{ margin: "0 1rem" }}>📄 Posts</Link>
      <Link to="/users" style={{ margin: "0 1rem" }}>👤 Users</Link>
      <Link to="/auth" style={{ margin: "0 1rem" }}>🔑 Login/Signup</Link>
    </nav>
  );
}
