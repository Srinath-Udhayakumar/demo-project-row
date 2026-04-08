package com.hackathon.app.repository;

import com.hackathon.app.entity.Cart;
import com.hackathon.app.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface CartRepository extends JpaRepository<Cart, Long> {
    Optional<Cart> findByUser(User user);
}
