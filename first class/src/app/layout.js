import Link from "next/link";
import "./globals.css"

export default function RootLayout({ children }) {
  const navbar = [
    { name: "Home",  },
    { name: "About" },
    { name: "Contact" },
    { name: "Services" }, 
  ];

  return (
    <html>
      <head></head>
      <body>
        <div className="flex gap-3">
          {navbar.map((item, index) => (
            <div key={index}>
              <Link href={`/${item.name.toLowerCase()}`}>
                {item.name}
              </Link>
            </div>
          ))}
        </div>

        <h1>hello world</h1>

        {children}
      </body>
    </html>
  );
}
