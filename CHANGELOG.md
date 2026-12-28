# RTX Screen Enhancer 0.11.2

## English

- Enable telemetry during frame generation and select FPS in the frame breakdown. The graph shows the last 10 seconds of output excluding held frames. Each bar shows the lowest sampled rate in half a second. Individual frames may still look alike.
- Switch between percentages and FPS without losing your choice after restart. The graph clears when you hide telemetry.
- Setup checks free space when you change the destination folder and shows how much more space is needed.

## Русский

- Включите телеметрию во время генерации кадров и выберите FPS в составе вывода. График показывает вывод за последние 10 секунд без повторных показов готового кадра. Каждый столбик показывает минимальное измеренное значение за полсекунды. Разные кадры могут выглядеть одинаково.
- Выбор между процентами и FPS сохраняется после перезапуска. При скрытии телеметрии график очищается.
- При смене папки установщик проверяет свободное место и показывает, сколько ещё нужно освободить.

# RTX Screen Enhancer 0.11.1

## English

- Click the frame breakdown to switch between percentages and FPS for source, generated and held frames. These are presentation counts, not a measure of unique drawings.
- Telemetry now shows the composition of presented frames. Scrolling past controls no longer triggers extra hover sounds. Export feedback has been updated.
- Updated the glass panels, controls and installer. Refined the handling of single-frame compression noise after fast motion.

## Русский

- Нажмите на строку состава кадров, чтобы переключаться между процентами и FPS. Счётчики показывают исходные, сгенерированные и удержанные кадры. Число показов может отличаться от числа уникальных рисунков.
- В телеметрии появился состав выходных кадров. При прокрутке элементов интерфейса отключены лишние звуки наведения. Обновлены уведомления экспорта.
- Обновлены стеклянные панели, кнопки и установщик. Уточнено распознавание кратковременного шума сжатия после быстрого движения.

# RTX Screen Enhancer 0.11.0

## English

- Frame generation now accounts for the time between distinct drawings. At 12 drawings per second and a 60 FPS target, it can generate four intermediate frames per moving interval.
- Fast zooms are checked for matching detail before interpolation is stopped. Still images and hard cuts may intentionally repeat.
- Window capture, display capture and file export now share the motion detector. Live capture buffers a short interval to find the next drawing. Audio in external apps is not delayed.

For animation, start with automatic duplicate detection, medium quality and a 60 FPS target. On a 180 Hz display, try 90 FPS if the GPU can sustain it. Output FPS includes held frames. Results depend on the scene and GPU.

## Русский

- Генерация учитывает интервал между разными рисунками. При 12 рисунках в секунду и цели 60 FPS программа может добавить четыре промежуточных кадра на каждый переход в движении.
- При резком приближении или отдалении камеры программа сверяет детали изображения, прежде чем отключить интерполяцию. На стоп-кадрах и монтажных склейках повторы сохраняются.
- Захват окна, захват экрана и экспорт используют общий алгоритм распознавания движения. При захвате программа ненадолго задерживает видео, чтобы получить следующий рисунок. Звук во внешних приложениях остаётся без задержки.

Для аниме попробуйте автоматический пропуск повторов, среднее качество и цель 60 FPS. На дисплее 180 Гц можно выбрать 90 FPS, если хватает производительности видеокарты. Счётчик FPS включает повторные показы. Результат зависит от сцены и видеокарты.

---

# RTX Screen Enhancer 0.10.0

## English

Enhance a window or display in real time, use a separate OBS output, or export photos and videos with reusable presets. You can pause a video export and resume it after restarting.

Use **EN** or **RU** in the top bar. The main window, compact panel and tray menu switch together.

The up arrow checks for stable releases and installs verified updates. Both Setup and Portable keep your settings. GitHub and Threads icons open other projects and the Threads profile.

Choose **Setup** to install or extract the entire **Portable** ZIP. RTX effects require a compatible NVIDIA GPU and driver on Windows 10 or 11 x64.

## Русский

Первый отдельный выпуск программы для Windows 10 и 11 x64.

- Улучшайте изображение выбранного окна или монитора. В режиме стримера доступно отдельное окно вывода для OBS.
- Настраивайте суперразрешение, генерацию кадров, HDR и Neural Rendering на совместимом оборудовании.
- Экспортируйте фото и видео по одному или очередью. Сохраняйте шаблоны, ставьте экспорт видео на паузу и продолжайте после перезапуска.
- Используйте компактную панель и управление из трея. Классическая палитра и монохромное стекло поддерживают светлую и тёмную темы.
- Переключайте язык кнопкой EN/RU в верхней панели. Язык меняется сразу во всех панелях.
- Проверяйте и устанавливайте обновления по кнопке со стрелкой вверх. Настройки и портативный режим сохраняются.
- Открывайте другие проекты на GitHub и профиль Threads с верхней панели.

Выберите **Setup** для установки или **Portable** для распаковки. Для эффектов RTX нужны совместимая видеокарта NVIDIA и драйвер.

[Поддержать автора](https://boosty.to/shalfey_predskazatel) · [GitHub](https://github.com/Shalfey-Predskazatel?tab=repositories) · [Threads](https://www.threads.com/@shalfey_predskazatel)
