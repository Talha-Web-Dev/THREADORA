import { BrowserRouter } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { CartProvider } from "./context/CartContext";
import AppRoutes from "./routes/AppRoutes";
import { AdminAuthProvider } from "./context/AdminAuthContext";
function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <AdminAuthProvider>
          <AppRoutes />
          <Toaster position="top-right" />
        </AdminAuthProvider>
      </CartProvider>
    </BrowserRouter>
  );
}

export default App;
