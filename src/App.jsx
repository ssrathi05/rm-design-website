import { Routes, Route } from 'react-router-dom';
import { Layout } from './Layout.jsx';
import HomePage from './HomePage.jsx';
import GalleryPage from './GalleryPage.jsx';
import './App.css';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/gallery" element={<GalleryPage />} />
      </Route>
    </Routes>
  );
}
