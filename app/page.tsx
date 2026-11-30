import Header from "./components/Header";
import Hero from "./components/Hero";
import Ticker from "./components/Ticker";
import About from "./components/About";
import Work from "./components/Work";
import Review from "./components/Review";
import CTA from "./components/CTA";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <div
      id="top"
      className="flex min-h-screen flex-col items-center bg-zinc-50 font-sans dark:bg-black"
    >
      <Header />
      <div className="flex min-h-[calc(100dvh-var(--header-height))] w-full flex-col">
        <Hero />
        <Ticker />
      </div>
      <About />
      <Work />
      <Review />
      <CTA />
      <Footer />
    </div>
  );
}
