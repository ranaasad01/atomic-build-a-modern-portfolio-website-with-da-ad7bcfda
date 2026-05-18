export const dynamic = "force-dynamic";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import ThemeProvider from "@/components/ThemeProvider";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Footer />
      <Header />
      <ThemeProvider />
    </main>
  );
}
