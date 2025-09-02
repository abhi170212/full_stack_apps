import { useEffect, useState } from "react";
import axios from "axios";
import styles from "../styles/Home.module.css";
import Modal from "../components/Modal";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const [songs, setSongs] = useState([]);
  const [showModal, setShowModal] = useState(null);
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

   useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem('user'));
    setUser(storedUser);

    const token = localStorage.getItem('token');
    axios.get('/api/music/mine', {
      headers: { Authorization: `Bearer ${token}` },
    }).then(res => setSongs(res.data));
  }, []);

  const getInitials = (name) => {
    if (!name) return '';
    return name.slice(0, 2).toUpperCase();
  };
  useEffect(() => {
    axios.get("/api/music/all").then((res) => setSongs(res.data));
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div className={styles.homeContainer}>
      <header className={styles.header}>
        <h1 className={styles.title}>Recommended Music</h1>
        <div className={styles.buttonGroup}>
          <button
            className={styles.createButton}
            onClick={() => navigate("/create")}
          >
            Add New Song
          </button>
          <button className={styles.logoutButton} onClick={handleLogout}>
            Logout
          </button>
        </div>
      </header>

      <div className={styles.songGrid}>
        {songs.map((item, i) => (
          <div
            key={i}
            className={styles.songCard}
            onClick={() => setShowModal(item)}
          >
            <div className={styles.imageContainer}>
              <img
                src={`http://localhost:4000/${item.image}`}
                alt={item.artist}
                className={styles.songImage}
              />
              <div className={styles.overlay}></div>
            </div>
            <div className={styles.songInfo}>
              <h3 className={styles.artistName}>{item.userId.name}</h3>
              <p className={styles.songMeta}>
                <span>{item.genre}</span> • <span>{item.country}</span> •{" "}
                <span>{item.language}</span>
              </p>
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <Modal data={showModal} onClose={() => setShowModal(null)} />
      )}
    </div>
  );
}
