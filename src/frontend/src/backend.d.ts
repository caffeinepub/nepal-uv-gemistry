import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export class ExternalBlob {
    getBytes(): Promise<Uint8Array<ArrayBuffer>>;
    getDirectURL(): string;
    static fromURL(url: string): ExternalBlob;
    static fromBytes(blob: Uint8Array<ArrayBuffer>): ExternalBlob;
    withUploadProgress(onProgress: (percentage: number) => void): ExternalBlob;
}
export interface PriceTableEntry {
    bulkPrice: string;
    quantity: string;
    singlePrice: string;
}
export interface GalleryImage {
    id: string;
    metadata: string;
    file?: ExternalBlob;
}
export interface ProductItem {
    title: string;
    features: Array<string>;
    priceTable: Array<PriceTableEntry>;
    teaserText: string;
    images: Array<string>;
}
export interface ContactSubmission {
    contact: string;
    submitter: Principal;
    name: string;
    message: string;
}
export interface UserProfile {
    name: string;
}
export type ProductCatalog = Array<ProductItem>;
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    getAllSubmissions(): Promise<Array<ContactSubmission>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getCatalog(): Promise<ProductCatalog>;
    getGalleryImages(): Promise<Array<GalleryImage>>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    submitContactForm(name: string, contact: string, message: string): Promise<void>;
    updateCatalog(newCatalog: ProductCatalog): Promise<void>;
    uploadGalleryImage(id: string, metadata: string, file: ExternalBlob): Promise<void>;
}
