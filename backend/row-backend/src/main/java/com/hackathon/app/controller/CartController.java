package com.hackathon.app.controller;

import com.hackathon.app.dto.request.AddCartItemRequest;
import com.hackathon.app.dto.response.CartResponse;
import com.hackathon.app.service.CartService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/v1/cart")
public class CartController {

    @Autowired private CartService cartService;

    @PostMapping("/items")
    public ResponseEntity<CartResponse> addItem(@Valid @RequestBody AddCartItemRequest request) {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        return ResponseEntity.ok(cartService.addItemToCart(email, request));
    }

    @GetMapping
    public ResponseEntity<CartResponse> getCart() {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        return ResponseEntity.ok(cartService.getCart(email));
    }

    @DeleteMapping("/items/{cartItemId}")
    public ResponseEntity<Void> removeItem(@PathVariable Long cartItemId) {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        cartService.removeCartItem(email, cartItemId);
        return ResponseEntity.noContent().build();
    }
}
