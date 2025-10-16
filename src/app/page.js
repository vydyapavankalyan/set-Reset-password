'use client';
import { useRouter } from 'next/navigation';



export default function Home() {
  const router = useRouter();

  return (
    <div style={{ textAlign: 'center' }}>
      <h1>Welcome  aboard</h1>
      
      <button onClick={() => router.push('/login')}>
        Go to Login
      </button>
      
    
   

    </div>
  );
}
