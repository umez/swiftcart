import List "mo:core/List";
import Map "mo:core/Map";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";
import AccessControl "mo:caffeineai-authorization/access-control";
import CartLib "../lib/cart";
import CatalogLib "../lib/catalog";
import OrderLib "../lib/orders";
import CartTypes "../types/cart";
import CatalogTypes "../types/catalog";
import CommonTypes "../types/common";
import OrderTypes "../types/orders";

mixin (
  accessControlState : AccessControl.AccessControlState,
  orders : List.List<OrderTypes.Order>,
  carts : Map.Map<CommonTypes.UserId, CartTypes.Cart>,
  products : List.List<CatalogTypes.Product>,
  nextOrderId : { var val : Nat },
) {
  public shared ({ caller }) func placeOrder(deliveryAddress : Text) : async OrderTypes.Order {
    if (caller.isAnonymous()) {
      Runtime.trap("Unauthorized: Must be logged in to place orders");
    };
    let cart = CartLib.getCart(carts, caller);
    if (cart.items.size() == 0) {
      Runtime.trap("Cart is empty");
    };
    // Deduct stock for each item
    for (item in cart.items.vals()) {
      let ok = CatalogLib.deductStock(products, item.productId, item.quantity);
      if (not ok) {
        Runtime.trap("Insufficient stock for product: " # item.productId.toText());
      };
    };
    let order = OrderLib.createOrder(orders, nextOrderId, caller, cart.items, products, deliveryAddress, Time.now());
    CartLib.clearCart(carts, caller);
    order
  };

  public query ({ caller }) func getOrder(id : CommonTypes.OrderId) : async ?OrderTypes.Order {
    if (caller.isAnonymous()) {
      Runtime.trap("Unauthorized: Must be logged in to view orders");
    };
    switch (OrderLib.getOrder(orders, id)) {
      case null null;
      case (?order) {
        if (order.userId == caller or AccessControl.isAdmin(accessControlState, caller)) {
          ?order
        } else {
          Runtime.trap("Unauthorized: Cannot view another user's order");
        }
      };
    }
  };

  public query ({ caller }) func listOrders() : async [OrderTypes.Order] {
    if (caller.isAnonymous()) {
      Runtime.trap("Unauthorized: Must be logged in to view orders");
    };
    OrderLib.listOrdersByUser(orders, caller)
  };

  public query ({ caller }) func listAllOrders() : async [OrderTypes.Order] {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can view all orders");
    };
    OrderLib.listAllOrders(orders)
  };

  public shared ({ caller }) func confirmOrder(id : CommonTypes.OrderId) : async Bool {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can confirm orders");
    };
    OrderLib.confirmOrder(orders, id)
  };
};
