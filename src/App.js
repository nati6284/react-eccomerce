import "./App.css";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { ProtectedRoute, AdminRoute } from "./Service/Guard";
import { CartProvider } from "./Component/contex/CartContext";
import Navbar from "./Component/common/Navbar";
import Footer from "./Component/common/footer";
import Home from "./Component/pages/Home";
import ProductDetailsPage from "./Component/pages/ProductDetailsPage";
import CategoryListPage from "./Component/pages/CategoryListPage";
import CategoryProductsPage from "./Component/pages/CategoryProductsPage";
import CartPage from "./Component/pages/CartPage";
import RegisterPage from "./Component/pages/RegisterPage";
import LoginPage from "./Component/pages/LoginPage";
import ProfilePage from "./Component/pages/ProfilePage";
import AddressPage from "./Component/pages/AddressPage";
import AdminPage from "./Component/admin/AdminPage";
import AdminCategoryPage from "./Component/admin/AdminCategoryPage";
import AddCategory from "./Component/admin/AddCategory";
import EditCategory from "./Component/admin/EditCategory";
import AdminProductPage from "./Component/admin/AdminProductPage";
import AddProductPage from "./Component/admin/AddProductPage";
import EditProductPage from "./Component/admin/EditProductPage";
import AdminOrderPage from "./Component/admin/AdminOrderPage";
import AdminOrderDetailsPage from "./Component/admin/AdminOrderDetailsPage";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <CartProvider>
          <Navbar />
          <Routes>
            <Route exact path="/" element={<Home />} />
            <Route
              path="/product/:productId"
              element={<ProductDetailsPage />}
            />
            <Route path="/categories" element={<CategoryListPage />} />
            <Route
              path="/category/:categoryId"
              element={<CategoryProductsPage />}
            />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/login" element={<LoginPage />} />

            <Route
              path="/profile"
              element={<ProtectedRoute element={<ProfilePage />} />}
            />
            <Route
              path="/add-address"
              element={<ProtectedRoute element={<AddressPage />} />}
            />
            <Route
              path="/edit-address"
              element={<ProtectedRoute element={<AddressPage />} />}
            />

            <Route
              path="/admin"
              element={<AdminRoute element={<AdminPage />} />}
            />
            <Route
              path="/admin/categories"
              element={<AdminRoute element={<AdminCategoryPage />} />}
            />
            <Route
              path="/admin/add-category"
              element={<AdminRoute element={<AddCategory />} />}
            />
            <Route
              path="/admin/edit-category/:categoryId"
              element={<AdminRoute element={<EditCategory />} />}
            />
            <Route
              path="/admin/products"
              element={<AdminRoute element={<AdminProductPage />} />}
            />
            <Route
              path="/admin/add-product"
              element={<AdminRoute element={<AddProductPage />} />}
            />
            <Route
              path="/admin/edit-product/:productId"
              element={<AdminRoute element={<EditProductPage />} />}
            />

            <Route
              path="/admin/orders"
              element={<AdminRoute element={<AdminOrderPage />} />}
            />
            <Route
              path="/admin/order-details/:itemId"
              element={<AdminRoute element={<AdminOrderDetailsPage />} />}
            />
          </Routes>
          <Footer />
        </CartProvider>
      </BrowserRouter>
    </div>
  );
}

export default App;
