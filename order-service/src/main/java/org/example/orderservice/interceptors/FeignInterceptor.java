package org.example.orderservice.interceptors;


import org.springframework.cloud.openfeign.security.OAuth2AccessTokenInterceptor;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.stereotype.Component;

import feign.RequestInterceptor;
import feign.RequestTemplate;

import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContext;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.oauth2.server.resource.authentication.JwtAuthenticationToken;
//cet intercepteur récupère automatiquement le JWT de l'utilisateur connecté
// et le transmet dans l'en-tête Authorization lors des appels Feign vers les autres microservices.
@Component
public class FeignInterceptor implements RequestInterceptor {

    @Override
    public void apply(RequestTemplate requestTemplate) {

        SecurityContext context = SecurityContextHolder.getContext();
        Authentication authentication = context.getAuthentication();

        JwtAuthenticationToken jwtAuthenticationToken =
                (JwtAuthenticationToken) authentication;

        String jwtAccessToken =
                jwtAuthenticationToken.getToken().getTokenValue();

        requestTemplate.header("Authorization", "Bearer " + jwtAccessToken);
    }
}