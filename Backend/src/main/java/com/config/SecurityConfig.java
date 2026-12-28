package com.config;

import com.authenticator.JwtAuthenticationFilter;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
@Configuration
public class SecurityConfig {
    private final JwtAuthenticationFilter jwtAuthenticationFilter;

    public SecurityConfig(JwtAuthenticationFilter jwtAuthenticationFilter) {
        this.jwtAuthenticationFilter = jwtAuthenticationFilter;
    }

    @Bean
public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
    http.cors().and().csrf().disable()
        .authorizeHttpRequests(auth -> auth
            .requestMatchers("/api/citizen/register", "/api/citizen/login",
                             "/api/lawEnforcement/register", "/api/lawEnforcement/login","/api/admin/register","/api/admin/login").permitAll()

            .requestMatchers("/api/admin/allCitizen","/api/admin/allLawEnforcement","/api/admin/complaint/*").hasAuthority("ADMIN")
            .requestMatchers("/api/test", "/api/complaints/all").hasAuthority("LAW_ENFORCEMENT")

            .requestMatchers(HttpMethod.PUT, "/api/complaints/*/status").hasAuthority("LAW_ENFORCEMENT")

            .requestMatchers("/api/home", "/api/complaints/*", "/api/citizen/*").hasAnyAuthority("CITIZEN","LAW_ENFORCEMENT")

            // .requestMatchers("/api/admin/allCitizen","/api/admin/allLawEnforcement","/api/admin/complaint/*").hasAuthority("Admin")
            .anyRequest().authenticated()
        )
        .addFilterBefore(jwtAuthenticationFilter, UsernamePasswordAuthenticationFilter.class);

    return http.build();
}


    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }
}
