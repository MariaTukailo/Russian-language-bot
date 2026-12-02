package com.example.russianlanguagebot.bot;

import com.example.russianlanguagebot.entity.User;
import com.example.russianlanguagebot.service.UserService;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;
import org.telegram.telegrambots.bots.TelegramLongPollingBot;
import org.telegram.telegrambots.meta.api.methods.send.SendMessage;
import org.telegram.telegrambots.meta.api.objects.Update;
import org.telegram.telegrambots.meta.api.objects.replykeyboard.InlineKeyboardMarkup;
import org.telegram.telegrambots.meta.api.objects.replykeyboard.buttons.InlineKeyboardButton;
import org.telegram.telegrambots.meta.api.objects.webapp.WebAppInfo;
import org.telegram.telegrambots.meta.exceptions.TelegramApiException;

import java.util.List;

@Slf4j
@Component
public class TelegramBot extends TelegramLongPollingBot {

    private final UserService userService;

    @Value("${telegram.bot.name}")
    private String botName;

    @Value("${telegram.webapp.url}")
    private String webAppUrl;

    public TelegramBot(@Value("${telegram.bot.token}") String botToken, UserService userService) {
        super(botToken);
        this.userService = userService;
    }

    @Override
    public String getBotUsername() {
        return botName;
    }

    @Override
    public void onUpdateReceived(Update update) {
        log.info("!!! БОТ ПОЛУЧИЛ СООБЩЕНИЕ !!!");
        if (update.hasMessage() && update.getMessage().hasText()) {
            String messageText = update.getMessage().getText();
            Long chatId = update.getMessage().getChatId();
            Long telegramId = update.getMessage().getFrom().getId();
            String username = update.getMessage().getFrom().getFirstName();

            // Если пользователь нажал /start
            if (messageText.equals("/start")) {
                handleStartCommand(chatId, telegramId, username);
            }
        }
    }

    private void handleStartCommand(Long chatId, Long telegramId, String username) {
        // 1. Сохраняем или достаем пользователя из БД
        User user = userService.registerOrGetUser(telegramId, username);

        // 2. Формируем красивое сообщение
        String welcomeText = String.format(
                "<b>👋 Привет, %s!</b>\n\n" +
                        "Добро пожаловать в тренажер по русскому языку.\n" +
                        "Здесь ты сможешь изучать теорию, смотреть видео и проходить тесты.\n\n" +
                        "🪙 У тебя на счету: <b>%d монет</b>.\n\n" +
                        "Нажми на кнопку ниже, чтобы начать обучение! 👇",
                username, user.getCoins() != null ? user.getCoins() : 0
        );

        // 3. Создаем кнопку для открытия Web App
        SendMessage message = new SendMessage();
        message.setChatId(chatId.toString());
        message.setText(welcomeText);
        message.setParseMode("HTML");

        if (webAppUrl != null && !webAppUrl.isEmpty()) {
            InlineKeyboardMarkup markup = new InlineKeyboardMarkup();
            InlineKeyboardButton button = new InlineKeyboardButton();
            button.setText("🚀 Открыть тренажер");

            // Если ссылка настоящая (начинается с https), используем WebApp
            if (webAppUrl.startsWith("https")) {
                button.setWebApp(new WebAppInfo(webAppUrl));
            } else {
                button.setUrl(webAppUrl);
            }

            markup.setKeyboard(List.of(List.of(button)));
            message.setReplyMarkup(markup);
        }

        // 4. Отправляем сообщение
        try {
            execute(message);
            log.info("Отправлено приветствие пользователю {}", telegramId);
        } catch (TelegramApiException e) {
            log.error("Ошибка отправки сообщения", e);
        }
    }
}