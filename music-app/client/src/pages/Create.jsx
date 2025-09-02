import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from '../styles/Create.module.css';
import axios from 'axios';

export default function Create() {
  const [songs, setSongs] = useState([]);
  const [files, setFiles] = useState([]);
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user'));

  const addSong = () => {
    setSongs([...songs, { genre: '', country: '', artist: '', language: '', link: '' }]);
  };

  const updateSong = (i, field, value) => {
    const updated = [...songs];
    updated[i][field] = value;
    setSongs(updated);
  };

  const handleUpload = async () => {
    const formData = new FormData();
    formData.append("userId", user._id);
    formData.append("songs", JSON.stringify(songs));
    for (const file of files) {
      formData.append("images", file);
    }

    await axios.post('/api/music/create', formData);
    navigate('/home');
  };

  return (
    <div className={styles.createContainer}>
      <div className={styles.header}>
        <h2 className={styles.title}>Add New Songs</h2>
        <div className={styles.buttonGroup}>
          <button 
            className={`${styles.addButton} ${songs.length >= 10 ? styles.disabled : ''}`} 
            onClick={addSong}
          >
            + Add Song {songs.length > 0 && `(${songs.length}/10)`}
          </button>
          {songs.length > 0 && (
            <button className={styles.submitButton} onClick={handleUpload}>
              Submit All
            </button>
          )}
        </div>
      </div>

      <div className={styles.songsContainer}>
        {songs.map((song, i) => (
          <div key={i} className={styles.songCard}>
            <h3 className={styles.cardTitle}>Song #{i + 1}</h3>
            <div className={styles.formGroup}>
              <input 
                className={styles.inputField}
                placeholder="Genre" 
                onChange={(e) => updateSong(i, 'genre', e.target.value)} 
              />
              <input 
                className={styles.inputField}
                placeholder="Country" 
                onChange={(e) => updateSong(i, 'country', e.target.value)} 
              />
              <input 
                className={styles.inputField}
                placeholder="Artist" 
                onChange={(e) => updateSong(i, 'artist', e.target.value)} 
              />
              <input 
                className={styles.inputField}
                placeholder="Language" 
                onChange={(e) => updateSong(i, 'language', e.target.value)} 
              />
              <input 
                className={styles.inputField}
                placeholder="Spotify/YouTube Link" 
                onChange={(e) => updateSong(i, 'link', e.target.value)} 
              />
              <div className={styles.fileUpload}>
                <label className={styles.fileLabel}>
                  {files[i] ? files[i].name : 'Choose Cover Image'}
                  <input 
                    type="file" 
                    className={styles.fileInput}
                    onChange={(e) => {
                      const newFiles = [...files];
                      newFiles[i] = e.target.files[0];
                      setFiles(newFiles);
                    }} 
                  />
                </label>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}