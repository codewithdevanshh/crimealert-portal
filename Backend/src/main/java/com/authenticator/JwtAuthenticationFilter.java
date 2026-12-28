package com.authenticator;
import com.entity.Admin;
import com.tokens.CommonJwtUtil;
import com.entity.Citizen;
import com.entity.LawEnforcement;
import com.repository.AdminRepository;
import com.repository.CitizenRepository;
import com.repository.LawEnforcementRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.web.authentication.WebAuthenticationDetailsSource;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.io.IOException;
import java.util.List;

@Component
public class JwtAuthenticationFilter extends OncePerRequestFilter {

    @Autowired
    private CommonJwtUtil jwtUtil;

    @Autowired
    private CitizenRepository citizenRepository;

    @Autowired
    private LawEnforcementRepository lawEnforcementRepository;

    @Autowired
    private AdminRepository adminRepository;

    @Override
    protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain chain)
            throws ServletException, IOException {
                
        String token = null;
        if (request.getCookies() != null) {
            for (Cookie cookie : request.getCookies()) {
                if ("auth_token".equals(cookie.getName())) {
                    token = cookie.getValue();
                    break;
                }
            }
        }
    
        if (token != null && SecurityContextHolder.getContext().getAuthentication() == null) {
            try {
                var claims = jwtUtil.verify(token);
                String email = claims.getSubject();
                String role = claims.get("role", String.class);
                if (role != null && email != null && claims.getExpiration() != null) {
                    Object principal = switch (role) {
                        case "CITIZEN" -> citizenRepository.findByEmail(email).orElse(null);
                        case "LAW_ENFORCEMENT" -> lawEnforcementRepository.findByEmail(email).orElse(null);
                        case "ADMIN" -> adminRepository.findByEmail(email).orElse(null);
                        default -> null;
                    };
                    if (principal != null) {
                        var auth = new UsernamePasswordAuthenticationToken(principal, null,
                            List.of(new org.springframework.security.core.authority.SimpleGrantedAuthority(role)));
                        auth.setDetails(new WebAuthenticationDetailsSource().buildDetails(request));
                        SecurityContextHolder.getContext().setAuthentication(auth);
                    }
                }
            } catch (io.jsonwebtoken.JwtException | IllegalArgumentException invalidCookie) {
                SecurityContextHolder.clearContext();
            }
        }
        chain.doFilter(request, response);
    }
}
