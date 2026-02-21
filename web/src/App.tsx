import { BrowserRouter, Routes, Route, Navigate, Link } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import { ProtectedRoute } from "./auth";
import GamesList from "./pages/GamesList";
import GameCreate from "./pages/GameCreate";
import GameDetail from "./pages/GameDetail";
import { AuthProvider, useAuth } from "./AuthContext";

// The Layout component is a simple wrapper that provides a consistent layout for the protected routes. 
// It includes a navigation bar with links to the games list and game creation page, 
// as well as a logout button if the user is logged in.
function Layout({ children }: { children: React.ReactNode }) {
  const { user, logout } = useAuth();
  return (
    <div style={{ padding: 24 }}>
      <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
        <Link to="/games">Games</Link>
        <Link to="/games/new">Create</Link>
        <div style={{ marginLeft: "auto" }}>
          {user ? (
            <button onClick={() => logout()}>Logout</button>
          ) : null}
        </div>
      </div>
      <div style={{ marginTop: 16 }}>{children}</div>
    </div>
  );
}

// The App component sets up the routing for the application. 
// It uses the AuthProvider to manage authentication state and the ProtectedRoute 
// component to protect certain routes that require authentication.
export default function App() {
  return (
    <AuthProvider>
    
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/games" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route element={<ProtectedRoute />}>
          <Route
            path="/games"
            element={
              <Layout>
                <GamesList />
              </Layout>
            }
          />
          <Route
            path="/games/new"
            element={
              <Layout>
                <GameCreate />
              </Layout>
            }
          />
          <Route
            path="/games/:id"
            element={
              <Layout>
                <GameDetail />
              </Layout>
            }
          />
        </Route>
      </Routes>
    </BrowserRouter>
    </AuthProvider>
  );
}


