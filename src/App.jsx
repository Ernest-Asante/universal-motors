import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Pages
import HomePage from "./HomePage";
import Inventory from "./Inventory";
import ProductDetails from "./ProductDetails";
import Admin from "./Admin";

function App() {
  return (
    <Router>
      <Routes>
        {/* Home */}
        <Route path="/" element={<HomePage />} />

        {/* Inventory */}
        <Route path="/inventory" element={<Inventory />} />

        {/* Product / Car Details */}
        <Route path="/product/:id" element={<ProductDetails />} />

         {/* Admin */}
        <Route path="/admin" element={<Admin />} />
      </Routes>
    </Router>
  );
}

export default App;
