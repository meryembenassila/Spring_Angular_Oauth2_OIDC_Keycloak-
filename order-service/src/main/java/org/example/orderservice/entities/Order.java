package org.example.orderservice.entities;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDate;

@Entity
@NoArgsConstructor
@AllArgsConstructor @Getter
@Setter
@Builder
@ToString
public class Order {
    @Id
    private String id;
    private LocalDate date;
    @Enumerated(EnumType.STRING)
    private OrderState statel;
    @OneToMany
    private List<ProductItem> productItems;
}
