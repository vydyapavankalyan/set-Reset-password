'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';


export default function login() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    console.log('Logging in with:', { email, password });
    router.push('/'); // Navigate to home page after login
  };

  return (
    <div style={styles.container}>
      <h2>Login</h2>
      <form onSubmit={handleLogin} style={styles.form}>
        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          style={styles.input}
        />
        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          style={styles.input}
        />
        <button type="submit" style={styles.button}>Login</button>
      </form>

      <p style={{ marginTop: 10 }}>
        <a href="/forgotpassword" onClick={() => router.push('/forgotpassword')}>
          Forgot Password.?
          
        </a>

      
        

      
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
