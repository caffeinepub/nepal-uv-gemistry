import Section from '../components/Section';
import ProductCard from '../components/ProductCard';
import Seo from '../components/Seo';
import { BUSINESS } from '../content/business';
import { useGetCatalog } from '../hooks/useQueries';
import { backendProductToUI } from '../components/admin/contentTransforms';
import { Loader2 } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';

export default function ProductsPage() {
  const { data: catalog, isLoading, error } = useGetCatalog();

  const products = catalog ? catalog.map(backendProductToUI) : [];

  return (
    <>
      <Seo
        title="Products"
        description={`Browse our collection of handcrafted UV resin and epoxy resin products. From jewelry to home decor, find unique pieces made in ${BUSINESS.location}.`}
        path="/products"
      />

      <Section>
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Products</h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            Explore our range of handcrafted UV and epoxy resin items. Each piece is unique and made with care in
            Pokhara, Nepal.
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
              {error instanceof Error ? error.message : 'Failed to load products'}
            </AlertDescription>
          </Alert>
        )}

        {products.length === 0 && !isLoading && !error && (
          <Alert className="mb-8">
            <AlertDescription>No products available at the moment. Please check back later.</AlertDescription>
          </Alert>
        )}

        {products.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product, index) => (
              <ProductCard key={index} {...product} />
            ))}
          </div>
        )}

        <div className="mt-12 text-center">
          <p className="text-muted-foreground mb-4">
            Interested in a custom piece or have questions about our products?
          </p>
          <p className="text-lg">
            Contact us at{' '}
            <a href={`tel:${BUSINESS.phone}`} className="text-primary hover:underline font-medium">
              {BUSINESS.phone}
            </a>{' '}
            or{' '}
            <a href={`mailto:${BUSINESS.email}`} className="text-primary hover:underline font-medium">
              {BUSINESS.email}
            </a>
          </p>
        </div>
      </Section>
    </>
  );
}
