import "./globals.css";

export const metadata = {
  title: "Thinks Digital | Digital Marketing Agency",
  description: "Thinks Digital is a digital marketing agency for SEO, social media, paid ads, content, email and web design.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
