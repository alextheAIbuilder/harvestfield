import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import CSAProgram from "@/components/CSAProgram";
import SeasonalCalendar from "@/components/SeasonalCalendar";
import FarmStory from "@/components/FarmStory";
import FarmersMarket from "@/components/FarmersMarket";
import FarmTour from "@/components/FarmTour";
import Gallery from "@/components/Gallery";
import Sustainability from "@/components/Sustainability";
import CSASignupForm from "@/components/CSASignupForm";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="overflow-x-hidden">
      <Navbar />
      <Hero />
      <CSAProgram />
      <SeasonalCalendar />
      <FarmStory />
      <FarmersMarket />
      <FarmTour />
      <Gallery />
      <Sustainability />
      <CSASignupForm />
      <Footer />
    </main>
  );
}
