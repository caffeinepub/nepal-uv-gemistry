import { useState } from 'react';
import { useGetCatalog, useUpdateCatalog } from '../../hooks/useQueries';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Loader2, Plus, Trash2, Save, X } from 'lucide-react';
import type { ProductItem, PriceTableEntry } from '../../backend';

export default function ProductsManager() {
  const { data: catalog, isLoading, error } = useGetCatalog();
  const updateCatalog = useUpdateCatalog();
  const [editingProducts, setEditingProducts] = useState<ProductItem[]>([]);
  const [isEditing, setIsEditing] = useState(false);

  const startEditing = () => {
    if (catalog) {
      setEditingProducts(JSON.parse(JSON.stringify(catalog)));
      setIsEditing(true);
    }
  };

  const cancelEditing = () => {
    setEditingProducts([]);
    setIsEditing(false);
  };

  const saveChanges = async () => {
    try {
      await updateCatalog.mutateAsync(editingProducts);
      setIsEditing(false);
      setEditingProducts([]);
    } catch (err) {
      console.error('Failed to update catalog:', err);
    }
  };

  const addProduct = () => {
    const newProduct: ProductItem = {
      title: '',
      teaserText: '',
      features: [],
      images: [],
      priceTable: [],
    };
    setEditingProducts([...editingProducts, newProduct]);
  };

  const removeProduct = (index: number) => {
    setEditingProducts(editingProducts.filter((_, i) => i !== index));
  };

  const updateProduct = (index: number, field: keyof ProductItem, value: any) => {
    const updated = [...editingProducts];
    updated[index] = { ...updated[index], [field]: value };
    setEditingProducts(updated);
  };

  const addPriceEntry = (productIndex: number) => {
    const updated = [...editingProducts];
    updated[productIndex].priceTable.push({
      quantity: '',
      singlePrice: '',
      bulkPrice: '',
    });
    setEditingProducts(updated);
  };

  const removePriceEntry = (productIndex: number, priceIndex: number) => {
    const updated = [...editingProducts];
    updated[productIndex].priceTable = updated[productIndex].priceTable.filter((_, i) => i !== priceIndex);
    setEditingProducts(updated);
  };

  const updatePriceEntry = (productIndex: number, priceIndex: number, field: keyof PriceTableEntry, value: string) => {
    const updated = [...editingProducts];
    updated[productIndex].priceTable[priceIndex] = {
      ...updated[productIndex].priceTable[priceIndex],
      [field]: value,
    };
    setEditingProducts(updated);
  };

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Products Management</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-center py-8">
            <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
          </div>
        </CardContent>
      </Card>
    );
  }

  if (error) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Products Management</CardTitle>
        </CardHeader>
        <CardContent>
          <Alert variant="destructive">
            <AlertDescription>
              {error instanceof Error ? error.message : 'Failed to load products'}
            </AlertDescription>
          </Alert>
        </CardContent>
      </Card>
    );
  }

  const productsToDisplay = isEditing ? editingProducts : catalog || [];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Products Management</CardTitle>
        <CardDescription>Manage your product catalog</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {!isEditing && (
          <div className="flex justify-between items-center">
            <p className="text-sm text-muted-foreground">
              {catalog?.length || 0} product{catalog?.length !== 1 ? 's' : ''} in catalog
            </p>
            <Button onClick={startEditing}>Edit Products</Button>
          </div>
        )}

        {isEditing && (
          <div className="flex gap-2 flex-wrap">
            <Button onClick={addProduct} variant="outline" size="sm">
              <Plus className="h-4 w-4 mr-2" />
              Add Product
            </Button>
            <Button onClick={saveChanges} disabled={updateCatalog.isPending} size="sm">
              {updateCatalog.isPending ? (
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
              ) : (
                <Save className="h-4 w-4 mr-2" />
              )}
              Save Changes
            </Button>
            <Button onClick={cancelEditing} variant="outline" size="sm">
              <X className="h-4 w-4 mr-2" />
              Cancel
            </Button>
          </div>
        )}

        {updateCatalog.isError && (
          <Alert variant="destructive">
            <AlertDescription>
              {updateCatalog.error instanceof Error ? updateCatalog.error.message : 'Failed to update catalog'}
            </AlertDescription>
          </Alert>
        )}

        {updateCatalog.isSuccess && (
          <Alert>
            <AlertDescription>Products updated successfully!</AlertDescription>
          </Alert>
        )}

        <div className="space-y-6">
          {productsToDisplay.map((product, index) => (
            <Card key={index} className="border-2">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <CardTitle className="text-lg">
                    {isEditing ? `Product ${index + 1}` : product.title || `Product ${index + 1}`}
                  </CardTitle>
                  {isEditing && (
                    <Button
                      onClick={() => removeProduct(index)}
                      variant="destructive"
                      size="sm"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  )}
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {isEditing ? (
                  <>
                    <div>
                      <Label htmlFor={`title-${index}`}>Title</Label>
                      <Input
                        id={`title-${index}`}
                        value={product.title}
                        onChange={(e) => updateProduct(index, 'title', e.target.value)}
                        placeholder="Product title"
                      />
                    </div>

                    <div>
                      <Label htmlFor={`teaser-${index}`}>Description (Teaser Text)</Label>
                      <Textarea
                        id={`teaser-${index}`}
                        value={product.teaserText}
                        onChange={(e) => updateProduct(index, 'teaserText', e.target.value)}
                        placeholder="Brief product description"
                        rows={3}
                      />
                    </div>

                    <div>
                      <Label htmlFor={`features-${index}`}>Features (one per line)</Label>
                      <Textarea
                        id={`features-${index}`}
                        value={product.features.join('\n')}
                        onChange={(e) => updateProduct(index, 'features', e.target.value.split('\n'))}
                        placeholder="Feature 1&#10;Feature 2&#10;Feature 3"
                        rows={4}
                      />
                    </div>

                    <div>
                      <Label htmlFor={`images-${index}`}>Image Paths (one per line)</Label>
                      <Textarea
                        id={`images-${index}`}
                        value={product.images.join('\n')}
                        onChange={(e) => updateProduct(index, 'images', e.target.value.split('\n').filter(s => s.trim()))}
                        placeholder="/assets/generated/image1.png&#10;/assets/generated/image2.png"
                        rows={3}
                      />
                    </div>

                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <Label>Price Table</Label>
                        <Button
                          onClick={() => addPriceEntry(index)}
                          variant="outline"
                          size="sm"
                        >
                          <Plus className="h-3 w-3 mr-1" />
                          Add Price
                        </Button>
                      </div>
                      <div className="space-y-2">
                        {product.priceTable.map((priceEntry, priceIndex) => (
                          <div key={priceIndex} className="flex gap-2 items-end">
                            <div className="flex-1">
                              <Label className="text-xs">Quantity</Label>
                              <Input
                                value={priceEntry.quantity}
                                onChange={(e) => updatePriceEntry(index, priceIndex, 'quantity', e.target.value)}
                                placeholder="1 item"
                                size={1}
                              />
                            </div>
                            <div className="flex-1">
                              <Label className="text-xs">Single Price</Label>
                              <Input
                                value={priceEntry.singlePrice}
                                onChange={(e) => updatePriceEntry(index, priceIndex, 'singlePrice', e.target.value)}
                                placeholder="9.90"
                                size={1}
                              />
                            </div>
                            <div className="flex-1">
                              <Label className="text-xs">Bulk Price</Label>
                              <Input
                                value={priceEntry.bulkPrice}
                                onChange={(e) => updatePriceEntry(index, priceIndex, 'bulkPrice', e.target.value)}
                                placeholder="49.90"
                                size={1}
                              />
                            </div>
                            <Button
                              onClick={() => removePriceEntry(index, priceIndex)}
                              variant="ghost"
                              size="sm"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        ))}
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    <div>
                      <p className="text-sm font-medium">Description:</p>
                      <p className="text-sm text-muted-foreground">{product.teaserText}</p>
                    </div>
                    {product.features.length > 0 && (
                      <div>
                        <p className="text-sm font-medium">Features:</p>
                        <ul className="text-sm text-muted-foreground list-disc list-inside">
                          {product.features.map((feature, i) => (
                            <li key={i}>{feature}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                    {product.images.length > 0 && (
                      <div>
                        <p className="text-sm font-medium">Images: {product.images.length}</p>
                      </div>
                    )}
                    {product.priceTable.length > 0 && (
                      <div>
                        <p className="text-sm font-medium">Prices: {product.priceTable.length} entries</p>
                      </div>
                    )}
                  </>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        {productsToDisplay.length === 0 && (
          <Alert>
            <AlertDescription>
              No products yet. {isEditing && 'Click "Add Product" to create your first product.'}
            </AlertDescription>
          </Alert>
        )}
      </CardContent>
    </Card>
  );
}
