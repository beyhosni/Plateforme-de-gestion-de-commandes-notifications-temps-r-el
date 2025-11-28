package com.example.backend.service;

import com.example.backend.config.RabbitMQConfig;
import com.example.backend.model.Order;
import com.example.backend.model.OrderStatus;
import com.example.backend.repository.OrderRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.amqp.rabbit.annotation.RabbitListener;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
@Slf4j
public class NotificationService {

    private final OrderRepository orderRepository;

    @RabbitListener(queues = RabbitMQConfig.ORDER_CREATED_QUEUE)
    public void handleOrderCreated(Order order) {
        log.info("Notification Service received order: {}", order.getId());

        // Simulate processing time (e.g. sending email)
        try {
            Thread.sleep(5000);
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
        }

        // Update order status
        order.setStatus(OrderStatus.CONFIRMED);
        orderRepository.save(order);
        log.info("Order {} confirmed and notification sent.", order.getId());

        // Simulate shipping after another delay
        try {
            Thread.sleep(5000);
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
        }

        order.setStatus(OrderStatus.SHIPPED);
        orderRepository.save(order);
        log.info("Order {} shipped.", order.getId());
    }
}
