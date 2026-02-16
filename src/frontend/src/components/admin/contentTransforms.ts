import type { ProductItem } from '../../backend';

export interface UIProductItem {
  title: string;
  description: string;
  price?: string;
  image?: string;
}

// Transform backend ProductItem to simple UI format for ProductsPage
export function backendProductToUI(product: ProductItem): UIProductItem {
  return {
    title: product.title,
    description: product.teaserText,
    price: product.priceTable.length > 0 ? product.priceTable[0].singlePrice : undefined,
    image: product.images.length > 0 ? product.images[0] : undefined,
  };
}
