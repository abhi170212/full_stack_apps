import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from '../styles/Signup.module.css';
import axios from 'axios';

export default function Signup() {
  const [form, setForm] = useState({ name: '', password: '', country: '', age: '' });
  const navigate = useNavigate();

  const handleSignup = async () => {
    try {
      await axios.post('/api/user/signup', form);
      navigate('/');
    } catch (err) {
      alert(err.response.data.msg);
    }
  };

  return (
    <div className={styles.signupContainer}>
      <div className={styles.signupCard}>
        <h2 className={styles.signupTitle}>Create Your Account</h2>
        
        <div className={styles.inputGroup}>
          <input
            className={styles.inputField}
            placeholder="Name"
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
          <input
            className={styles.inputField}
            placeholder="Password"
            type="password"
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />
          <input
            className={styles.inputField}
            placeholder="Country"
            onChange={(e) => setForm({ ...form, country: e.target.value })}
          />
          <input
            className={styles.inputField}
            placeholder="Age"
            onChange={(e) => setForm({ ...form, age: e.target.value })}
          />
        </div>

        <button className={styles.signupButton} onClick={handleSignup}>
          Sign Up
        </button>

        <p className={styles.loginPrompt}>
          Already have an account?{' '}
          <span className={styles.loginLink} onClick={() => navigate('/')}>
            Login
          </span>
        </p>
      </div>
    </div>
  );
}