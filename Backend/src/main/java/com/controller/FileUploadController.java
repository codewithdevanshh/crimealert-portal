package com.controller;

import com.entity.Citizen;
import java.io.IOException;
import java.nio.file.*;
import java.util.*;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping("/api")
public class FileUploadController {
    static final Path ROOT = Path.of("media").toAbsolutePath().normalize();
    private static final Set<String> EXTENSIONS = Set.of("pdf", "jpg", "jpeg", "png");

    @PostMapping("/upload")
    public Map<String, String> uploadFile(@RequestParam("file") MultipartFile file,
            @AuthenticationPrincipal Citizen citizen) throws IOException {
        String name = Objects.toString(file.getOriginalFilename(), "");
        String ext = name.substring(name.lastIndexOf('.') + 1).toLowerCase(Locale.ROOT);
        if (file.isEmpty() || file.getSize() > 5242880 || !EXTENSIONS.contains(ext)) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Use a PDF, JPEG or PNG up to 5 MB");
        }
        byte[] header;
        try (var in = file.getInputStream()) { header = in.readNBytes(8); }
        String hex = HexFormat.of().formatHex(header);
        boolean supported = switch (ext) {
            case "pdf" -> hex.startsWith("255044462d");
            case "png" -> hex.equals("89504e470d0a1a0a");
            default -> hex.startsWith("ffd8ff");
        };
        if (!supported) throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Invalid file format");
        Files.createDirectories(ROOT);
        String filename = citizen.getUuid() + "-" + UUID.randomUUID() + "." + ext;
        try (var in = file.getInputStream()) { Files.copy(in, ROOT.resolve(filename)); }
        return Map.of("url", "media/" + filename);
    }

    static Path resolve(String value, Integer owner) {
        if (value == null || !value.matches("media/" + owner + "-[0-9a-f-]{36}[.](pdf|png|jpe?g)")) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Attachment unavailable");
        }
        Path path = ROOT.resolve(Path.of(value).getFileName());
        if (!Files.isRegularFile(path, LinkOption.NOFOLLOW_LINKS)) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Attachment unavailable");
        }
        return path;
    }
}
