'use client'

import { useState } from "react";
import { Suspense } from "react";
import Hero from "@/components/hero";
import PillarsSection from "@/components/pillar";
import Examples from "@/components/examples";
import CompareSection from "@/components/compare";
import BonusesSection from "@/components/bonuses";
import HowToSection from "@/components/howto";
import TestimonialsSection, { TestimonialVideo } from "@/components/TestiMonials";
import EventsSection from "@/components/events";
import FAQ from "@/components/faq";
import Footer from "@/components/footer";
import FormModal from "@/components/FormModal";

const videos: [TestimonialVideo, TestimonialVideo, TestimonialVideo] = [
  {
    poster: "/testimonials/1.png",
    url: "https://www.youtube.com/watch?v=dWJZGqEve9U",
    alt: "Depoimento 1",
  },
  {
    poster: "/testimonials/2.png",
    url: "https://www.youtube.com/watch?v=scBgGRdBiw0&feature=youtu.be",
    alt: "Depoimento 2",
  },
  {
    poster: "/testimonials/3.png",
    url: "https://www.youtube.com/watch?v=HaKjxvmpmXA",
    alt: "Depoimento 3",
  },
];

export default function Page() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOpenModal = () => setIsModalOpen(true);
  const handleCloseModal = () => setIsModalOpen(false);

  return (
    <main>
      <Hero onOpenModal={handleOpenModal} />
      <PillarsSection onOpenModal={handleOpenModal} />
      <Examples />
      <CompareSection onOpenModal={handleOpenModal} />
      <BonusesSection />
      <HowToSection onOpenModal={handleOpenModal} />
      <TestimonialsSection videos={videos} />
      <EventsSection />
      <FAQ />
      <Footer onOpenModal={handleOpenModal} />
      
      <Suspense fallback={null}>
        <FormModal isOpen={isModalOpen} onClose={handleCloseModal} />
      </Suspense>
    </main>
  );
}
