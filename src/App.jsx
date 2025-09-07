import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import ThemeToggle from "./components/ThemeToggle";
import WindowSizeInfo from "./components/WindowSizeInfo";
import Posts from "./pages/Posts";
import Users from "./pages/Users";
import Login from "./pages/Login";
import Signup from "./pages/Signup";

export default function App() {
  return (
    <Router>
      <Navbar />
      <ThemeToggle />
      <WindowSizeInfo />
      <Routes>
        <Route path="/posts" element={<Posts />} />
        <Route path="/users" element={<Users />} />
        <Route path="/auth" element={<><Login /><Signup /></>} />
      </Routes>
    </Router>
  );
}
