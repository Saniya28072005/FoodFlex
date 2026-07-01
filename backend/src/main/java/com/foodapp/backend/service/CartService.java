package com.foodapp.backend.service;

import com.foodapp.backend.model.CartItem;
import com.foodapp.backend.model.FoodItem;
import com.foodapp.backend.repository.CartItemRepository;
import com.foodapp.backend.repository.FoodItemRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CartService {

    private final CartItemRepository cartItemRepository;
    private final FoodItemRepository foodItemRepository;

    public CartService(CartItemRepository cartItemRepository,
                       FoodItemRepository foodItemRepository) {
        this.cartItemRepository = cartItemRepository;
        this.foodItemRepository = foodItemRepository;
    }

    public CartItem addToCart(Long userId, Long foodItemId, Integer quantity) {
        FoodItem foodItem = foodItemRepository.findById(foodItemId).orElse(null);

        if (foodItem == null) {
            return null;
        }

        CartItem cartItem = new CartItem();
        cartItem.setUserId(userId);
        cartItem.setFoodItem(foodItem);
        cartItem.setQuantity(quantity);

        return cartItemRepository.save(cartItem);
    }

    public List<CartItem> getCartItems(Long userId) {
        return cartItemRepository.findByUserId(userId);
    }

    public void removeCartItem(Long cartItemId) {
        cartItemRepository.deleteById(cartItemId);
    }

    public void clearCart(Long userId) {
        List<CartItem> items = cartItemRepository.findByUserId(userId);
        cartItemRepository.deleteAll(items);
    }
    public CartItem updateQuantity(Long cartItemId, Integer quantity) {
    CartItem cartItem = cartItemRepository.findById(cartItemId).orElse(null);

    if (cartItem == null) {
        return null;
    }

    if (quantity <= 0) {
        cartItemRepository.deleteById(cartItemId);
        return null;
    }

    cartItem.setQuantity(quantity);
    return cartItemRepository.save(cartItem);
}
}
