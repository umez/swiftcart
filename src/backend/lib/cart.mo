import List "mo:core/List";
import Map "mo:core/Map";
import CartTypes "../types/cart";
import CommonTypes "../types/common";

module {
  public func getCart(
    carts : Map.Map<CommonTypes.UserId, CartTypes.Cart>,
    userId : CommonTypes.UserId,
  ) : CartTypes.Cart {
    switch (carts.get(userId)) {
      case (?cart) cart;
      case null { { userId; items = [] } };
    }
  };

  public func addToCart(
    carts : Map.Map<CommonTypes.UserId, CartTypes.Cart>,
    userId : CommonTypes.UserId,
    productId : CommonTypes.ProductId,
    quantity : Nat,
  ) : () {
    let existing = getCart(carts, userId);
    let items = List.fromArray<CartTypes.CartItem>(existing.items);
    switch (items.findIndex(func(i) { i.productId == productId })) {
      case (?idx) {
        let item = items.at(idx);
        items.put(idx, { item with quantity = item.quantity + quantity });
      };
      case null {
        items.add({ productId; quantity });
      };
    };
    carts.add(userId, { existing with items = items.toArray() });
  };

  public func removeFromCart(
    carts : Map.Map<CommonTypes.UserId, CartTypes.Cart>,
    userId : CommonTypes.UserId,
    productId : CommonTypes.ProductId,
  ) : () {
    let existing = getCart(carts, userId);
    let kept = List.fromArray<CartTypes.CartItem>(existing.items).filter(func(i) { i.productId != productId });
    carts.add(userId, { existing with items = kept.toArray() });
  };

  public func updateCartItemQuantity(
    carts : Map.Map<CommonTypes.UserId, CartTypes.Cart>,
    userId : CommonTypes.UserId,
    productId : CommonTypes.ProductId,
    quantity : Nat,
  ) : () {
    let existing = getCart(carts, userId);
    let items = List.fromArray<CartTypes.CartItem>(existing.items);
    if (quantity == 0) {
      let kept = items.filter(func(i) { i.productId != productId });
      carts.add(userId, { existing with items = kept.toArray() });
    } else {
      switch (items.findIndex(func(i) { i.productId == productId })) {
        case (?idx) {
          let item = items.at(idx);
          items.put(idx, { item with quantity });
        };
        case null {
          items.add({ productId; quantity });
        };
      };
      carts.add(userId, { existing with items = items.toArray() });
    };
  };

  public func clearCart(
    carts : Map.Map<CommonTypes.UserId, CartTypes.Cart>,
    userId : CommonTypes.UserId,
  ) : () {
    carts.add(userId, { userId; items = [] });
  };
};
