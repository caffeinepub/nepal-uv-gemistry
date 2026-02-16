import Section from '../components/Section';
import Seo from '../components/Seo';
import { BUSINESS } from '../content/business';

export default function AboutPage() {
  return (
    <>
      <Seo
        title="About Us"
        description={`Learn about ${BUSINESS.name}, a handcrafted UV and epoxy resin art studio based in ${BUSINESS.location}. Discover our story and passion for resin craftsmanship.`}
        path="/about"
      />

      <Section>
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">About Nepal UV Gemistry</h1>
            <p className="text-lg md:text-xl text-muted-foreground">
              Crafting beauty, one resin piece at a time
            </p>
          </div>

          <div className="prose prose-lg dark:prose-invert max-w-none space-y-6">
            <div className="bg-muted/30 rounded-2xl p-8 md:p-12">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">Our Story</h2>
              <p className="text-muted-foreground leading-relaxed">
                Welcome to Nepal UV Gemistry, where artistry meets craftsmanship in the beautiful city of Pokhara,
                Nepal. We specialize in creating unique, handcrafted items using UV and epoxy resin, transforming raw
                materials into stunning works of art.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-amber-50 dark:bg-amber-950/20 rounded-xl p-6">
                <h3 className="text-xl font-semibold mb-3">Our Craft</h3>
                <p className="text-muted-foreground">
                  We work with premium UV and epoxy resins to create jewelry, home decor, accessories, and custom
                  pieces. Each item is carefully handcrafted with attention to detail, ensuring that no two pieces are
                  exactly alike.
                </p>
              </div>

              <div className="bg-teal-50 dark:bg-teal-950/20 rounded-xl p-6">
                <h3 className="text-xl font-semibold mb-3">Our Materials</h3>
                <p className="text-muted-foreground">
                  We use only high-quality UV and epoxy resins that are durable, non-toxic when cured, and produce
                  crystal-clear finishes. Our materials are carefully selected to ensure longevity and beauty in every
                  creation.
                </p>
              </div>
            </div>

            <div className="bg-muted/30 rounded-2xl p-8 md:p-12">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">Why Resin Art?</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Resin art offers endless possibilities for creativity. The medium allows us to capture colors, textures,
                and even natural elements in a way that creates truly unique pieces. Whether it's the swirling patterns
                in a piece of jewelry or the depth in a decorative item, resin brings a special magic to every creation.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Based in Pokhara, we draw inspiration from the natural beauty surrounding us - the mountains, lakes, and
                vibrant culture of Nepal. This inspiration flows into every piece we create, making each item a small
                piece of Nepal's artistic heritage.
              </p>
            </div>

            <div className="text-center bg-gradient-to-r from-amber-500 to-teal-500 rounded-2xl p-8 md:p-12 text-white">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">Let's Create Together</h2>
              <p className="text-lg mb-6 opacity-90">
                Whether you're looking for a unique gift, a custom piece, or want to add handcrafted art to your space,
                we'd love to hear from you.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <a
                  href={`tel:${BUSINESS.phone}`}
                  className="text-lg font-medium hover:underline"
                >
                  📞 {BUSINESS.phone}
                </a>
                <span className="hidden sm:inline">•</span>
                <a
                  href={`mailto:${BUSINESS.email}`}
                  className="text-lg font-medium hover:underline break-all"
                >
                  ✉️ {BUSINESS.email}
                </a>
              </div>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
