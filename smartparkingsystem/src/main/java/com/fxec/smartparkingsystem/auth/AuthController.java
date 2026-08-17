package com.fxec.smartparkingsystem.auth;

import com.fxec.smartparkingsystem.user.User;
import com.fxec.smartparkingsystem.user.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*")
public class AuthController {
    @Autowired
    private AuthService authService;

    @Autowired
    private UserRepository userRepository;

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody User user) {
        try {
            User savedUser = authService.registerUser(user);
            return ResponseEntity.ok(savedUser);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestParam String email, @RequestParam String password) {
        try {
            User loggedInUser = authService.login(email, password);
            return ResponseEntity.ok(loggedInUser);
        } catch (RuntimeException e) {
            return ResponseEntity.status(401).body(e.getMessage());
        }
    }

    @GetMapping("/enterprises")
    public ResponseEntity<List<User>> getAllEnterprises() {
        return ResponseEntity.ok(userRepository.findByRole("ROLE_ENTERPRISE"));
    }

    @GetMapping("/enterprises/category/{category}")
    public ResponseEntity<List<User>> getEnterprisesByCategory(@PathVariable String category) {
        List<User> enterprises = userRepository.findByRole("ROLE_ENTERPRISE");
        return ResponseEntity.ok(enterprises.stream()
                .filter(u -> category.equalsIgnoreCase(u.getCategory()))
                .toList());
    }
}