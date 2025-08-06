package com.jobportal.service;

import com.jobportal.dto.RegisterRequest;
import com.jobportal.dto.UserDto;
import com.jobportal.entity.User;
import com.jobportal.repository.UserRepository;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class UserService implements UserDetailsService {
    
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    
    public UserService(UserRepository userRepository, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }
    
    @Override
    public UserDetails loadUserByUsername(String email) throws UsernameNotFoundException {
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new UsernameNotFoundException("User not found with email: " + email));
    }
    
    public User createUser(RegisterRequest request) {
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new RuntimeException("Email already exists");
        }
        
        User user = new User();
        user.setFirstName(request.getFirstName());
        user.setLastName(request.getLastName());
        user.setEmail(request.getEmail());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setRole(request.getRole());
        user.setPhone(request.getPhone());
        
        // Set role-specific fields
        if (request.getRole() == User.Role.EMPLOYER) {
            user.setCompanyName(request.getCompanyName());
            user.setCompanyDescription(request.getCompanyDescription());
            user.setCompanyWebsite(request.getCompanyWebsite());
            user.setCompanySize(request.getCompanySize());
            user.setIndustry(request.getIndustry());
        } else if (request.getRole() == User.Role.CANDIDATE) {
            user.setSkills(request.getSkills());
            user.setExperienceYears(request.getExperienceYears());
            user.setLocation(request.getLocation());
        }
        
        return userRepository.save(user);
    }
    
    public Optional<User> findByEmail(String email) {
        return userRepository.findByEmail(email);
    }
    
    public Optional<User> findById(Long id) {
        return userRepository.findById(id);
    }
    
    public List<UserDto> getAllUsers() {
        return userRepository.findAll().stream()
                .map(UserDto::new)
                .collect(Collectors.toList());
    }
    
    public List<UserDto> getUsersByRole(User.Role role) {
        return userRepository.findByRole(role).stream()
                .map(UserDto::new)
                .collect(Collectors.toList());
    }
    
    public UserDto updateUser(Long id, UserDto userDto) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        user.setFirstName(userDto.getFirstName());
        user.setLastName(userDto.getLastName());
        user.setPhone(userDto.getPhone());
        user.setProfilePicture(userDto.getProfilePicture());
        
        if (user.getRole() == User.Role.CANDIDATE) {
            user.setSkills(userDto.getSkills());
            user.setExperienceYears(userDto.getExperienceYears());
            user.setLocation(userDto.getLocation());
            user.setResumeUrl(userDto.getResumeUrl());
        } else if (user.getRole() == User.Role.EMPLOYER) {
            user.setCompanyName(userDto.getCompanyName());
            user.setCompanyDescription(userDto.getCompanyDescription());
            user.setCompanyWebsite(userDto.getCompanyWebsite());
            user.setCompanySize(userDto.getCompanySize());
            user.setIndustry(userDto.getIndustry());
        }
        
        return new UserDto(userRepository.save(user));
    }
    
    public void deleteUser(Long id) {
        userRepository.deleteById(id);
    }
    
    public long getUserCount() {
        return userRepository.count();
    }
    
    public long getUserCountByRole(User.Role role) {
        return userRepository.countByRole(role);
    }
}