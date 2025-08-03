import { HeroSection } from "@/sections/hero-section";
import { SignatureBurgersCarousel } from "@/sections/signature-burgers-carousel";
import { WildingWednesdays } from "@/sections/wilding-wednesdays";
import { TestimonialsCarousel } from "@/sections/testimonials-carousel";
import { GalleryGrid } from "@/sections/gallery-grid";
import { InstagramCTA } from "@/sections/instagram-cta";
import { Footer } from "@/layouts/footer";
import { Navbar } from "@/layouts/navbar";
import { homepageContent } from "@/data/homepage-content";

export default function DripBurgersPage() {
  const { hero, signatureBurgers, testimonials, gallery, instagram } =
    homepageContent;

  return (
    <div className="min-h-screen bg-neutral-50">
      <Navbar />

      <HeroSection
        title={hero.title}
        subtitle={hero.subtitle}
        image={hero.image}
        ctaText={hero.ctaText}
      />

      <SignatureBurgersCarousel burgers={signatureBurgers.burgers} />

      <WildingWednesdays />

      <TestimonialsCarousel testimonials={testimonials.reviews} />

      <GalleryGrid images={gallery.images} />

      <InstagramCTA
        handle={instagram.handle}
        instagramPosts={instagram.posts}
      />

      <Footer />
    </div>
  );
}
