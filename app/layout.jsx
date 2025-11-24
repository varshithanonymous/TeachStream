import "./globals.css";

export const metadata = { 
  title: "TeachStream",
  description: "Built with AI"
};

export default function RootLayout({ children }) {
  return <html lang="en"><body>{children}</body></html>;
}