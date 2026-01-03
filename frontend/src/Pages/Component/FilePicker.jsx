import { useState, useContext } from 'react';
import { AuthContext } from '../../login/AuthContext';

export default function FilePicker({ onAddImage }) {
  const { token } = useContext(AuthContext);
  const [file, setFile] = useState(null);

  const handleUpload = async () => {
    if (!file) return alert('Chọn file trước');

    const formData = new FormData();
    formData.append('image', file);

    try {
      const res = await fetch('http://localhost:5000/api/images', {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
        body: formData
      });

      const data = await res.json();

      if (res.ok) {
        onAddImage(`http://localhost:5000/uploads/${data.filename}`);
      } else {
        alert(data.message || 'Upload failed');
      }
    } catch (err) {
      alert('Upload failed');
    }
  };

  return (
    <div>
      <input type="file" onChange={e => setFile(e.target.files[0])} />
      <button onClick={handleUpload}>Upload</button>
    </div>
  );
}
