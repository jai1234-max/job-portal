package com.jobportal.controller;

import com.jobportal.dto.UserDto;
import com.jobportal.entity.User;
import com.jobportal.service.UserService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = "*")
public class UserController {
    
    @Autowired
    private UserService userService;
    
    @GetMapping("/profile")
    public ResponseEntity<UserDto> getProfile(Authentication authentication) {
        String email = authentication.getName();
        User user = userService.findByEmail(email).orElseThrow();
        return ResponseEntity.ok(new UserDto(user));
    }
    
    @PutMapping("/profile")
    public ResponseEntity<?> updateProfile(@Valid @RequestBody UserDto userDto, Authentication authentication) {
        try {
            String email = authentication.getName();
            User user = userService.findByEmail(email).orElseThrow();
            
            UserDto updatedUser = userService.updateUser(user.getId(), userDto);
            return ResponseEntity.ok(updatedUser);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
    
    // Admin endpoints
    @GetMapping("/admin/all")
    public ResponseEntity<List<UserDto>> getAllUsers() {
        return ResponseEntity.ok(userService.getAllUsers());
    }
    
    @GetMapping("/admin/candidates")
    public ResponseEntity<List<UserDto>> getAllCandidates() {
        return ResponseEntity.ok(userService.getUsersByRole(User.Role.CANDIDATE));
    }
    
    @GetMapping("/admin/employers")
    public ResponseEntity<List<UserDto>> getAllEmployers() {
        return ResponseEntity.ok(userService.getUsersByRole(User.Role.EMPLOYER));
    }
    
    @GetMapping("/admin/{id}")
    public ResponseEntity<UserDto> getUserById(@PathVariable Long id) {
        return userService.findById(id)
                .map(user -> ResponseEntity.ok(new UserDto(user)))
                .orElse(ResponseEntity.notFound().build());
    }
    
    @DeleteMapping("/admin/{id}")
    public ResponseEntity<?> deleteUser(@PathVariable Long id) {
        try {
            userService.deleteUser(id);
            return ResponseEntity.ok().build();
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }
    
    @GetMapping("/admin/stats")
    public ResponseEntity<?> getUserStats() {
        return ResponseEntity.ok(new UserStats(
            userService.getUserCount(),
            userService.getUserCountByRole(User.Role.CANDIDATE),
            userService.getUserCountByRole(User.Role.EMPLOYER),
            userService.getUserCountByRole(User.Role.ADMIN)
        ));
    }
    
    private static class UserStats {
        private final long totalUsers;
        private final long candidates;
        private final long employers;
        private final long admins;
        
        public UserStats(long totalUsers, long candidates, long employers, long admins) {
            this.totalUsers = totalUsers;
            this.candidates = candidates;
            this.employers = employers;
            this.admins = admins;
        }
        
        public long getTotalUsers() { return totalUsers; }
        public long getCandidates() { return candidates; }
        public long getEmployers() { return employers; }
        public long getAdmins() { return admins; }
    }
}