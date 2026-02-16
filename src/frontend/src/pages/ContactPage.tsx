import Section from '../components/Section';
import ContactForm from '../components/ContactForm';
import Seo from '../components/Seo';
import { BUSINESS } from '../content/business';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export default function ContactPage() {
  return (
    <>
      <Seo
        title="Contact Us"
        description={`Get in touch with ${BUSINESS.name}. Located in ${BUSINESS.location}. Call us at ${BUSINESS.phone} or email ${BUSINESS.email}.`}
        path="/contact"
      />

      <Section>
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Contact Us</h1>
            <p className="text-lg md:text-xl text-muted-foreground">
              We'd love to hear from you. Reach out with any questions or custom requests.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {/* Contact Information */}
            <div className="space-y-6">
              <div className="bg-muted/30 rounded-xl p-6">
                <h2 className="text-2xl font-semibold mb-6">Get in Touch</h2>

                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                      <MapPin className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-medium mb-1">Location</h3>
                      <p className="text-muted-foreground">{BUSINESS.location}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                      <Phone className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-medium mb-1">Phone</h3>
                      <a
                        href={`tel:${BUSINESS.phone}`}
                        className="text-muted-foreground hover:text-primary transition-colors"
                      >
                        {BUSINESS.phone}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                      <Mail className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-medium mb-1">Email</h3>
                      <a
                        href={`mailto:${BUSINESS.email}`}
                        className="text-muted-foreground hover:text-primary transition-colors break-all"
                      >
                        {BUSINESS.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                      <Clock className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-medium mb-1">Response Time</h3>
                      <p className="text-muted-foreground">We typically respond within 24 hours</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-amber-50 to-teal-50 dark:from-amber-950/20 dark:to-teal-950/20 rounded-xl p-6">
                <h3 className="font-semibold mb-2">Custom Orders Welcome</h3>
                <p className="text-sm text-muted-foreground">
                  Looking for something specific? We love creating custom pieces tailored to your vision. Share your
                  ideas with us!
                </p>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <ContactForm />
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
