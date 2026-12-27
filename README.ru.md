<img src="assets/icon.png" width="76" alt="RTX Screen Enhancer">

# RTX Screen Enhancer

[English](README.md) · **Русский** · [0.11.0](CHANGELOG.md) · [Boosty](https://boosty.to/shalfey_predskazatel) · [Другие проекты](https://github.com/Shalfey-Predskazatel?tab=repositories) · [Threads](https://www.threads.com/@shalfey_predskazatel)

Улучшайте изображение на экране в реальном времени и сохраняйте обработанные фото и видео.

**Windows 10 / 11 x64** &nbsp; [Установщик EXE](https://github.com/Shalfey-Predskazatel/RTX-Screen-Enhancer/releases/download/v0.11.0/RTX-Screen-Enhancer-0.11.0-Setup-win-x64.exe) · [Portable ZIP](https://github.com/Shalfey-Predskazatel/RTX-Screen-Enhancer/releases/download/v0.11.0/RTX-Screen-Enhancer-0.11.0-Portable-win-x64.zip) · [SHA-256](SHA256SUMS.txt)

Для аниме попробуйте автоматический пропуск повторов, среднее качество и цель 60 FPS. На дисплее 180 Гц можно выбрать 90 FPS, если хватает производительности видеокарты.

![RTX Screen Enhancer](assets/screen.webp)

Выберите окно или монитор и нажмите **Shift + Alt + S** для запуска и остановки. Компактная панель и меню в трее дают быстрый доступ к эффектам. Для OBS есть режим стримера. В экспорте выберите файлы, задайте отдельные параметры или примените общий шаблон. Экспорт видео можно приостановить и продолжить позже.

Нажмите **EN** на верхней панели для перехода на английский или **RU**, чтобы вернуться к русскому. Язык сохраняется для главного окна, компактной панели и меню в трее.

## Обновления

Нажмите стрелку вверх на верхней панели, чтобы проверить обновления. При запуске программа сама проверяет GitHub и отмечает новую стабильную версию точкой. Нажмите «Обновить», чтобы скачать и проверить установщик. Оставьте панель открытой для автоматического перезапуска или закройте её, чтобы отложить установку. Перед перезапуском остановите обработку экрана и завершите или приостановите экспорт. Настройки сохранятся. В портативной версии оставьте файл RTX-Portable.json в папке программы.

## Установка

Запустите установщик или распакуйте весь ZIP в папку с правом записи и откройте **RTX Screen Enhancer.exe**. Библиотеки приложения включены. Для эффектов RTX нужен совместимый графический процессор NVIDIA и драйвер. Для вывода HDR включите HDR в Windows на совместимом экране.

| Светлая тема | Установщик |
|---|---|
| ![Светлая тема](assets/screen-light.webp) | ![Установщик](assets/setup-screen.webp) |

## Сборка из исходного кода

Откройте PowerShell 7 в окружении Visual Studio C++ x64 с Rust MSVC и Node.js 24. Для создания дистрибутива передайте в параметре `-RuntimeRoot` путь к распакованной портативной версии этого приложения.

```powershell
Set-Location Source/Rust
./Build-Release.ps1
```

Нативные модули из [Source/Native](Source/Native/) требуют соответствующих SDK NVIDIA. Подробности в [описании сторонних компонентов](THIRD-PARTY.md). · [MIT](LICENSE)

[Shalfey-Predskazatel](https://boosty.to/shalfey_predskazatel)
