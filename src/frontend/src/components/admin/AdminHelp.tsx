import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Info } from 'lucide-react';

export default function AdminHelp() {
  return (
    <Card className="border-primary/20 bg-primary/5">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Info className="h-5 w-5" />
          Content Management Help
        </CardTitle>
        <CardDescription>How to manage your website content</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <h3 className="font-semibold mb-2">Products Management</h3>
          <p className="text-sm text-muted-foreground mb-2">
            Use the Products section below to add, edit, or remove products from your catalog. Each product includes:
          </p>
          <ul className="text-sm text-muted-foreground list-disc list-inside space-y-1 ml-2">
            <li><strong>Title:</strong> The product name displayed to customers</li>
            <li><strong>Teaser Text:</strong> A brief description of the product</li>
            <li><strong>Features:</strong> List of product features (one per line)</li>
            <li><strong>Images:</strong> Image paths or URLs (one per line)</li>
            <li><strong>Price Table:</strong> Pricing information with quantity, single price, and bulk price</li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold mb-2">Gallery Management</h3>
          <p className="text-sm text-muted-foreground mb-2">
            Add images to your gallery using one of two methods:
          </p>
          <ul className="text-sm text-muted-foreground list-disc list-inside space-y-1 ml-2">
            <li><strong>Upload Image File:</strong> Select a local image file from your computer. The file will be uploaded and stored securely.</li>
            <li><strong>Add Image URL/Path:</strong> Paste a website-accessible path or external URL (e.g., <code className="text-xs bg-muted px-1 py-0.5 rounded">/assets/generated/resin-gallery-1.dim_1024x1024.png</code> or <code className="text-xs bg-muted px-1 py-0.5 rounded">https://example.com/image.jpg</code>).</li>
          </ul>
          <p className="text-sm text-muted-foreground mt-2">
            Both methods work seamlessly. Uploaded images are automatically served by the backend, while URL/path references point to existing resources.
          </p>
        </div>

        <Alert>
          <AlertDescription className="text-sm">
            <strong>Tip:</strong> When uploading files, you can optionally add a description to help identify the image later. For URL/path entries, the description helps with accessibility and organization.
          </AlertDescription>
        </Alert>
      </CardContent>
    </Card>
  );
}
