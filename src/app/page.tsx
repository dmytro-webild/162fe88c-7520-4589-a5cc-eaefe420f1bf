"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FaqSplitText from '@/components/sections/faq/FaqSplitText';
import FeatureCardTwentySeven from '@/components/sections/feature/FeatureCardTwentySeven';
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';
import HeroCarouselLogo from '@/components/sections/hero/heroCarouselLogo/HeroCarouselLogo';
import MetricCardSeven from '@/components/sections/metrics/MetricCardSeven';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import ProductCardFour from '@/components/sections/product/ProductCardFour';
import TestimonialAboutCard from '@/components/sections/about/TestimonialAboutCard';
import TestimonialCardFive from '@/components/sections/testimonial/TestimonialCardFive';
import { ShieldCheck } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="bounce-effect"
        defaultTextAnimation="entrance-slide"
        borderRadius="rounded"
        contentWidth="smallMedium"
        sizing="mediumLargeSizeLargeTitles"
        background="circleGradient"
        cardStyle="solid"
        primaryButtonStyle="flat"
        secondaryButtonStyle="glass"
        headingFontWeight="extrabold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingOverlay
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
          name: "Services",
          id: "services",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="JTC Roofing"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroCarouselLogo
      logoText="JTC Roofing"
      description="Precision Roofing for Exceptional Homes. Specialists in Zinc, Cladding & Architectural Roofing Systems."
      buttons={[
        {
          text: "Get a Quote",
          href: "#contact",
        },
        {
          text: "View Projects",
          href: "#featured-project",
        },
      ]}
      slides={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/high-angle-shot-field-with-partially-gone-dry-because-changes-weather_181624-7787.jpg?_wi=1",
          imageAlt: "luxury zinc roofing architecture",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/man-walking-roof_1321-1041.jpg?_wi=1",
          imageAlt: "slate roof installation detail",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/roof-pattern_1203-2594.jpg?_wi=1",
          imageAlt: "modern luxury home roofing",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/abstract-city-building-shadows_23-2149283301.jpg?_wi=1",
          imageAlt: "metal cladding architectural lines",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/low-angle-photo-tall-building_250224-299.jpg?_wi=1",
          imageAlt: "standing seam roof close up",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/temple-silhouette-sunset_23-2152005838.jpg",
          imageAlt: "modern home roof line",
        },
      ]}
    />
  </div>

  <div id="trust-strip" data-section="trust-strip">
      <MetricCardSeven
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      metrics={[
        {
          id: "m1",
          value: "15+",
          title: "Years Experience",
          items: [
            "Proven expertise",
            "Long-term legacy",
          ],
        },
        {
          id: "m2",
          value: "Premium",
          title: "Materials Only",
          items: [
            "Top-tier zinc",
            "Durable slate",
          ],
        },
        {
          id: "m3",
          value: "100%",
          title: "Certified/Insured",
          items: [
            "Peace of mind",
            "Safety first",
          ],
        },
        {
          id: "m4",
          value: "Precision",
          title: "Installation",
          items: [
            "Flawless finish",
            "Expert detail",
          ],
        },
      ]}
      title="Unrivaled Expertise"
      description="Building trust through precision, materials, and service."
    />
  </div>

  <div id="about" data-section="about">
      <TestimonialAboutCard
      useInvertedBackground={true}
      tag="About Us"
      title="Built on Craftsmanship. Driven by Detail."
      description="JTC Roofing Company delivers high-end roofing solutions tailored to architectural builds and premium residential properties."
      subdescription="Every project is executed with precision, using industry-leading materials and techniques that ensure durability, performance, and visual impact."
      imageSrc="http://img.b2bpic.net/free-photo/construction-worker-working-outdoors-with-project_53876-47045.jpg"
      mediaAnimation="slide-up"
      imageAlt="professional roofing artisan"
      icon={ShieldCheck}
    />
  </div>

  <div id="services" data-section="services">
      <FeatureCardTwentySeven
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      features={[
        {
          id: "s1",
          title: "Zinc Roofing",
          descriptions: [
            "Clean lines.",
            "Modern finish.",
            "Built to last decades.",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/windows-building-textures_1203-7133.jpg",
          imageAlt: "luxury zinc roofing architecture",
        },
        {
          id: "s2",
          title: "Roof Cladding",
          descriptions: [
            "Architectural systems.",
            "Protection meets impact.",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/old-brown-roof-tile-pattern-background-texture_1150-21736.jpg",
          imageAlt: "slate roof installation detail",
        },
        {
          id: "s3",
          title: "Roof Installation",
          descriptions: [
            "Full-service installation.",
            "New build expertise.",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/low-angle-modern-house-roof-clouds_23-2149343646.jpg",
          imageAlt: "modern luxury home roofing",
        },
        {
          id: "s4",
          title: "Restoration",
          descriptions: [
            "Upgrade existing.",
            "Modern standards.",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/roof-section-urban-modern-building_122409-10.jpg",
          imageAlt: "metal cladding architectural lines",
        },
      ]}
      title="Specialist Services"
      description="Crafting premium roofing for every project phase."
    />
  </div>

  <div id="featured-project" data-section="featured-project">
      <ProductCardFour
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="one-large-left-three-stacked-right"
      useInvertedBackground={true}
      products={[
        {
          id: "p1",
          name: "Zinc Detail",
          price: "High Detail",
          variant: "Roofing",
          imageSrc: "http://img.b2bpic.net/free-photo/full-shot-roofers-working-with-helmets_23-2149343708.jpg",
          imageAlt: "barn conversion roofing project",
        },
        {
          id: "p2",
          name: "Roof Finish",
          price: "Flawless",
          variant: "Cladding",
          imageSrc: "http://img.b2bpic.net/free-photo/low-angle-shot-high-stone-bridge-with-clear-blue-sky_181624-1811.jpg",
          imageAlt: "standing seam roof close up",
        },
        {
          id: "p3",
          name: "Overall View",
          price: "Premium",
          variant: "Conversion",
          imageSrc: "http://img.b2bpic.net/free-photo/spirituality-reflected-modern-illuminated-architecture-design-generated-by-ai_188544-11198.jpg",
          imageAlt: "modern home roof line",
        },
        {
          id: "p4",
          name: "Cladding Edge",
          price: "Architectural",
          variant: "Cladding",
          imageSrc: "http://img.b2bpic.net/free-photo/view-coarse-plaster-surfaces_23-2148252825.jpg",
          imageAlt: "luxury zinc roofing architecture",
        },
        {
          id: "p5",
          name: "Roof Corner",
          price: "Durability",
          variant: "Roofing",
          imageSrc: "http://img.b2bpic.net/free-photo/concrete-building_1127-2031.jpg",
          imageAlt: "slate roof installation detail",
        },
        {
          id: "p6",
          name: "Installation View",
          price: "On-Time",
          variant: "Conversion",
          imageSrc: "http://img.b2bpic.net/free-photo/roof-tiles-from-building-city_23-2148798634.jpg",
          imageAlt: "modern luxury home roofing",
        },
      ]}
      title="Featured Project"
      description="Barn Conversion – VM Zinc Roofing & Cladding"
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardFive
      textboxLayout="split"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "t1",
          name: "Sarah Johnson",
          date: "3 years ago",
          title: "Barn Conversion",
          quote: "JTC roofing agreed to provide and fit a VM Zinc roof and cladding to our barn conversion project. The project was completed on time, at cost to a high standard.",
          tag: "Architectural",
          avatarSrc: "http://img.b2bpic.net/free-photo/people-spending-time-together-experiencing-time-expansion_23-2151338278.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/high-angle-shot-field-with-partially-gone-dry-because-changes-weather_181624-7787.jpg?_wi=2",
          imageAlt: "professional headshot modern",
        },
        {
          id: "t2",
          name: "Michael Chen",
          date: "2 years ago",
          title: "Home Renovation",
          quote: "Fantastic service. Flawless finish that stands the test of time.",
          tag: "Premium Residential",
          avatarSrc: "http://img.b2bpic.net/free-photo/woman-holding-cup-coffee-looking-her-boyfriend_23-2148363567.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/man-walking-roof_1321-1041.jpg?_wi=2",
          imageAlt: "professional headshot modern",
        },
        {
          id: "t3",
          name: "Emily R.",
          date: "1 year ago",
          title: "New Build",
          quote: "Expert team, professional site conduct, and incredible roofing quality.",
          tag: "New Build",
          avatarSrc: "http://img.b2bpic.net/free-photo/people-spending-time-together-experiencing-time-expansion_23-2151338280.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/roof-pattern_1203-2594.jpg?_wi=2",
          imageAlt: "professional headshot modern",
        },
        {
          id: "t4",
          name: "David K.",
          date: "6 months ago",
          title: "Restoration",
          quote: "Restored our existing structure perfectly. Highly recommend their craftsmanship.",
          tag: "Restoration",
          avatarSrc: "http://img.b2bpic.net/free-photo/two-architects-working-together-looking-tablet-with-blueprints-sitting-desk-modern-architectural-office-project-engineers-doing-teamwork-using-digital-device-table-with-scale-model_482257-37779.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/abstract-city-building-shadows_23-2149283301.jpg?_wi=2",
          imageAlt: "professional headshot modern",
        },
        {
          id: "t5",
          name: "Amanda P.",
          date: "2 months ago",
          title: "Cladding Project",
          quote: "High-ticket roofing work done with pure expertise. Great value.",
          tag: "Cladding",
          avatarSrc: "http://img.b2bpic.net/free-photo/couple-holding-hands-sofa-home_23-2147744902.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/low-angle-photo-tall-building_250224-299.jpg?_wi=2",
          imageAlt: "professional headshot modern",
        },
      ]}
      title="Client Feedback"
      description="Excellence delivered across the board."
    />
  </div>

  <div id="why-choose-jtc" data-section="why-choose-jtc">
      <FaqSplitText
      useInvertedBackground={true}
      faqs={[
        {
          id: "f1",
          title: "Precision standards",
          content: "Unmatched attention to installation detail.",
        },
        {
          id: "f2",
          title: "Premium materials",
          content: "We only source the highest grade zinc and slate.",
        },
        {
          id: "f3",
          title: "Durability focus",
          content: "Built to last decades of extreme weather.",
        },
        {
          id: "f4",
          title: "Transparent pricing",
          content: "Clear, honest estimates for every high-ticket project.",
        },
      ]}
      sideTitle="The Difference is in the Detail"
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplit
      useInvertedBackground={false}
      background={{
        variant: "gradient-bars",
      }}
      title="Let’s Build Something That Lasts"
      description="Speak with our team today to discuss your project."
      imageSrc="http://img.b2bpic.net/free-photo/window-building_74190-146.jpg"
      mediaAnimation="slide-up"
      tag="Contact"
      imageAlt="architectural roof detail night"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoReveal
      logoText="JTC Roofing"
      leftLink={{
        text: "Privacy Policy",
        href: "#",
      }}
      rightLink={{
        text: "Contact Us",
        href: "#contact",
      }}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
