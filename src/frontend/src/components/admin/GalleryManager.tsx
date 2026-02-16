import { useState } from 'react';
import { useGetGalleryImages, useUploadGalleryImage } from '../../hooks/useQueries';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Loader2, Upload, Trash2, X } from 'lucide-react';
import { ExternalBlob } from '../../backend';

export default function GalleryManager() {
  const { data: galleryImages, isLoading, error } = useGetGalleryImages();
  const uploadImage = useUploadGalleryImage();
  const [uploadingIndex, setUploadingIndex] = useState<number | null>(null);
  const [uploadProgress, setUploadProgress] = useState<number>(0);
  const [newImageUrl, setNewImageUrl] = useState('');
  const [newImageMetadata, setNewImageMetadata] = useState('');

  const handleFileUpload = async (file: File, metadata: string) => {
    try {
      setUploadingIndex(-1); // -1 indicates new upload
      setUploadProgress(0);

      const bytes = new Uint8Array(await file.arrayBuffer());
      const id = `gallery-${Date.now()}-${Math.random().toString(36).substring(7)}`;
      
      const externalBlob = ExternalBlob.fromBytes(bytes).withUploadProgress((percentage) => {
        setUploadProgress(percentage);
      });

      await uploadImage.mutateAsync({ id, metadata, file: externalBlob });
      
      setNewImageUrl('');
      setNewImageMetadata('');
      setUploadProgress(0);
      setUploadingIndex(null);
    } catch (err) {
      console.error('Failed to upload image:', err);
      setUploadingIndex(null);
      setUploadProgress(0);
    }
  };

  const handleUrlSubmit = async () => {
    if (!newImageUrl.trim()) return;

    try {
      setUploadingIndex(-1);
      const id = `gallery-${Date.now()}-${Math.random().toString(36).substring(7)}`;
      const externalBlob = ExternalBlob.fromURL(newImageUrl);
      
      await uploadImage.mutateAsync({ 
        id, 
        metadata: newImageMetadata || newImageUrl.split('/').pop() || 'Gallery image', 
        file: externalBlob 
      });
      
      setNewImageUrl('');
      setNewImageMetadata('');
      setUploadingIndex(null);
    } catch (err) {
      console.error('Failed to add image URL:', err);
      setUploadingIndex(null);
    }
  };

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Gallery Management</CardTitle>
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
          <CardTitle>Gallery Management</CardTitle>
        </CardHeader>
        <CardContent>
          <Alert variant="destructive">
            <AlertDescription>
              {error instanceof Error ? error.message : 'Failed to load gallery'}
            </AlertDescription>
          </Alert>
        </CardContent>
      </Card>
    );
  }

  const isUploading = uploadingIndex !== null;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Gallery Management</CardTitle>
        <CardDescription>Upload images or add image URLs to your gallery</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex justify-between items-center">
          <p className="text-sm text-muted-foreground">
            {galleryImages?.length || 0} image{galleryImages?.length !== 1 ? 's' : ''} in gallery
          </p>
        </div>

        {/* Upload Section */}
        <div className="border rounded-lg p-4 space-y-4 bg-muted/30">
          <h3 className="font-semibold text-sm">Add New Image</h3>
          
          {/* File Upload */}
          <div className="space-y-2">
            <Label htmlFor="file-upload" className="text-sm">Upload Image File</Label>
            <div className="flex gap-2">
              <Input
                id="file-upload"
                type="file"
                accept="image/*"
                disabled={isUploading}
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) {
                    const metadata = newImageMetadata || file.name;
                    handleFileUpload(file, metadata);
                  }
                }}
                className="flex-1"
              />
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex-1 border-t" />
            <span className="text-xs text-muted-foreground">OR</span>
            <div className="flex-1 border-t" />
          </div>

          {/* URL Input */}
          <div className="space-y-2">
            <Label htmlFor="image-url" className="text-sm">Image URL/Path</Label>
            <Input
              id="image-url"
              value={newImageUrl}
              onChange={(e) => setNewImageUrl(e.target.value)}
              placeholder="/assets/generated/image.png or https://..."
              disabled={isUploading}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="image-metadata" className="text-sm">Description (optional)</Label>
            <Input
              id="image-metadata"
              value={newImageMetadata}
              onChange={(e) => setNewImageMetadata(e.target.value)}
              placeholder="Image description"
              disabled={isUploading}
            />
          </div>

          <Button 
            onClick={handleUrlSubmit} 
            disabled={!newImageUrl.trim() || isUploading}
            className="w-full"
          >
            {isUploading && uploadingIndex === -1 ? (
              <>
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                {uploadProgress > 0 ? `Uploading ${uploadProgress}%` : 'Adding...'}
              </>
            ) : (
              <>
                <Upload className="h-4 w-4 mr-2" />
                Add Image URL
              </>
            )}
          </Button>
        </div>

        {uploadImage.isError && (
          <Alert variant="destructive">
            <AlertDescription>
              {uploadImage.error instanceof Error ? uploadImage.error.message : 'Failed to upload image'}
            </AlertDescription>
          </Alert>
        )}

        {uploadImage.isSuccess && (
          <Alert>
            <AlertDescription>Image added successfully!</AlertDescription>
          </Alert>
        )}

        {/* Gallery Images List */}
        <div className="space-y-3">
          <h3 className="font-semibold text-sm">Current Gallery Images</h3>
          {galleryImages && galleryImages.length > 0 ? (
            galleryImages.map((image, index) => {
              const imageUrl = image.file ? image.file.getDirectURL() : '';
              
              return (
                <div key={image.id} className="flex gap-3 items-center p-3 border rounded-lg">
                  <span className="text-sm font-medium text-muted-foreground w-8">#{index + 1}</span>
                  
                  {imageUrl && (
                    <div className="w-16 h-16 rounded overflow-hidden bg-muted flex-shrink-0">
                      <img
                        src={imageUrl}
                        alt={image.metadata || `Gallery ${index + 1}`}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          e.currentTarget.style.display = 'none';
                        }}
                      />
                    </div>
                  )}
                  
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{image.metadata || 'Untitled'}</p>
                    <p className="text-xs text-muted-foreground truncate">ID: {image.id}</p>
                  </div>
                </div>
              );
            })
          ) : (
            <Alert>
              <AlertDescription>
                No images yet. Upload a file or add an image URL to get started.
              </AlertDescription>
            </Alert>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
