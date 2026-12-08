import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import { AuthProvider } from "./context/AuthContext";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";

import Home from "./pages/Home";
import Explore from "./pages/Explore";
import Planner from "./pages/Planner";
import Marketplace from "./pages/Marketplace";
import Login from "./pages/Login";
import DestinationDetails from "./pages/DestinationDetails";

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>

        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/explore" element={<Explore />} />
          <Route path="/marketplace" element={<Marketplace />} />
          <Route path="/login" element={<Login />} />

          <Route
            path="/destinations/:id"
            element={<DestinationDetails />}
          />

          <Route element={<ProtectedRoute />}>
            <Route path="/planner" element={<Planner />} />
          </Route>

          <Route
            path="*"
            element={<h1>Page Not Found</h1>}
          />
        </Routes>

        <Footer />

      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;