package com.foodapp.backend.controller;

import com.foodapp.backend.model.FoodItem;
import com.foodapp.backend.service.FoodItemService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/foods")
@CrossOrigin(origins = "http://localhost:5173")
public class FoodItemController {

    private final FoodItemService foodItemService;

    public FoodItemController(FoodItemService foodItemService) {
        this.foodItemService = foodItemService;
    }

    @PostMapping("/restaurant/{restaurantId}")
    public FoodItem addFoodItem(@PathVariable Long restaurantId, @RequestBody FoodItem foodItem) {
        return foodItemService.addFoodItem(restaurantId, foodItem);
    }

    @GetMapping
    public List<FoodItem> getAllFoodItems() {
        return foodItemService.getAllFoodItems();
    }

    @GetMapping("/restaurant/{restaurantId}")
    public List<FoodItem> getFoodItemsByRestaurant(@PathVariable Long restaurantId) {
        return foodItemService.getFoodItemsByRestaurant(restaurantId);
    }

    @GetMapping("/search")
    public List<FoodItem> searchFoodItems(@RequestParam String keyword) {
        return foodItemService.searchFoodItems(keyword);
    }
}
