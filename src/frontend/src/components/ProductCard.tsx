import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Link } from '@tanstack/react-router';

interface ProductCardProps {
  title: string;
  description: string;
  image?: string;
  price?: string;
}

export default function ProductCard({ title, description, image, price }: ProductCardProps) {
  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow">
      {image && (
        <div className="aspect-square overflow-hidden bg-muted">
          <img src={image} alt={title} className="h-full w-full object-cover hover:scale-105 transition-transform" />
        </div>
      )}
      <CardHeader>
        <CardTitle className="text-xl">{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardFooter className="flex items-center justify-between">
        <span className="text-lg font-semibold text-primary">{price || 'Contact for price'}</span>
        <Button asChild variant="outline" size="sm">
          <Link to="/contact">Inquire</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
