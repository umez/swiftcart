import List "mo:core/List";
import Map "mo:core/Map";
import AccessControl "mo:caffeineai-authorization/access-control";
import MixinAuthorization "mo:caffeineai-authorization/MixinAuthorization";
import CatalogTypes "types/catalog";
import CartTypes "types/cart";
import OrderTypes "types/orders";
import CommonTypes "types/common";
import CatalogApi "mixins/catalog-api";
import CartApi "mixins/cart-api";
import OrdersApi "mixins/orders-api";

actor {
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  let categories = List.empty<CatalogTypes.Category>();
  let products = List.empty<CatalogTypes.Product>();
  let nextCategoryId = { var val : Nat = 1 };
  let nextProductId = { var val : Nat = 1 };

  let carts = Map.empty<CommonTypes.UserId, CartTypes.Cart>();

  let orders = List.empty<OrderTypes.Order>();
  let nextOrderId = { var val : Nat = 1 };

  include CatalogApi(accessControlState, categories, products, nextCategoryId, nextProductId);
  include CartApi(accessControlState, carts);
  include OrdersApi(accessControlState, orders, carts, products, nextOrderId);
};
