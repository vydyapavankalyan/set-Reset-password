'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function forgotpassword() {
  const router = useRouter();
  const [email, setEmail] = useState('');

  const handleReset = (e) => {
    e.preventDefault();
    console.log('Password reset link sent to:', email);
    alert('Password reset link sent!');
    router.push('/login');
  };

  return (
    <div style={styles.container}>
      <h2>Forgot Password</h2>
      <form onSubmit={handleReset} style={styles.form}>
        <input
          type="email"
          placeholder="Enter your registered email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          style={styles.input}
        />
        <button type="submit" style={styles.button}>Send Reset Link</button>
      </form>

      <p style={{ marginTop: 10 }}>
        <a href="/login" onClick={() => router.push('/login')}>Back to Login</a>
      </p>


      
    </div>
  );
}

const styles = {
  container: {
    maxWidth: 400, margin: '50px auto',
    background: '#fff', padding: 30, borderRadius: 10,
    boxShadow: '0 0 10px rgba(0,0,0,0.1)'
  },
  form: { display: 'flex', flexDirection: 'column', gap: 10 },
  input: { padding: 10, border: '1px solid #ccc', borderRadius: 5 },
  button: {
    padding: 10, background: '#0070f3', color: '#fff',
    border: 'none', borderRadius: 5, cursor: 'pointer'
  },
};
