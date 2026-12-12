package org.example.orderservice.model;



import lombok.*;

@Data
@NoArgsConstructor
@AllArgsConstructor
@ToString
@Builder
public class Product {

    private String id;
    private String name;
    private double price;
    private int quantity;
}
