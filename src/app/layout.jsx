import { SearchMobile } from "@/components/Layout/SearchMobile";
import "./globals.css";

export const metadata = {
  title: "Anita Vila",
  description: "Anita Vila website",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`relative font-mono antialiased`}>
        <div className="absolute z-10 w-full">
          <div className="flex justify-between items-center p-4">
            <p className="">ANIT</p>
            <SearchMobile />
          </div>
        </div>
        {children}
      </body>
    </html>
  );
}
