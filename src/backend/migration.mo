import Array "mo:core/Array";
import Storage "blob-storage/Storage";

module {
  type OldActor = {
    gallery : [Text];
  };

  type NewActor = {
    galleryImages : [GalleryImage];
  };

  type GalleryImage = {
    id : Text;
    file : ?Storage.ExternalBlob;
    metadata : Text;
  };

  public func run(old : OldActor) : NewActor {
    let newGallery = old.gallery.map<Text, GalleryImage>(
      func(id) { { id; file = null; metadata = ""; } }
    );
    { galleryImages = newGallery };
  };
};
