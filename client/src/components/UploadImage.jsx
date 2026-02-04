import { useState } from 'react';
import axios from 'axios';

const UploadImage = () => {
  const [file, setFile] = useState(null);
  const [imageUrl, setImageUrl] = useState('');

  const handleFileChange = (e) => {
    e.preventDefault();
    setFile(e.target.files[0]);
  };
  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file) {
      alert('Please choose a file to upload!');
      return;
    }
    const formData = new FormData();
    formData.append('image', file);
    try {
      const res = await axios.post('http://localhost:3000/upload', formData);
      if (res.status == 201) {
        alert('File ploaded');
        setImageUrl(res.data.imageUrl);
      }
    } catch (error) {
      alert('Upload Failed! An error occured!');
      console.log('Error: ', error);
    }
  };

  return (
    <div className="min-h-screen w-full mx-auto p-20 flex flex-col justify-center items-center bg-cyan-50 gap-y-4">
      <h1 className="text-3xl italic font-semibold text-black">Upload Image</h1>
      <div className="flex items-center justify-between">
        <input
          type="file"
          required
          onChange={handleFileChange}
          className="border px-2 py-1 rounded-md"
        />
        <button
          className="bg-green-200 px-2 py-1 rounded-md "
          onClick={handleUpload}
        >
          Upload
        </button>
      </div>
      <div className="">
        {imageUrl && (
          <img
            src={imageUrl}
            alt="uploaded image"
            className="w-100 h-50 object-cover"
          />
        )}
      </div>
    </div>
  );
};

export default UploadImage;
