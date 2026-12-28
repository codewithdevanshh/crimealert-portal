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
    http.cors(org.springframework.security.config.Customizer.withDefaults())
        .csrf(csrf -> csrf.disable())
        .sessionManagement(session -> session.sessionCreationPolicy(
            org.springframework.security.config.http.SessionCreationPolicy.STATELESS))
        .exceptionHandling(errors -> errors.authenticationEntryPoint((req, res, ex) -> res.setStatus(401)))
        .logout(logout -> logout.logoutUrl("/api/logout").deleteCookies("auth_token")
            .logoutSuccessHandler((req, res, auth) -> res.setStatus(204)))
        .authorizeHttpRequests(auth -> auth
            .requestMatchers(HttpMethod.POST, "/api/citizen/register", "/api/citizen/login",
                "/api/lawEnforcement/register", "/api/lawEnforcement/login", "/api/admin/login").permitAll()
            .requestMatchers("/api/admin/**").hasAuthority("ADMIN")
            .requestMatchers("/api/test", "/api/complaints/all", "/api/complaints/summary").hasAuthority("LAW_ENFORCEMENT")
            .requestMatchers(HttpMethod.PUT, "/api/complaints/*/status").hasAuthority("LAW_ENFORCEMENT")
            .requestMatchers(HttpMethod.POST, "/api/complaints", "/api/upload").hasAuthority("CITIZEN")
            .requestMatchers(HttpMethod.GET, "/api/citizen/**").hasAuthority("CITIZEN")
            .requestMatchers(HttpMethod.GET, "/api/home", "/api/complaints/**")
                .hasAnyAuthority("CITIZEN", "LAW_ENFORCEMENT")
            .anyRequest().denyAll())
        .addFilterBefore(jwtAuthenticationFilter, UsernamePasswordAuthenticationFilter.class);

    return http.build();
}


    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }
}
