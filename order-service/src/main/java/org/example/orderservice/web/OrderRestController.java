package org.example.orderservice.web;

import lombok.AllArgsConstructor;
import org.example.orderservice.entities.Order;
import org.example.orderservice.model.Product;
import org.example.orderservice.entities.ProductItem;
import org.example.orderservice.repositories.OrderRepository;
import org.example.orderservice.restClients.InventoryRestClient;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
@AllArgsConstructor
public class OrderRestController {

    private OrderRepository orderRepository;
    private InventoryRestClient inventoryRestClient;

    @GetMapping("/orders")
    public List<Order> findAllOrders() {

        List<Order> orders = orderRepository.findAll();

        orders.forEach(order -> {
            order.getProductItems().forEach(productItem -> {

                Product product = inventoryRestClient.findProductById(
                        productItem.getProductId()
                );

                productItem.setProduct(product);
            });
        });

        return orders;
    }

    @GetMapping("/orders/{id}")
    public Order findOrderById(@PathVariable String id) {
        System.out.println("ID recherché = " + id);

        Order order = orderRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Order not found"));

        order.getProductItems().forEach(productItem -> {

            Product product = inventoryRestClient.findProductById(
                    productItem.getProductId()
            );

            productItem.setProduct(product);
        });

        return order;
    }
}