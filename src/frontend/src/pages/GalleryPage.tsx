import Section from '../components/Section';
import Seo from '../components/Seo';
import { BUSINESS } from '../content/business';
import { useGetGalleryImages } from '../hooks/useQueries';
import { Loader2 } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';

export default function GalleryPage() {
  const { data: galleryImages, isLoading, error } = useGetGalleryImages();

  return (
    <>
      <Seo
        title="Gallery"
        description={`View our gallery of handcrafted UV and epoxy resin art. See the beautiful pieces we create in ${BUSINESS.location}.`}
        path="/gallery"
      />

      <Section>
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Gallery</h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            Take a look at some of our favorite creations. Each piece showcases the beauty and versatility of UV and
            epoxy resin art.
          </p>
        </div>

        {isLoading && (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
          </div>
        )}

        {error && (
          <Alert variant="destructive" className="mb-8">
            <AlertDescription>
              {error instanceof Error ? error.message : 'Failed to load gallery'}
            </AlertDescription>
          </Alert>
        )}

        {galleryImages && galleryImages.length === 0 && !isLoading && !error && (
          <Alert className="mb-8">
            <AlertDescription>No gallery images available at the moment. Please check back later.</AlertDescription>
          </Alert>
        )}

        {galleryImages && galleryImages.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryImages.map((image, index) => {
              const imageUrl = image.file ? image.file.getDirectURL() : '';
              
              return (
                <div
                  key={image.id}
                  className="aspect-square overflow-hidden rounded-xl bg-muted shadow-md hover:shadow-xl transition-shadow"
                >
                  {imageUrl && (
                    <img
                      src={imageUrl}
                      alt={image.metadata || `Gallery image ${index + 1}`}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                    />
                  )}
                </div>
              );
            })}
          </div>
        )}

        <div className="mt-12 text-center">
          <p className="text-muted-foreground">
            These are just a few examples of what we can create. Every piece is unique and can be customized to your
            preferences.
          </p>
        </div>
      </Section>
    </>
  );
}
