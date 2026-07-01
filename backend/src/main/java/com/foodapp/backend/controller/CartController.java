package com.foodapp.backend.controller;

import com.foodapp.backend.model.CartItem;
import com.foodapp.backend.service.CartService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/cart")
@CrossOrigin(origins = "http://localhost:5173")
public class CartController {

    private final CartService cartService;

    public CartController(CartService cartService) {
        this.cartService = cartService;
    }

    @PostMapping("/add")
    public CartItem addToCart(
            @RequestParam Long userId,
            @RequestParam Long foodItemId,
            @RequestParam Integer quantity
    ) {
        return cartService.addToCart(userId, foodItemId, quantity);
    }

    @GetMapping("/{userId}")
    public List<CartItem> getCartItems(@PathVariable Long userId) {
        return cartService.getCartItems(userId);
    }

    @DeleteMapping("/remove/{cartItemId}")
    public String removeCartItem(@PathVariable Long cartItemId) {
        cartService.removeCartItem(cartItemId);
        return "Cart item removed successfully";
    }

    @DeleteMapping("/clear/{userId}")
    public String clearCart(@PathVariable Long userId) {
        cartService.clearCart(userId);
        return "Cart cleared successfully";
    }
    @PutMapping("/update/{cartItemId}")
public CartItem updateQuantity(
        @PathVariable Long cartItemId,
        @RequestParam Integer quantity
) {
    return cartService.updateQuantity(cartItemId, quantity);
}
}