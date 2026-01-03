import { useState, useEffect, useContext } from 'react';
import FilePicker from '../../Component/FilePicker';
import { AuthContext } from '../../../login/AuthContext';
import './Sec2.css';

export default function Sec2() {
  const { token } = useContext(AuthContext);
  const [images, setImages] = useState([]);

  const addImage = (img) => {
    setImages(prev => [...prev, img]);
  };

  useEffect(() => {
    if (!token) return;

    const loadImages = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/images', {
          headers: { Authorization: `Bearer ${token}` }
        });
        const data = await res.json();
        setImages(data.map(img => `http://localhost:5000/uploads/${img.filename}`));
      } catch (err) {
        console.error('Failed to load images', err);
      }
    };

    loadImages();
  }, [token]);

  return (
    <div>
      <h2>Gallery</h2>
      <FilePicker onAddImage={addImage} />
      <div className="image-grid">
        {images.map((img, i) => (
          <img key={i} src={img} alt="gallery" style={{ width: 100, margin: 5 }} />
        ))}
      </div>
    </div>
  );
}
