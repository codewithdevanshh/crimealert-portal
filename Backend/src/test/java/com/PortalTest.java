package com;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;
import com.fasterxml.jackson.databind.ObjectMapper;
import jakarta.servlet.http.Cookie;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.mock.web.MockMultipartFile;

@SpringBootTest(properties = {
    "spring.datasource.url=jdbc:h2:mem:portal;MODE=MySQL;DB_CLOSE_DELAY=-1",
    "spring.datasource.driver-class-name=org.h2.Driver",
    "spring.datasource.username=sa", "spring.datasource.password=",
    "spring.jpa.properties.hibernate.dialect=org.hibernate.dialect.H2Dialect",
    "spring.jpa.hibernate.ddl-auto=create-drop"
})
@AutoConfigureMockMvc
@Transactional
class PortalTest {
    @org.springframework.test.context.DynamicPropertySource
    static void testKey(org.springframework.test.context.DynamicPropertyRegistry registry) {
        byte[] key = new byte[32];
        new java.security.SecureRandom().nextBytes(key);
        String value = java.util.Base64.getEncoder().encodeToString(key);
        registry.add("JWT_SECRET", () -> value);
    }

    @Autowired MockMvc mvc;
    @Autowired ObjectMapper json;
    record User(Cookie cookie, String id) {}

    private User login(String name, boolean officer) throws Exception {
        String base = officer ? "/api/lawEnforcement" : "/api/citizen";
        String email = name + "@example.test";
        String details = officer
            ? """
              {"policeStationName":"Demo","policeStationEmail":"%s","policeStationContactNo":5550100,
               "sho":"Demo","address":"Test Street","password":"sample-only"}
              """
            : """
              {"name":"Example","phoneNumber":5550101,"email":"%s","password":"sample-only"}
              """;
        mvc.perform(post(base + "/register").contentType("application/json").content(details.formatted(email)))
            .andExpect(status().isOk());
        var response = mvc.perform(post(base + "/login").contentType("application/json").content("""
            {"email":"%s","password":"sample-only"}
            """.formatted(email))).andExpect(status().isOk()).andExpect(cookie().httpOnly("auth_token", true))
            .andExpect(jsonPath("$.token").doesNotExist()).andReturn().getResponse();
        return new User(response.getCookie("auth_token"), json.readTree(response.getContentAsString()).path("UUID").asText());
    }

    @Test void caseLifecycle() throws Exception {
        var citizen = login("reporter", false);
        var officer = login("reviewer", true);
        String account = "/api/citizen/" + citizen.id();
        mvc.perform(get(account + "/complaintStats").cookie(citizen.cookie()))
            .andExpect(status().isOk()).andExpect(jsonPath("$.total").value(0));
        mvc.perform(post("/api/complaints").cookie(citizen.cookie()).contentType("application/json").content("""
            {"title":"Lost bag","description":"Sample case","incidentLocationLat":10,"incidentLocationLong":20}
            """)).andExpect(status().isCreated());
        var result = mvc.perform(get("/api/complaints/all").cookie(officer.cookie()))
            .andExpect(status().isOk()).andExpect(jsonPath("$[0].status").value("Pending")).andReturn();
        String id = json.readTree(result.getResponse().getContentAsString()).get(0).get("uuid").asText();
        mvc.perform(put("/api/complaints/" + id + "/status").cookie(officer.cookie())
            .contentType("application/json").content("{\"status\":\"Solved\"}")).andExpect(status().isOk());
        mvc.perform(get(account + "/complaintStats").cookie(citizen.cookie()))
            .andExpect(status().isOk()).andExpect(jsonPath("$.resolved").value(1)).andExpect(jsonPath("$.open").value(0));
        mvc.perform(get(account + "/allComplaints").cookie(citizen.cookie()))
            .andExpect(status().isOk()).andExpect(jsonPath("$[0].status").value("Solved"));
        mvc.perform(post("/api/logout").cookie(citizen.cookie())).andExpect(status().isNoContent())
            .andExpect(cookie().maxAge("auth_token", 0));
    }

    @Test void separateCitizenAccounts() throws Exception {
        var one = login("first", false);
        var two = login("second", false);
        mvc.perform(get("/api/citizen/" + one.id() + "/allComplaints").cookie(two.cookie()))
            .andExpect(status().isForbidden());
        mvc.perform(get("/api/complaints/all").cookie(one.cookie())).andExpect(status().isForbidden());
    }

    @Test void validateSubmission() throws Exception {
        var citizen = login("sample", false);
        mvc.perform(post("/api/complaints").cookie(citizen.cookie()).contentType("application/json").content("{}"))
            .andExpect(status().isBadRequest());
        var empty = new MockMultipartFile("file", "sample.pdf", "application/pdf", new byte[0]);
        mvc.perform(multipart("/api/upload").file(empty).cookie(citizen.cookie())).andExpect(status().isBadRequest());
    }

    @Test void requireSession() throws Exception {
        mvc.perform(get("/api/complaints/all")).andExpect(status().isUnauthorized());
    }
}
