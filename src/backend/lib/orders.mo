import List "mo:core/List";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";
import CartTypes "../types/cart";
import CatalogTypes "../types/catalog";
import CommonTypes "../types/common";
import OrderTypes "../types/orders";

module {
  public func createOrder(
    orders : List.List<OrderTypes.Order>,
    nextId : { var val : Nat },
    userId : CommonTypes.UserId,
    cartItems : [CartTypes.CartItem],
    products : List.List<CatalogTypes.Product>,
    deliveryAddress : Text,
    createdAt : CommonTypes.Timestamp,
  ) : OrderTypes.Order {
    if (cartItems.size() == 0) {
      Runtime.trap("Cart is empty");
    };

    let orderItems = List.fromArray<CartTypes.CartItem>(cartItems).map<CartTypes.CartItem, OrderTypes.OrderItem>(
      func(item) {
        switch (products.find(func(p) { p.id == item.productId })) {
          case (?prod) {
            {
              productId = item.productId;
              productName = prod.name;
              quantity = item.quantity;
              unitPrice = prod.price;
            }
          };
          case null {
            Runtime.trap("Product not found: " # item.productId.toText());
          };
        }
      }
    );

    let total = orderItems.foldLeft(
      0,
      func(acc, item) { acc + (item.unitPrice * item.quantity) }
    );

    let order : OrderTypes.Order = {
      id = nextId.val;
      userId;
      items = orderItems.toArray();
      total;
      status = #placed;
      deliveryAddress;
      createdAt;
    };
    nextId.val += 1;
    orders.add(order);
    order
  };

  public func getOrder(
    orders : List.List<OrderTypes.Order>,
    id : CommonTypes.OrderId,
  ) : ?OrderTypes.Order {
    orders.find(func(o) { o.id == id })
  };

  public func listOrdersByUser(
    orders : List.List<OrderTypes.Order>,
    userId : CommonTypes.UserId,
  ) : [OrderTypes.Order] {
    orders.filter(func(o) { o.userId == userId }).toArray()
  };

  public func listAllOrders(
    orders : List.List<OrderTypes.Order>
  ) : [OrderTypes.Order] {
    orders.toArray()
  };

  public func confirmOrder(
    orders : List.List<OrderTypes.Order>,
    id : CommonTypes.OrderId,
  ) : Bool {
    switch (orders.findIndex(func(o) { o.id == id })) {
      case null false;
      case (?idx) {
        let existing = orders.at(idx);
        orders.put(idx, { existing with status = #confirmed });
        true
      };
    }
  };
};
