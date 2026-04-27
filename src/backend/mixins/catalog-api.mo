import List "mo:core/List";
import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import CatalogLib "../lib/catalog";
import CatalogTypes "../types/catalog";
import CommonTypes "../types/common";

mixin (
  accessControlState : AccessControl.AccessControlState,
  categories : List.List<CatalogTypes.Category>,
  products : List.List<CatalogTypes.Product>,
  nextCategoryId : { var val : Nat },
  nextProductId : { var val : Nat },
) {
  // Categories
  public query func listCategories() : async [CatalogTypes.Category] {
    CatalogLib.listCategories(categories)
  };

  public query func getCategory(id : CommonTypes.CategoryId) : async ?CatalogTypes.Category {
    CatalogLib.getCategory(categories, id)
  };

  public shared ({ caller }) func createCategory(name : Text, icon : Text) : async CatalogTypes.Category {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can create categories");
    };
    CatalogLib.addCategory(categories, nextCategoryId, name, icon)
  };

  public shared ({ caller }) func updateCategory(id : CommonTypes.CategoryId, name : Text, icon : Text) : async Bool {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can update categories");
    };
    CatalogLib.updateCategory(categories, id, name, icon)
  };

  public shared ({ caller }) func deleteCategory(id : CommonTypes.CategoryId) : async Bool {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can delete categories");
    };
    CatalogLib.deleteCategory(categories, id)
  };

  // Products
  public query func listProducts() : async [CatalogTypes.Product] {
    CatalogLib.listProducts(products)
  };

  public query func getProduct(id : CommonTypes.ProductId) : async ?CatalogTypes.Product {
    CatalogLib.getProduct(products, id)
  };

  public query func listProductsByCategory(categoryId : CommonTypes.CategoryId) : async [CatalogTypes.Product] {
    CatalogLib.listProductsByCategory(products, categoryId)
  };

  public query func searchProducts(searchTerm : Text) : async [CatalogTypes.Product] {
    CatalogLib.searchProducts(products, searchTerm)
  };

  public shared ({ caller }) func createProduct(
    name : Text,
    description : Text,
    price : Nat,
    imageUrl : Text,
    categoryId : CommonTypes.CategoryId,
    stock : Nat,
  ) : async CatalogTypes.Product {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can create products");
    };
    CatalogLib.addProduct(products, nextProductId, name, description, price, imageUrl, categoryId, stock)
  };

  public shared ({ caller }) func updateProduct(
    id : CommonTypes.ProductId,
    name : Text,
    description : Text,
    price : Nat,
    imageUrl : Text,
    categoryId : CommonTypes.CategoryId,
    stock : Nat,
  ) : async Bool {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can update products");
    };
    CatalogLib.updateProduct(products, id, name, description, price, imageUrl, categoryId, stock)
  };

  public shared ({ caller }) func deleteProduct(id : CommonTypes.ProductId) : async Bool {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can delete products");
    };
    CatalogLib.deleteProduct(products, id)
  };

  public shared ({ caller }) func updateProductStock(id : CommonTypes.ProductId, newStock : Nat) : async Bool {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can update stock");
    };
    CatalogLib.updateStock(products, id, newStock)
  };
};
