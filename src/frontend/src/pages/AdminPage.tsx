import { useGetAllSubmissions } from '../hooks/useQueries';
import AdminGuard from '../components/AdminGuard';
import Section from '../components/Section';
import Seo from '../components/Seo';
import AdminHelp from '../components/admin/AdminHelp';
import ProductsManager from '../components/admin/ProductsManager';
import GalleryManager from '../components/admin/GalleryManager';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Loader2, Mail, User, MessageSquare } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';

export default function AdminPage() {
  const { data: submissions, isLoading, error } = useGetAllSubmissions();

  return (
    <AdminGuard>
      <Seo title="Admin Dashboard" description="Manage website content and view submissions" path="/admin" />

      <Section>
        <div className="max-w-6xl mx-auto">
          <div className="mb-8">
            <h1 className="text-4xl font-bold mb-2">Admin Dashboard</h1>
            <p className="text-muted-foreground">Manage your website content and view contact submissions</p>
          </div>

          <div className="mb-8">
            <AdminHelp />
          </div>

          <Tabs defaultValue="products" className="space-y-6">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="products">Products</TabsTrigger>
              <TabsTrigger value="gallery">Gallery</TabsTrigger>
              <TabsTrigger value="submissions">Submissions</TabsTrigger>
            </TabsList>

            <TabsContent value="products">
              <ProductsManager />
            </TabsContent>

            <TabsContent value="gallery">
              <GalleryManager />
            </TabsContent>

            <TabsContent value="submissions">
              <Card>
                <CardHeader>
                  <CardTitle>Contact Form Submissions</CardTitle>
                  <CardDescription>View all contact form submissions</CardDescription>
                </CardHeader>
                <CardContent>
                  {isLoading && (
                    <div className="flex items-center justify-center py-12">
                      <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                    </div>
                  )}

                  {error && (
                    <Alert variant="destructive">
                      <AlertDescription>
                        {error instanceof Error ? error.message : 'Failed to load submissions'}
                      </AlertDescription>
                    </Alert>
                  )}

                  {submissions && submissions.length === 0 && (
                    <Alert>
                      <AlertDescription>No contact form submissions yet.</AlertDescription>
                    </Alert>
                  )}

                  {submissions && submissions.length > 0 && (
                    <div className="space-y-4">
                      <p className="text-sm text-muted-foreground">Total submissions: {submissions.length}</p>

                      {submissions
                        .slice()
                        .reverse()
                        .map((submission, index) => (
                          <Card key={index}>
                            <CardHeader>
                              <CardTitle className="flex items-center gap-2">
                                <User className="h-5 w-5" />
                                {submission.name}
                              </CardTitle>
                              <CardDescription className="flex flex-col gap-1">
                                <span className="flex items-center gap-2">
                                  <Mail className="h-4 w-4" />
                                  {submission.contact}
                                </span>
                                <span className="text-xs">Principal: {submission.submitter.toString()}</span>
                              </CardDescription>
                            </CardHeader>
                            <CardContent>
                              <div className="flex items-start gap-2">
                                <MessageSquare className="h-5 w-5 text-muted-foreground flex-shrink-0 mt-0.5" />
                                <p className="text-sm whitespace-pre-wrap">{submission.message}</p>
                              </div>
                            </CardContent>
                          </Card>
                        ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </Section>
    </AdminGuard>
  );
}
