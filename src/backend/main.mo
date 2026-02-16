import Map "mo:core/Map";
import Array "mo:core/Array";
import Principal "mo:core/Principal";
import Text "mo:core/Text";
import Runtime "mo:core/Runtime";
import MixinAuthorization "authorization/MixinAuthorization";
import Storage "blob-storage/Storage";
import MixinStorage "blob-storage/Mixin";
import AccessControl "authorization/access-control";
import Migration "migration";

(with migration = Migration.run)
actor {
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);
  include MixinStorage();

  public type UserProfile = {
    name : Text;
  };

  public type ContactSubmission = {
    submitter : Principal;
    name : Text;
    contact : Text;
    message : Text;
  };

  public type ProductCatalog = [ProductItem];

  public type ProductItem = {
    title : Text;
    teaserText : Text;
    features : [Text];
    images : [Text];
    priceTable : [PriceTableEntry];
  };

  public type PriceTableEntry = {
    quantity : Text;
    singlePrice : Text;
    bulkPrice : Text;
  };

  public type GalleryImage = {
    id : Text;
    file : ?Storage.ExternalBlob;
    metadata : Text;
  };

  let userProfiles = Map.empty<Principal, UserProfile>();
  var submissions : [ContactSubmission] = [];
  var galleryImages : [GalleryImage] = [];

  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (not caller.equal(user) and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  public shared ({ caller }) func submitContactForm(name : Text, contact : Text, message : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only registered users can submit contact forms");
    };

    let submission : ContactSubmission = {
      submitter = caller;
      name = name;
      contact = contact;
      message = message;
    };

    submissions := submissions.concat([submission]);
  };

  public query ({ caller }) func getAllSubmissions() : async [ContactSubmission] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can view submissions");
    };
    submissions;
  };

  public shared ({ caller }) func uploadGalleryImage(id : Text, metadata : Text, file : Storage.ExternalBlob) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can upload gallery images");
    };

    let newImage : GalleryImage = {
      id;
      file = ?file;
      metadata;
    };
    galleryImages := galleryImages.concat([newImage]);
  };

  public query func getGalleryImages() : async [GalleryImage] {
    galleryImages;
  };

  var catalog : ProductCatalog = [
    {
      title = "Wall or window decoration with 4 (with eye) up to 7 glass discs (without eye)";
      teaserText = "Handcrafted wall or window decoration featuring four glass discs (with eye) or up to seven without. Designed for hanging from a nail or hook through the provided eyelet. Inspired by natural beauty and created with precision using a hand router.";
      features = ["Sturdy eyelet on top disc for hanging", "Purely ornamental, not for holding weight", "Rune symbols", "Porcelain\nhand-sculpted porcelain figures with high fire shrinkage ratio", "Porcelain for aesthetics, not for strength"];
      images = [
        "discs_chain_4_pieces_with_eye",
        "discs_chain_5_pieces_full_view",
        "discs_chain_7_pieces_detail",
        "discs_chain_hanging_example",
      ];
      priceTable = [
        {
          quantity = "4 discs (with eye)";
          singlePrice = "-";
          bulkPrice = "39.90";
        },
        {
          quantity = "5 discs";
          singlePrice = "-";
          bulkPrice = "47.90";
        },
        {
          quantity = "6 discs";
          singlePrice = "-";
          bulkPrice = "54.90";
        },
        {
          quantity = "7 discs";
          singlePrice = "-";
          bulkPrice = "61.90";
        },
      ];
    },
    {
      title = "Coaster for hot drinks made from solid wood";
      teaserText = "Protect your surfaces with these beautiful and functional wooden coasters. Designed for hot beverages, featuring intricate patterns and robust craftsmanship.";
      features = [
        "Solid wood construction",
        "Heat-resistant design for hot drinks",
        "Elegant patterns and finishes",
        "Perfect for both everyday use and special occasions",
        "Variety of styles and wood types available",
      ];
      images = [
        "single_coaster_example",
        "set_of_coasters_display",
        "coaster_texture_detail",
        "coasters_in_use",
      ];
      priceTable = [
        {
          quantity = "1 coaster";
          singlePrice = "6,90";
          bulkPrice = "-";
        },
        {
          quantity = "6 coaster set";
          singlePrice = "-";
          bulkPrice = "39.90";
        },
      ];
    },
    {
      title = "Eucalyptus Tree Vase Stand with integrated glass vase";
      teaserText = "Inspired by the majestic eucalyptus tree, this unique vase stand features a combining functionality with artistic design. The embedded glass vase allows you to display your favorite flowers while enjoying the natural beauty of the wood.";
      features = [
        "Organic eucalyptus tree-inspired design",
        "Polished wooden finish",
        "Integrated glass vase for fresh or dried flowers",
        "Sturdy construction for stability",
        "Brings natural beauty to your home décor",
      ];
      images = [
        "eucalyptus_vase_stand_front",
        "eucalyptus_vase_stand_side",
        "vase_close_up",
        "decorative_flower_arrangement_with_vase",
      ];
      priceTable = [
        {
          quantity = "1 vase stand with glass insert";
          singlePrice = "69,90";
          bulkPrice = "-";
        },
      ];
    },
    {
      title = "Maple Tree Inlay Wall Decoration";
      teaserText = "Stunning wall décor piece crafted using the inlay technique, inspired by the delicate beauty of maple trees with a focus on vibrant orange hues. Perfect for autumn lovers and those who appreciate intricate woodworking.";
      features = [
        "Detailed maple leaf and tree design",
        "Expertly crafted using inlay techniques",
        "Rich orange color palette reminiscent of autumn foliage",
        "High-quality wooden materials",
        "Eye-catching, artistic addition to any space",
        "Ready to hang with secure mounting hardware",
      ];
      images = [
        "maple_tree_inlay_close_up",
        "full_view_on_wall",
        "design_detail",
      ];
      priceTable = [
        {
          quantity = "1 wall decoration";
          singlePrice = "89,90";
          bulkPrice = "-";
        },
      ];
    },
  ];

  public shared ({ caller }) func updateCatalog(newCatalog : ProductCatalog) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can update the product catalog");
    };
    catalog := newCatalog;
  };

  public query func getCatalog() : async ProductCatalog {
    catalog;
  };
};
