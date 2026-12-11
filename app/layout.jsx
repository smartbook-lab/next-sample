import '../public/style.css';
export const metadata = { title: 'Smartbook Next.js sample' };
export default function Layout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
