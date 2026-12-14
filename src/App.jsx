import { Routes, Route } from 'react-router';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import AddProperty from './pages/AddProperty';
import PropertyDetail from './pages/PropertyDetail';
import EditProperty from "./pages/EditProperty.jsx";

function App() {
  return (
    <div className="bg-light min-vh-100 d-flex flex-column">
      <Navbar />

      <div className="container pb-5 flex-grow-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/add-property" element={<AddProperty />} />
          <Route path="/properties/:id" element={<PropertyDetail />} />
          <Route path="/edit-property/:id" element={<EditProperty />} />
        </Routes>
      </div>

      <Footer />
    </div>
  );
}

export default App;
