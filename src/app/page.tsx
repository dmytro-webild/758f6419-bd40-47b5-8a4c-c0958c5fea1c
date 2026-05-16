"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import FeatureCardTen from '@/components/sections/feature/FeatureCardTen';
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';
import HeroLogoBillboard from '@/components/sections/hero/HeroLogoBillboard';
import MetricCardFourteen from '@/components/sections/metrics/MetricCardFourteen';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import TestimonialCardThirteen from '@/components/sections/testimonial/TestimonialCardThirteen';
import TextSplitAbout from '@/components/sections/about/TextSplitAbout';
import { Sparkles, Sun, Utensils, Waves, Wine } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="hover-magnetic"
        defaultTextAnimation="background-highlight"
        borderRadius="rounded"
        contentWidth="mediumSmall"
        sizing="large"
        background="floatingGradient"
        cardStyle="glass-depth"
        primaryButtonStyle="flat"
        secondaryButtonStyle="radial-glow"
        headingFontWeight="bold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleApple
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "About",
          id: "about",
        },
        {
          name: "Features",
          id: "features",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Novotel Suva"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroLogoBillboard
      background={{
        variant: "radial-gradient",
      }}
      logoText="Novotel Suva Lami Bay"
      description="Experience serene luxury on the tranquil Lami Bay. Your perfect escape in the heart of Fiji."
      buttons={[
        {
          text: "Book Your Stay",
          href: "#contact",
        },
        {
          text: "Explore Amenities",
          href: "#features",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/beach-sunset_649448-3188.jpg?_wi=1"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="about" data-section="about">
      <TextSplitAbout
      useInvertedBackground={false}
      title="A Sanctuary of Calm"
      description={[
        "Nestled where the lush Fiji landscape meets the calming waters of Lami Bay, our hotel offers a peaceful retreat for both leisure and business travelers.",
        "Enjoy premium service, stunning coastal views, and meticulously designed spaces that invite you to pause and reconnect.",
      ]}
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTen
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      features={[
        {
          title: "Infinity Pool",
          description: "Relax in our stunning infinity pool overlooking the bay waters.",
          media: {
            imageSrc: "http://img.b2bpic.net/free-photo/travel-relaxation-lounge-rest-resort_1203-4472.jpg",
          },
          items: [
            {
              icon: Waves,
              text: "Bay views",
            },
            {
              icon: Sun,
              text: "Sun loungers",
            },
          ],
          reverse: false,
          imageSrc: "http://img.b2bpic.net/free-photo/beach-sunset_649448-3188.jpg?_wi=2",
          imageAlt: "resort swimming pool serene",
        },
        {
          title: "Fine Dining",
          description: "Experience exquisite Fijian and international flavors at our restaurant.",
          media: {
            imageSrc: "http://img.b2bpic.net/free-photo/portrait-beautiful-young-asian-woman-happy-smile-relax-around-swimming-pool-hotel-resort_74190-8128.jpg",
          },
          items: [
            {
              icon: Utensils,
              text: "Gourmet menu",
            },
            {
              icon: Wine,
              text: "Wine selection",
            },
          ],
          reverse: true,
          imageSrc: "http://img.b2bpic.net/free-photo/luxury-meeting-dining-room-table-multiple-chairs_114579-2067.jpg",
          imageAlt: "resort swimming pool serene",
        },
        {
          title: "Rejuvenating Spa",
          description: "Unwind with our signature treatments in a peaceful garden setting.",
          media: {
            imageSrc: "http://img.b2bpic.net/free-photo/girl-gym_1157-4983.jpg",
          },
          items: [
            {
              icon: Flower2,
              text: "Holistic healing",
            },
            {
              icon: Sparkles,
              text: "Relaxation",
            },
          ],
          reverse: false,
          imageSrc: "http://img.b2bpic.net/free-photo/view-tank-container-water-storage_23-2151748288.jpg?_wi=1",
          imageAlt: "resort swimming pool serene",
        },
      ]}
      title="Exceptional Amenities"
      description="From world-class dining to rejuvenating spa treatments, discover everything your stay at Lami Bay entails."
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardTwo
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      products={[
        {
          id: "r1",
          brand: "Room",
          name: "Standard Garden View",
          price: "$150/night",
          rating: 4.5,
          reviewCount: "120",
          imageSrc: "http://img.b2bpic.net/free-photo/view-tank-container-water-storage_23-2151748288.jpg?_wi=2",
        },
        {
          id: "r2",
          brand: "Room",
          name: "Superior Bay View",
          price: "$220/night",
          rating: 4.8,
          reviewCount: "85",
          imageSrc: "http://img.b2bpic.net/free-photo/chair-bed-around-swimming-pool-hotel_74190-6669.jpg",
        },
        {
          id: "r3",
          brand: "Room",
          name: "Deluxe Executive Suite",
          price: "$350/night",
          rating: 5,
          reviewCount: "42",
          imageSrc: "http://img.b2bpic.net/free-photo/color-white-colorful-sofa-purple_1203-5224.jpg",
        },
        {
          id: "r4",
          brand: "Room",
          name: "Family Haven Suite",
          price: "$400/night",
          rating: 4.7,
          reviewCount: "67",
          imageSrc: "http://img.b2bpic.net/free-photo/rear-view-female-lying-bed-looking-beach-through-glass-windows_181624-57823.jpg",
        },
        {
          id: "r5",
          brand: "Room",
          name: "Junior Coastal Suite",
          price: "$280/night",
          rating: 4.6,
          reviewCount: "55",
          imageSrc: "http://img.b2bpic.net/free-photo/3d-rendering-luxury-modern-bedroom-suite-hotel-with-tv-cabinet_105762-2276.jpg",
        },
        {
          id: "r6",
          brand: "Room",
          name: "Presidential Bay View",
          price: "$600/night",
          rating: 5,
          reviewCount: "15",
          imageSrc: "http://img.b2bpic.net/free-photo/businessman-enjoys-view-from-window-hotel-room_1163-5497.jpg",
        },
      ]}
      title="Choose Your Room"
      description="From cozy standard rooms to spacious bay-view suites, find your perfect home away from home."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardFourteen
      useInvertedBackground={false}
      title="Our Impact"
      tag="Trusted Hospitality"
      metrics={[
        {
          id: "m1",
          value: "15K+",
          description: "Happy Guests",
        },
        {
          id: "m2",
          value: "98%",
          description: "Satisfaction Rate",
        },
        {
          id: "m3",
          value: "12",
          description: "Awards Won",
        },
      ]}
      metricsAnimation="slide-up"
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardThirteen
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Jane Doe",
          handle: "@jane",
          testimonial: "An incredible experience. The views were breathtaking.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/family-portrait_1296-710.jpg",
        },
        {
          id: "2",
          name: "Mark Smith",
          handle: "@mark",
          testimonial: "Excellent service and very peaceful environment.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/steel-card-with-lettering-guest-relations-stands-table_1304-3054.jpg",
        },
        {
          id: "3",
          name: "Lisa Wong",
          handle: "@lisa",
          testimonial: "Loved the infinity pool. Perfect place to relax.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/couple-talking-by-pool-vacation_23-2149369764.jpg",
        },
        {
          id: "4",
          name: "David Brown",
          handle: "@david",
          testimonial: "Professional staff and very clean suites.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-woman-with-glass-wine-seashore-sits-chair_169016-22446.jpg",
        },
        {
          id: "5",
          name: "Sarah Miller",
          handle: "@sarah",
          testimonial: "Great family vacation. Will definitely be back.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/tattooed-caucasian-woman-denim-shorts-green-trendy-crop-top-beach_343596-170.jpg",
        },
      ]}
      showRating={true}
      title="Guest Experiences"
      description="What our guests say about their stay at Novotel Suva Lami Bay."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitMedia
      textboxLayout="split"
      useInvertedBackground={false}
      faqs={[
        {
          id: "f1",
          title: "Check-in time?",
          content: "Check-in is at 3:00 PM local time.",
        },
        {
          id: "f2",
          title: "Are pets allowed?",
          content: "Regrettably, we do not allow pets.",
        },
        {
          id: "f3",
          title: "Is parking available?",
          content: "Yes, we offer complimentary secure parking.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/happy-close-up-portrait-beautiful-black-skinned-woman-wearing-blouse-flower-headband-enjoying-dinner-while-eating-restaurant_613910-18781.jpg"
      title="Frequently Asked"
      description="Find answers to common questions about your stay."
      faqsAnimation="slide-up"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCTA
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
      tag="Get in Touch"
      title="Start Your Fijian Escape"
      description="Our team is ready to assist you with reservations and inquiries. Reach out to us today to plan your stay."
      buttons={[
        {
          text: "Contact Us Now",
          href: "mailto:info@novotelsuva.com",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoReveal
      logoText="Novotel Suva Lami Bay"
      leftLink={{
        text: "Privacy Policy",
        href: "#",
      }}
      rightLink={{
        text: "Terms of Service",
        href: "#",
      }}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
