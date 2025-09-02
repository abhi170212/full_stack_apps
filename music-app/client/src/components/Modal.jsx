import styles from '../styles/Modal.module.css';

export default function Modal({ data, onClose }) {
  return (
    <div className={styles.modalOverlay} onClick={onClose}>
      <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
        <div className={styles.userSection}>
          <h2 className={styles.userName}>{data.userId.name}</h2>
          <p className={styles.userDetails}>
            Age: {data.userId.age} | Country: {data.userId.country}
          </p>
        </div>
        
        <div className={styles.songInfo}>
          <p className={styles.infoItem}><span className={styles.infoLabel}>Genre:</span> {data.genre}</p>
          <p className={styles.infoItem}><span className={styles.infoLabel}>Artist:</span> {data.artist}</p>
          <p className={styles.infoItem}><span className={styles.infoLabel}>Language:</span> {data.language}</p>
        </div>

        <a href={data.link} target="_blank" className={styles.listenLink}>Listen Now</a>
        <button className={styles.closeButton} onClick={onClose}>Close</button>
      </div>
    </div>
  );
}