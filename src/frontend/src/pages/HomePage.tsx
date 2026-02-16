import { Link } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { ArrowRight, Sparkles, Palette, Heart } from 'lucide-react';
import Section from '../components/Section';
import Seo from '../components/Seo';
import { BUSINESS } from '../content/business';

export default function HomePage() {
  return (
    <>
      <Seo
        title="Home"
        description={`${BUSINESS.description}. Discover unique UV resin and epoxy resin creations handcrafted in ${BUSINESS.location}.`}
        path="/"
      />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-amber-50 via-teal-50 to-background dark:from-amber-950/20 dark:via-teal-950/20 dark:to-background">
        <div className="container mx-auto px-4 py-20 md:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                Handcrafted Resin Art from the Heart of Nepal
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
                Discover unique UV and epoxy resin creations that blend traditional craftsmanship with modern artistry.
                Each piece is carefully handmade in Pokhara, Nepal.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button asChild size="lg" className="text-base">
                  <Link to="/products">
                    Explore Products <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="text-base">
                  <Link to="/gallery">View Gallery</Link>
                </Button>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-video rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="/assets/generated/resin-hero-banner.dim_1600x900.png"
                  alt="Beautiful UV and epoxy resin art"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <Section className="bg-muted/30">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose Nepal UV Gemistry</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Every piece we create is a testament to quality, creativity, and dedication
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center space-y-4">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-amber-100 dark:bg-amber-900/30">
              <Heart className="h-8 w-8 text-amber-600 dark:text-amber-400" />
            </div>
            <h3 className="text-xl font-semibold">Handcrafted with Love</h3>
            <p className="text-muted-foreground">
              Each item is meticulously crafted by hand, ensuring unique character and exceptional quality in every
              piece.
            </p>
          </div>

          <div className="text-center space-y-4">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-teal-100 dark:bg-teal-900/30">
              <Sparkles className="h-8 w-8 text-teal-600 dark:text-teal-400" />
            </div>
            <h3 className="text-xl font-semibold">Premium Materials</h3>
            <p className="text-muted-foreground">
              We use only high-quality UV and epoxy resins to create durable, beautiful pieces that stand the test of
              time.
            </p>
          </div>

          <div className="text-center space-y-4">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-purple-100 dark:bg-purple-900/30">
              <Palette className="h-8 w-8 text-purple-600 dark:text-purple-400" />
            </div>
            <h3 className="text-xl font-semibold">Custom Designs</h3>
            <p className="text-muted-foreground">
              Looking for something special? We offer custom designs tailored to your vision and preferences.
            </p>
          </div>
        </div>
      </Section>

      {/* CTA Section */}
      <Section>
        <div className="bg-gradient-to-r from-amber-500 to-teal-500 rounded-3xl p-12 md:p-16 text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Own a Unique Piece?</h2>
          <p className="text-lg md:text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Get in touch with us to discuss your ideas or place an order. We're here to bring your vision to life.
          </p>
          <Button asChild size="lg" variant="secondary" className="text-base">
            <Link to="/contact">
              Contact Us <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </Section>
    </>
  );
}
