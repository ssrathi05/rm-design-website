import { useEffect, useState } from 'react';
import { fetchGallerySections } from '../services/galleryService.js';

export function useGallery() {
  const [sections, setSections] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;

    fetchGallerySections()
      .then((data) => {
        if (!cancelled) {
          setSections(data);
          setError(null);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Could not load gallery.');
          setSections([]);
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return { sections, loading, error };
}
