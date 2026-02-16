import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { UserProfile, ContactSubmission, UserRole, ProductCatalog, GalleryImage, ExternalBlob } from '../backend';

// User Profile Queries
export function useGetCallerUserProfile() {
  const { actor, isFetching: actorFetching } = useActor();

  const query = useQuery<UserProfile | null>({
    queryKey: ['currentUserProfile'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.getCallerUserProfile();
    },
    enabled: !!actor && !actorFetching,
    retry: false,
  });

  return {
    ...query,
    isLoading: actorFetching || query.isLoading,
    isFetched: !!actor && query.isFetched,
  };
}

export function useSaveCallerUserProfile() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (profile: UserProfile) => {
      if (!actor) throw new Error('Actor not available');
      return actor.saveCallerUserProfile(profile);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['currentUserProfile'] });
    },
  });
}

// User Role Queries
export function useGetCallerUserRole() {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<UserRole>({
    queryKey: ['currentUserRole'],
    queryFn: async () => {
      if (!actor) return 'guest' as UserRole;
      return actor.getCallerUserRole();
    },
    enabled: !!actor && !actorFetching,
  });
}

// Contact Form Mutations
export function useSubmitContactForm() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ name, contact, message }: { name: string; contact: string; message: string }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.submitContactForm(name, contact, message);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['contactSubmissions'] });
    },
  });
}

// Admin Queries
export function useGetAllSubmissions() {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<ContactSubmission[]>({
    queryKey: ['contactSubmissions'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.getAllSubmissions();
    },
    enabled: !!actor && !actorFetching,
  });
}

// Product Catalog Queries
export function useGetCatalog() {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<ProductCatalog>({
    queryKey: ['productCatalog'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.getCatalog();
    },
    enabled: !!actor && !actorFetching,
  });
}

export function useUpdateCatalog() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (newCatalog: ProductCatalog) => {
      if (!actor) throw new Error('Actor not available');
      return actor.updateCatalog(newCatalog);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['productCatalog'] });
    },
  });
}

// Gallery Queries
export function useGetGalleryImages() {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<GalleryImage[]>({
    queryKey: ['galleryImages'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.getGalleryImages();
    },
    enabled: !!actor && !actorFetching,
  });
}

export function useUploadGalleryImage() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, metadata, file }: { id: string; metadata: string; file: ExternalBlob }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.uploadGalleryImage(id, metadata, file);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['galleryImages'] });
    },
    onError: (error) => {
      console.error('Upload error:', error);
      throw error;
    },
  });
}
