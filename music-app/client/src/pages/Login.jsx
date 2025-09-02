import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from '../styles/Login.module.css';
import axios from 'axios';

export default function Login() {
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const res = await axios.post('/api/user/login', { name, password });
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data.user));
      navigate('/home');
    } catch (err) {
      alert(err.response.data.msg);
    }
  };

  return (
    <div className={styles.loginContainer}>
      <div className={styles.loginCard}>
        <h2 className={styles.loginTitle}>Welcome Back</h2>
        
        <div className={styles.inputGroup}>
          <input
            className={styles.inputField}
            placeholder="Name"
            onChange={(e) => setName(e.target.value)}
          />
          <input
            className={styles.inputField}
            placeholder="Password"
            type="password"
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <button className={styles.loginButton} onClick={handleLogin}>
          Login
        </button>

        <p className={styles.signupPrompt}>
          New user?{' '}
          <span className={styles.signupLink} onClick={() => navigate('/signup')}>
            Sign up
          </span>
        </p>
      </div>
    </div>
  );
}