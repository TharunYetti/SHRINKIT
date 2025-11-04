package com.tharunyetti.shrinkit.service;

import com.tharunyetti.shrinkit.entity.Url;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import com.tharunyetti.shrinkit.repository.UrlRepository;

import java.time.LocalDateTime;
import java.util.Random;

@Service
@RequiredArgsConstructor
public class UrlService {
    private final UrlRepository urlRepository;

    private static final String CHARACTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
    private static final int CODE_LENGTH = 6;
    private final Random random = new Random();

    private String generateShortCode() {
        StringBuilder sb = new StringBuilder(CODE_LENGTH);
        for (int i = 0; i < CODE_LENGTH; i++) {
            sb.append(CHARACTERS.charAt(random.nextInt(CHARACTERS.length())));
        }
        return sb.toString();
    }

    private String generateUniqueShortCode() {
        String code;
        do {
            code = generateShortCode();
        } while (urlRepository.findByShortCode(code).isPresent());
        return code;
    }


    public String shortenUrl(String originalUrl) {
        return urlRepository.findByOriginalUrl(originalUrl)
                .map(Url::getShortCode)
                .orElseGet(() -> {
                    String shortCode = generateUniqueShortCode();
                    Url newUrl = new Url(null, originalUrl, shortCode, LocalDateTime.now());
                    urlRepository.save(newUrl);
                    return shortCode;
                });
    }

    public String getOriginalUrl(String shortCode) {
        return urlRepository.findByShortCode(shortCode)
                .map(Url::getOriginalUrl)
                .orElseThrow(() -> new RuntimeException("Short URL not found"));
    }
}
