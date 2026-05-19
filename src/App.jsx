import { Routes, Route } from 'react-router-dom';
import { BookingProvider } from './BookingContext.jsx';
import { Layout } from './Layout.jsx';
import HomePage from './HomePage.jsx';
import GalleryPage from './GalleryPage.jsx';
import './App.css';

export default function App() {
  return (
    <BookingProvider>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/gallery" element={<GalleryPage />} />
        </Route>
      </Routes>
    </BookingProvider>
  );
}
