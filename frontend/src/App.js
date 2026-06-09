import logo from './logo.svg';
import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Nav } from './component/nav';
import { Home } from './pages/home';
import { Kategori } from './pages/kategori';
import { Produk } from './pages/produk';
import { ProdukTambah } from './pages/produkTambah';
function App() {
  return (
    <BrowserRouter>
      <Nav />
      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/kategori" element={<Kategori />} />
        <Route path="/produk" element={<Produk />} />
        <Route path="/produk/tambah" element={<ProdukTambah />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
