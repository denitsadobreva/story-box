import "./globals.css";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className="min-h-screen text-neutral-200 antialiased"
        style={{
          background:
            "radial-gradient(125% 125% at 50% 100%, #000000 40%, #350136 100%)",
        }}
      >
        <header className="border-b border-neutral-800 flex items-center justify-between p-4">
          <title>Story Box</title>
          <ul className="flex space-x-4">
            <li>Home</li>
            <li>Library</li>
            <li>Boxes</li>
            <li>Upload</li>
            <li>Profile</li>
            <li>Login</li>
          </ul>
        </header>
        <main>{children}</main>
        <footer className="border-b border-neutral-800"></footer>
      </body>
    </html>
  );
}
