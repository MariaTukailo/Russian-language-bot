package com.example.russianlanguagebot.service;

import com.example.russianlanguagebot.dto.UserCreateDto;
import com.example.russianlanguagebot.dto.UserDto;
import com.example.russianlanguagebot.dto.UserUpdateDto;
import com.example.russianlanguagebot.entity.User;
import com.example.russianlanguagebot.entity.enums.Role;
import com.example.russianlanguagebot.mapper.UserMapper;
import com.example.russianlanguagebot.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
@Slf4j
@Service
@RequiredArgsConstructor
public class UserService {

    private final UserRepository userRepository;
    private final UserMapper userMapper;

    @Transactional
    public UserDto create(UserCreateDto dto) {
        User user = userMapper.toEntity(dto);
        User saved = userRepository.save(user);
        return userMapper.toDto(saved);
    }

    @Transactional(readOnly = true)
    public List<UserDto> findAll() {
        return userRepository.findAll().stream()
                .map(userMapper::toDto)
                .toList();
    }

    @Transactional
    public UserDto update(Long id, UserUpdateDto dto) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found: " + id));
        userMapper.updateEntity(user, dto);
        return userMapper.toDto(user); // грязная проверка Hibernate сохранит сам
    }

    @Transactional(readOnly = true)
    public UserDto getById(Long id) {
        return userRepository.findById(id)
                .map(userMapper::toDto)
                .orElseThrow(() -> new RuntimeException("User not found: " + id));
    }
    @Transactional
    public User registerOrGetUser(Long telegramId, String username) {
        log.info("Проверка пользователя telegramId={}", telegramId);

        Optional<User> existingUser = userRepository.findByTelegramId(telegramId);

        if (existingUser.isPresent()) {
            log.info("Пользователь с telegramId={} уже существует", telegramId);
            return existingUser.get();
        }

        log.info("Регистрация нового пользователя: telegramId={}, username={}", telegramId, username);
        User newUser = User.builder()
                .telegramId(telegramId)
                .username(username)
                .role(Role.USER)
                .coins(0)
                .createdAt(LocalDateTime.now())
                .build();

        return userRepository.save(newUser);
    }
}