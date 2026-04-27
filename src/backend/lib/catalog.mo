import List "mo:core/List";
import CatalogTypes "../types/catalog";
import CommonTypes "../types/common";

module {
  public func listCategories(
    categories : List.List<CatalogTypes.Category>
  ) : [CatalogTypes.Category] {
    categories.toArray()
  };

  public func getCategory(
    categories : List.List<CatalogTypes.Category>,
    id : CommonTypes.CategoryId,
  ) : ?CatalogTypes.Category {
    categories.find(func(c) { c.id == id })
  };

  public func addCategory(
    categories : List.List<CatalogTypes.Category>,
    nextId : { var val : Nat },
    name : Text,
    icon : Text,
  ) : CatalogTypes.Category {
    let cat : CatalogTypes.Category = { id = nextId.val; name; icon };
    nextId.val += 1;
    categories.add(cat);
    cat
  };

  public func updateCategory(
    categories : List.List<CatalogTypes.Category>,
    id : CommonTypes.CategoryId,
    name : Text,
    icon : Text,
  ) : Bool {
    switch (categories.findIndex(func(c) { c.id == id })) {
      case null false;
      case (?idx) {
        let existing = categories.at(idx);
        categories.put(idx, { existing with name; icon });
        true
      };
    }
  };

  public func deleteCategory(
    categories : List.List<CatalogTypes.Category>,
    id : CommonTypes.CategoryId,
  ) : Bool {
    let before = categories.size();
    let kept = categories.filter(func(c) { c.id != id });
    categories.clear();
    categories.append(kept);
    categories.size() < before
  };

  public func listProducts(
    products : List.List<CatalogTypes.Product>
  ) : [CatalogTypes.Product] {
    products.toArray()
  };

  public func getProduct(
    products : List.List<CatalogTypes.Product>,
    id : CommonTypes.ProductId,
  ) : ?CatalogTypes.Product {
    products.find(func(p) { p.id == id })
  };

  public func listProductsByCategory(
    products : List.List<CatalogTypes.Product>,
    categoryId : CommonTypes.CategoryId,
  ) : [CatalogTypes.Product] {
    products.filter(func(p) { p.categoryId == categoryId }).toArray()
  };

  public func searchProducts(
    products : List.List<CatalogTypes.Product>,
    searchTerm : Text,
  ) : [CatalogTypes.Product] {
    let lower = searchTerm.toLower();
    products.filter(func(p) {
      p.name.toLower().contains(#text lower) or
      p.description.toLower().contains(#text lower)
    }).toArray()
  };

  public func addProduct(
    products : List.List<CatalogTypes.Product>,
    nextId : { var val : Nat },
    name : Text,
    description : Text,
    price : Nat,
    imageUrl : Text,
    categoryId : CommonTypes.CategoryId,
    stock : Nat,
  ) : CatalogTypes.Product {
    let prod : CatalogTypes.Product = {
      id = nextId.val;
      name;
      description;
      price;
      imageUrl;
      categoryId;
      stock;
    };
    nextId.val += 1;
    products.add(prod);
    prod
  };

  public func updateProduct(
    products : List.List<CatalogTypes.Product>,
    id : CommonTypes.ProductId,
    name : Text,
    description : Text,
    price : Nat,
    imageUrl : Text,
    categoryId : CommonTypes.CategoryId,
    stock : Nat,
  ) : Bool {
    switch (products.findIndex(func(p) { p.id == id })) {
      case null false;
      case (?idx) {
        let existing = products.at(idx);
        products.put(idx, { existing with name; description; price; imageUrl; categoryId; stock });
        true
      };
    }
  };

  public func deleteProduct(
    products : List.List<CatalogTypes.Product>,
    id : CommonTypes.ProductId,
  ) : Bool {
    let before = products.size();
    let kept = products.filter(func(p) { p.id != id });
    products.clear();
    products.append(kept);
    products.size() < before
  };

  public func updateStock(
    products : List.List<CatalogTypes.Product>,
    id : CommonTypes.ProductId,
    newStock : Nat,
  ) : Bool {
    switch (products.findIndex(func(p) { p.id == id })) {
      case null false;
      case (?idx) {
        let existing = products.at(idx);
        products.put(idx, { existing with stock = newStock });
        true
      };
    }
  };

  // Decrement stock when an order is placed; returns false if insufficient stock
  public func deductStock(
    products : List.List<CatalogTypes.Product>,
    id : CommonTypes.ProductId,
    qty : Nat,
  ) : Bool {
    switch (products.findIndex(func(p) { p.id == id })) {
      case null false;
      case (?idx) {
        let existing = products.at(idx);
        if (existing.stock < qty) {
          false
        } else {
          products.put(idx, { existing with stock = existing.stock - qty });
          true
        }
      };
    }
  };
};
