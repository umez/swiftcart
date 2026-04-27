import Common "common";

module {
  public type Category = {
    id : Common.CategoryId;
    name : Text;
    icon : Text;
  };

  public type Product = {
    id : Common.ProductId;
    name : Text;
    description : Text;
    price : Nat;
    imageUrl : Text;
    categoryId : Common.CategoryId;
    stock : Nat;
  };
};
