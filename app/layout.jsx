export const metadata = {
  title: 'Chatbot AI Dandi',
  description: 'Chatbot AI menggunakan Groq API dan Next.js',
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}