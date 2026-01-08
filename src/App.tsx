import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Products from "./pages/Products";
import Home from "./pages/Home";
import Users from "./pages/Users";
import Contact from "./pages/Contact";
import Dashboard from "./pages/Dashboard";
import AddUser from "./pages/AddUser";
import AddProduct from "./pages/AddProduct";
import EditProduct from "./pages/EditProduct";
import EditUser from "./pages/EditUser";
import { ThemeProvider } from "./components/ThemeProvider";

function App() {
  return (
    <ThemeProvider>
      <div className="min-h-screen flex flex-col">
        <Router>
          <Navbar />

          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/products" element={<Products />} />
              <Route path="/users" element={<Users />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/AddUser" element={<AddUser />} />
              <Route path="/AddProduct" element={<AddProduct />} />
              <Route path="/EditProduct/:id" element={<EditProduct />} />
              <Route path="/EditUser/:id" element={<EditUser />} />

              <Route
                path="*"
                element={
                  <div className="flex flex-col items-center justify-center py-20 animate-slide-up">
                    <h1 className="text-4xl font-bold">
                      อยู่ระหว่างการพัฒนาครับ :)
                    </h1>
                    <p className="text-gray-500 dark:text-gray-400">
                      ไม่พบหน้าที่คุณกำลังมองหา
                    </p>
                  </div>
                }
              />
            </Routes>
          </main>

          <Footer />
        </Router>
      </div>
    </ThemeProvider>
  );
}

export default App;
