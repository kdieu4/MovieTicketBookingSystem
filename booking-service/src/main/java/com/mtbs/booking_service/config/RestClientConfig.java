package com.mtbs.booking_service.config;

import org.springframework.cloud.client.loadbalancer.LoadBalanced;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Primary;
import org.springframework.web.client.RestClient;

/**
 * Hai RestClient.Builder:
 * - mặc định (@Primary, không load balance): Eureka client dùng để tự đăng ký
 *   với http://localhost:8761. Nếu Eureka client dùng builder có @LoadBalanced thì
 *   "localhost" bị hiểu là Service ID và đăng ký thất bại.
 * - @LoadBalanced: dùng cho các client gọi service khác, host (vd http://movie-service)
 *   được hiểu là Service ID và tra trong Eureka.
 */
@Configuration
public class RestClientConfig {

    @Bean
    @Primary
    public RestClient.Builder plainRestClientBuilder() {
        return RestClient.builder();
    }

    @Bean
    @LoadBalanced
    public RestClient.Builder loadBalancedRestClientBuilder() {
        return RestClient.builder();
    }
}
