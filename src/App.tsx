import { useEffect, useState } from 'react';
import { GalleryPhoto, PortfolioCollection } from './config/siteConfig';
import { Preloader } from './components/Preloader';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Portfolio } from './components/Portfolio';
import { Featured } from './components/Featured';
import { Services } from './components/Services';
import { WhyChooseUs } from './components/WhyChooseUs';
import { PhilosophyQuote } from './components/PhilosophyQuote';
import { VideoTestimonials } from './components/VideoTestimonials';
import { InstagramSection } from './components/InstagramSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { FloatingControls } from './components/FloatingControls';
import { CollectionModal } from './components/CollectionModal';
import { Lightbox } from './components/Lightbox';

export function App() {
  const [selectedCollection, setSelectedCollection] =
    useState<PortfolioCollection | null>(null);
  const [lightboxPhotos, setLightboxPhotos] = useState<GalleryPhoto[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    const elements = Array.from(document.querySelectorAll('.reveal'));
    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const openLightbox = (photos: GalleryPhoto[], index: number) => {
    setLightboxPhotos(photos);
    setLightboxIndex(index);
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  return (
    <>
      <Preloader />
      <Header />

      <main>
        <Hero />
        <About />
        <Portfolio onOpenLightbox={openLightbox} />
        <Featured onOpenLightbox={openLightbox} />
        <Services />
        <WhyChooseUs />
        <PhilosophyQuote />
        <VideoTestimonials />
        <InstagramSection />
        <ContactSection />
      </main>

      <Footer />
      <FloatingControls />

      <CollectionModal
        collection={selectedCollection}
        onClose={() => setSelectedCollection(null)}
        onSelectPhoto={openLightbox}
      />

      <Lightbox
        photos={lightboxPhotos}
        currentIndex={lightboxIndex}
        onClose={closeLightbox}
        onNavigate={setLightboxIndex}
      />
    </>
  );
}

export default App;
