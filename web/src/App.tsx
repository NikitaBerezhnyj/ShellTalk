import { Route, Routes, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Registration";
import Chat from "./pages/Chat";
import "./styles/standard.css";

function App() {
  const jwtToken = localStorage.getItem("jwtToken");

  return (
    <div className="container">
      <Routes>
        {!jwtToken && (
          <>
            <Route path="/registration" element={<Register />} />
            <Route path="/login" element={<Login />} />
            <Route path="*" element={<Navigate to="/login" />} />
          </>
        )}
        {jwtToken && (
          <>
            <Route path="/" element={<Chat />} />
            <Route path="/registration" element={<Navigate to="/" />} />
            <Route path="/login" element={<Navigate to="/" />} />
            <Route path="*" element={<Navigate to="/" />} />
          </>
        )}
      </Routes>
    </div>
  );
}

export default App;
