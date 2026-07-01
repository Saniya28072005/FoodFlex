package com.foodapp.backend;

import com.foodapp.backend.model.FoodItem;
import com.foodapp.backend.model.Restaurant;
import com.foodapp.backend.repository.FoodItemRepository;
import com.foodapp.backend.repository.RestaurantRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
public class DataSeeder implements CommandLineRunner {

    private final RestaurantRepository restaurantRepository;
    private final FoodItemRepository foodItemRepository;

    public DataSeeder(RestaurantRepository restaurantRepository, FoodItemRepository foodItemRepository) {
        this.restaurantRepository = restaurantRepository;
        this.foodItemRepository = foodItemRepository;
    }

    @Override
    public void run(String... args) {

        if (restaurantRepository.count() > 0) {
            return;
        }

        Restaurant pizzaHub = createRestaurant("Pizza Hub", "Noida", "Italian", 4.5);
        Restaurant burgerPalace = createRestaurant("Burger Palace", "Greater Noida", "Fast Food", 4.3);
        Restaurant biryaniHouse = createRestaurant("Biryani House", "Delhi", "Indian", 4.6);
        Restaurant sushiWorld = createRestaurant("Sushi World", "Gurgaon", "Japanese", 4.4);
        Restaurant tandooriNights = createRestaurant("Tandoori Nights", "Noida", "North Indian", 4.7);

        addFood(pizzaHub, "Margherita Pizza", "Classic cheese pizza with mozzarella and basil", 249.0, "Pizza", "pizza-margherita.png");
        addFood(pizzaHub, "Farmhouse Pizza", "Loaded pizza with capsicum, onion, tomato and mushrooms", 349.0, "Pizza", "pizza-farmhouse.png");
        addFood(pizzaHub, "Paneer Tikka Pizza", "Spicy paneer tikka toppings with cheesy base", 379.0, "Pizza", "pizza-paneer.png");
        addFood(pizzaHub, "Cheese Burst Pizza", "Extra cheesy pizza with creamy cheese burst crust", 399.0, "Pizza", "pizza-cheese-burst.png");
        addFood(pizzaHub, "Veggie Supreme Pizza", "Premium veggie pizza with olives and jalapenos", 429.0, "Pizza", "pizza-veggie.png");

        addFood(burgerPalace, "Classic Veg Burger", "Crispy veg patty with lettuce and mayo", 149.0, "Burger", "burger-veg.png");
        addFood(burgerPalace, "Cheese Burger", "Soft bun burger with cheese slice and sauces", 179.0, "Burger", "burger-cheese.png");
        addFood(burgerPalace, "Crispy Chicken Burger", "Crunchy chicken patty with spicy mayo", 229.0, "Burger", "burger-chicken.png");
        addFood(burgerPalace, "Double Patty Burger", "Double loaded patty burger with extra cheese", 279.0, "Burger", "burger-double.png");
        addFood(burgerPalace, "Peri Peri Fries", "Crispy fries tossed in peri peri seasoning", 129.0, "Fries", "fries-peri.png");

        addFood(biryaniHouse, "Chicken Biryani", "Hyderabadi chicken biryani served with raita", 299.0, "Biryani", "biryani-chicken.png");
        addFood(biryaniHouse, "Veg Biryani", "Aromatic rice cooked with fresh vegetables", 229.0, "Biryani", "biryani-veg.png");
        addFood(biryaniHouse, "Paneer Biryani", "Spicy paneer biryani with rich masala", 269.0, "Biryani", "biryani-paneer.png");
        addFood(biryaniHouse, "Mutton Biryani", "Slow-cooked mutton biryani with royal spices", 399.0, "Biryani", "biryani-mutton.png");
        addFood(biryaniHouse, "Gulab Jamun", "Soft sweet gulab jamun dessert", 99.0, "Dessert", "dessert-gulabjamun.png");

        addFood(sushiWorld, "Veg Sushi Roll", "Fresh sushi roll with vegetables and soy dip", 349.0, "Sushi", "sushi-veg.png");
        addFood(sushiWorld, "Salmon Sushi", "Premium salmon sushi with wasabi and soy sauce", 499.0, "Sushi", "sushi-salmon.png");
        addFood(sushiWorld, "California Roll", "Classic sushi roll with creamy filling", 449.0, "Sushi", "sushi-california.png");
        addFood(sushiWorld, "Tempura Roll", "Crispy tempura sushi roll with spicy dip", 429.0, "Sushi", "sushi-tempura.png");
        addFood(sushiWorld, "Miso Soup", "Warm Japanese miso soup", 149.0, "Soup", "soup-miso.png");

        addFood(tandooriNights, "Paneer Tikka", "Smoky paneer tikka with mint chutney", 249.0, "Indian", "paneer-tikka.png");
        addFood(tandooriNights, "Butter Chicken", "Creamy butter chicken with rich tomato gravy", 349.0, "Indian", "butter-chicken.png");
        addFood(tandooriNights, "Dal Makhani", "Slow-cooked creamy black lentils", 229.0, "Indian", "dal-makhani.png");
        addFood(tandooriNights, "Garlic Naan", "Soft naan topped with garlic butter", 79.0, "Bread", "garlic-naan.png");
        addFood(tandooriNights, "Tandoori Platter", "Assorted tandoori starters with chutney", 499.0, "Indian", "tandoori-platter.png");
    }

    private Restaurant createRestaurant(String name, String location, String cuisine, Double rating) {
        Restaurant restaurant = new Restaurant();
        restaurant.setName(name);
        restaurant.setLocation(location);
        restaurant.setCuisine(cuisine);
        restaurant.setRating(rating);
        restaurant.setImageUrl(name.toLowerCase().replace(" ", "-") + ".png");
        return restaurantRepository.save(restaurant);
    }

    private void addFood(Restaurant restaurant, String name, String description, Double price, String category, String imageUrl) {
        FoodItem food = new FoodItem();
        food.setName(name);
        food.setDescription(description);
        food.setPrice(price);
        food.setCategory(category);
        food.setImageUrl(imageUrl);
        food.setRestaurant(restaurant);
        foodItemRepository.save(food);
    }
}