package com.tokens;

import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.Date;
import javax.crypto.SecretKey;
import io.jsonwebtoken.*;
import io.jsonwebtoken.io.Decoders;
import io.jsonwebtoken.security.Keys;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

@Component
public class CommonJwtUtil {
    private final SecretKey key;
    private final JwtParser parser;

    public CommonJwtUtil(@Value("${JWT_SECRET}") String secret) {
        key = Keys.hmacShaKeyFor(Decoders.BASE64.decode(secret));
        parser = Jwts.parserBuilder().setSigningKey(key).requireIssuer("crimealert").build();
    }

    public String generateToken(String email, String role) {
        Instant now = Instant.now();
        return Jwts.builder().setIssuer("crimealert").setSubject(email).claim("role", role)
            .setIssuedAt(Date.from(now)).setExpiration(Date.from(now.plus(10, ChronoUnit.HOURS)))
            .signWith(key, SignatureAlgorithm.HS256).compact();
    }

    public Claims verify(String token) {
        return parser.parseClaimsJws(token).getBody();
    }
}
