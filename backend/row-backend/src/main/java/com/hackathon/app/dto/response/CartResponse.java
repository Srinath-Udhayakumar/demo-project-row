package com.hackathon.app.dto.response;

import lombok.AllArgsConstructor;
import lombok.Data;
import java.util.List;

@Data @AllArgsConstructor
public class CartResponse {
    private Long id;
    private List<CartItemResponse> items;
}
