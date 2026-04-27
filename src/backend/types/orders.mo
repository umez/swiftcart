import Common "common";

module {
  public type OrderStatus = {
    #placed;
    #confirmed;
  };

  public type OrderItem = {
    productId : Common.ProductId;
    productName : Text;
    quantity : Nat;
    unitPrice : Nat;
  };

  public type Order = {
    id : Common.OrderId;
    userId : Common.UserId;
    items : [OrderItem];
    total : Nat;
    status : OrderStatus;
    deliveryAddress : Text;
    createdAt : Common.Timestamp;
  };
};
