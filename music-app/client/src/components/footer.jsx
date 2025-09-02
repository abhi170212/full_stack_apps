
import styles from '../styles/Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <p className={styles.creatorText}>Created with ❤️ by <span className={styles.creatorName}>Abhishek Singh </span></p>
        <div className={styles.socialLinks}>
          <a href="https://github.com/abhishek02122002" target="_blank" rel="noopener noreferrer">
            <i className="fab fa-github"></i>
          </a>
          <a href="https://www.linkedin.com/in/abhishekkumarsingh17/" target="_blank" rel="noopener noreferrer">
            <i className="fab fa-linkedin"></i>
          </a>
         
        </div>
      </div>
    </footer>
  );
}