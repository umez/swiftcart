import Map "mo:core/Map";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import CartLib "../lib/cart";
import CartTypes "../types/cart";
import CommonTypes "../types/common";

mixin (
  accessControlState : AccessControl.AccessControlState,
  carts : Map.Map<CommonTypes.UserId, CartTypes.Cart>,
) {
  public query ({ caller }) func getCart() : async CartTypes.Cart {
    if (caller.isAnonymous()) {
      Runtime.trap("Unauthorized: Must be logged in to view cart");
    };
    CartLib.getCart(carts, caller)
  };

  public shared ({ caller }) func addToCart(productId : CommonTypes.ProductId, quantity : Nat) : async () {
    if (caller.isAnonymous()) {
      Runtime.trap("Unauthorized: Must be logged in to manage cart");
    };
    CartLib.addToCart(carts, caller, productId, quantity)
  };

  public shared ({ caller }) func removeFromCart(productId : CommonTypes.ProductId) : async () {
    if (caller.isAnonymous()) {
      Runtime.trap("Unauthorized: Must be logged in to manage cart");
    };
    CartLib.removeFromCart(carts, caller, productId)
  };

  public shared ({ caller }) func updateCartItem(productId : CommonTypes.ProductId, quantity : Nat) : async () {
    if (caller.isAnonymous()) {
      Runtime.trap("Unauthorized: Must be logged in to manage cart");
    };
    CartLib.updateCartItemQuantity(carts, caller, productId, quantity)
  };

  public shared ({ caller }) func clearCart() : async () {
    if (caller.isAnonymous()) {
      Runtime.trap("Unauthorized: Must be logged in to manage cart");
    };
    CartLib.clearCart(carts, caller)
  };
};
