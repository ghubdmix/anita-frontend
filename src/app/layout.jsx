import "./globals.css";

export const metadata = {
  title: "Anita Vila",
  description: "Anita Vila website",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`font-mono antialiased`}>{children}</body>
    </html>
  );
}
