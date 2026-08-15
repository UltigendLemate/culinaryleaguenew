import Hero from "@/components/Hero";
import Ticker from "@/components/Ticker";
import Winners from "@/components/Winners";
import FightCard from "@/components/FightCard";
import Rounds from "@/components/Rounds";
import Judges from "@/components/Judges";
import Moments from "@/components/Moments";
import Backers from "@/components/Backers";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";

export default function Home() {
  return (
    <main>
      <SmoothScroll />
      <Hero />
      <Ticker />
      <Winners />
      <FightCard />
      <Rounds />
      <Judges />
      <Moments />
      <Ticker reverse flame />
      <Backers />
      <Contact />
      <Footer />
    </main>
  );
}
