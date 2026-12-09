import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
// import "react-phone-input-2/lib/style.css";

export const metadata = {
  title: "Suneecy Lifecare Pvt. Ltd.",
  description: "Trusted solution for global wellbeing",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-white text-[#162D97]">
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
