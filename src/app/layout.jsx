import { SearchMobile } from "@/components/Layout/SearchMobile";
import "./globals.css";
import { MenuDesktop } from "@/components/Layout/MenuDesktop";

export const metadata = {
  title: "Anita Vila",
  description: "Anita Vila website",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`relative font-mono antialiased`}>
        <div className="absolute z-20 w-full">
          <div className="flex justify-between items-center p-4">
            <div className="hidden lg:flex">
              <MenuDesktop />
            </div>
            <p className="">ANIT</p>
            <SearchMobile />
          </div>
        </div>
        {children}
      </body>
    </html>
  );
}
