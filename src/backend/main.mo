import Array "mo:core/Array";

actor {
  type MenuItem = {
    name : Text;
    price : Nat;
  };

  type MenuCategory = {
    categoryName : Text;
    items : [MenuItem];
  };

  type RestaurantInfo = {
    name : Text;
    phoneNumber : Text;
    location : Text;
    menuCategories : [MenuCategory];
    ramadanSpecials : [Text];
  };

  let restaurantInfo : RestaurantInfo = {
    name = "The Crunchy Fry";
    phoneNumber = "+91 88888 55555";
    location = "Nashik, India";
    menuCategories = [
      {
        categoryName = "Non-Veg";
        items = [
          { name = "Chicken Lollipop"; price = 190 },
          { name = "Chicken Fried Rice"; price = 170 },
          { name = "Chicken Manchurian Rice"; price = 230 },
          { name = "Chicken Legs (2 pcs.)"; price = 100 },
        ];
      },
      {
        categoryName = "Veg";
        items = [
          { name = "Veg Fried Rice"; price = 110 },
          { name = "Veg Pulav"; price = 120 },
        ];
      },
      {
        categoryName = "Pizza";
        items = [
          { name = "Classic Cheese Pizza"; price = 130 },
          { name = "Pepperoni Pizza"; price = 149 },
          { name = "BBQ Chicken Pizza"; price = 190 },
        ];
      },
      {
        categoryName = "French Fries";
        items = [
          { name = "French Fries (Regular)"; price = 40 },
          { name = "French Fries (Large)"; price = 65 },
          { name = "Cheesy Fries"; price = 90 },
        ];
      },
      {
        categoryName = "Fish Special";
        items = [
          { name = "Fish Fry"; price = 200 },
          { name = "Fish Curry"; price = 250 },
        ];
      },
    ];
    ramadanSpecials = [
      "Chicken Kebab Platter",
      "Veg Biryani",
      "Ramadan Nihari",
      "Mutton Mandi",
      "Chicken Shawarma",
    ];
  };

  public query ({ caller }) func getRestaurantInfo() : async RestaurantInfo {
    restaurantInfo;
  };
};
