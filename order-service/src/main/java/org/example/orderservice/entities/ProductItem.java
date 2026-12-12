package org.example.orderservice.entities;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.*;
import org.example.orderservice.model.Product;

import javax.annotation.processing.Generated;

@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ProductItem {
    @Id @GeneratedValue
    private Long id;
    private String productId;
    private double price;
  private int quantity;
  @ManyToOne
  @JsonIgnore
    private Order order;
  @Transient
    Product product;
}
