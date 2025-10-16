export const metadata = {
  title: 'Next.js Auth Example',
  description: 'Login and Forgot Password pages',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{
        fontFamily: 'Arial, sans-serif',
        background: '#f4f4f4',
        padding: '40px'
      }}>
        {children}
      </body>
    </html>
  );
}
