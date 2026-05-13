import "./App.css";
import EngagementGallery from "./components/EngagementGallery";
import EventDetails from "./components/EventDetails";
import FlowerShower from "./components/FlowerShower";
import HeroSection from "./components/HeroSection";
import OpeningReveal from "./components/OpeningReveal";
import ThankYouSection from "./components/ThankYouSection";
import WhatsAppFloatingButton from "./components/WhatsAppFloatingButton";
import { weddingDetails } from "./data/weddingDetails";

function App() {
  const isPhotosPage = window.location.pathname === "/photos";

  if (isPhotosPage) {
    return (
      <div className="wedding-page">
        <FlowerShower />
        <PhotosPage />
        <WhatsAppFloatingButton />
      </div>
    );
  }

  return (
    <div className="wedding-page">
      <OpeningReveal details={weddingDetails} />
      <FlowerShower />
      <HomePage />
      <WhatsAppFloatingButton />
    </div>
  );
}

function HomePage() {
  return (
    <>
      <HeroSection details={weddingDetails} />
      <EventDetails details={weddingDetails} />
      <ThankYouSection details={weddingDetails} />
    </>
  );
}

function PhotosPage() {
  return (
    <main className="photos-page">
      <a className="page-back-link" href="/">
        Back to invitation
      </a>
      <EngagementGallery />
    </main>
  );
}

export default App;
