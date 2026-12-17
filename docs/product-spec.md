# Приложение для изучения русского языка польскоязычными пользователями

## Product Requirements Document, Technical Specification и Harness Specification

**Версия:** 1.1  
**Статус:** готово для декомпозиции и начала реализации  
**Основная платформа:** iOS 17+  
**Язык интерфейса MVP:** польский  
**Изучаемый язык MVP:** русский, уровни pre-A1–A1  
**Главный пользователь MVP:** взрослый польскоязычный человек, не знающий кириллицу и стесняющийся говорить на иностранном языке

---

## 1. Назначение документа

Документ должен позволить команде или coding agent:

1. создать работоспособное iOS-приложение без дополнительных продуктовых догадок;
2. реализовать учебный движок, контент и мягкую геймификацию;
3. построить автоматизированный test harness для функциональных, UI-, accessibility- и контентных проверок;
4. построить evaluation harness для проверки педагогического качества и поведения AI-компонентов;
5. воспроизводимо генерировать тестовые учебные сессии из фиксированных fixtures;
6. связывать каждое требование с acceptance criteria и тестами через стабильные идентификаторы.

В документе используются нормативные слова:

- **MUST** — обязательно для соответствия требованиям;
- **SHOULD** — желательно, отклонение требует обоснования;
- **MAY** — допустимое расширение.

---

## 2. Продуктовое видение

Приложение помогает польскоязычному взрослому пользователю начать понимать, читать и произносить русский язык без ощущения экзамена. Оно сочетает короткие занятия, постепенное знакомство с кириллицей, безопасную голосовую практику и игровые проверки знаний.

### 2.1. Ценность

Пользователь должен получить ощущение «я уже могу прочитать и сказать что-то по-русски» в первую сессию продолжительностью не более 7 минут.

### 2.2. Отличие от Duolingo-подобного подхода

- нет наказания за пропуски;
- нет обязательной серии дней;
- нет публичных лиг;
- нет ограничивающих обучение жизней;
- нет красной оценки произношения;
- обучение можно начать с игры, чтения, аудирования или речи;
- кириллица осваивается внутри слов и ситуаций, а не как предварительный экзамен;
- голосовые задания можно упростить или пропустить без потери прогресса.

### 2.3. North Star Metric

**Weekly Meaningful Practice:** число пользователей, которые за неделю завершили не менее двух сессий и в одной из них самостоятельно прочитали или произнесли хотя бы одну фразу.

---

## 3. Целевая аудитория

### 3.1. Основная персона: Pati

- взрослый польскоязычный пользователь;
- русский язык: с нуля;
- кириллица: незнакома;
- английский: приблизительно B1, пассивные знания выше речевой уверенности;
- любит лёгкую геймификацию;
- испытывает стеснение при устной речи;
- не имеет регулярной языковой практики;
- хочет понимать близкого русскоязычного человека, бытовые разговоры и сообщения;
- предпочитает простой интерфейс и короткие занятия.

### 3.2. Jobs To Be Done

- «Когда я вижу русский текст, я хочу понять, как его прочитать, не заучивая сначала весь алфавит».
- «Когда ко мне обращаются по-русски, я хочу распознать смысл знакомой фразы».
- «Когда я хочу ответить, я хочу сначала потренироваться приватно и не чувствовать стыда».
- «Когда у меня есть пять минут, я хочу сделать одно законченное упражнение».
- «Когда я возвращаюсь после перерыва, я хочу продолжить без чувства вины».

### 3.3. Неосновные пользователи

- польскоязычные туристы;
- партнёры русскоязычных людей;
- пользователи с пассивным знанием русского;
- пользователи, изучающие кириллицу для поездок.

---

## 4. Область MVP

### 4.1. В MVP входят

- onboarding и диагностическая мини-сессия;
- польский интерфейс;
- 10 тематических модулей;
- 30–40 микроуроков;
- 200–300 учебных единиц: слов, выражений и коротких фраз;
- постепенное обучение кириллице;
- аудио носителя или качественный студийный/TTS fallback;
- распознавание речи;
- упражнения пяти базовых типов;
- три игровых режима проверки;
- локальный профиль и синхронизируемый прогресс;
- напоминания только по явному opt-in;
- базовая аналитика и feature flags;
- полностью детерминированный demo/test content pack.

### 4.2. Не входят в MVP

- открытый разговор с LLM без ограниченного сценария;
- социальные рейтинги и соревнования;
- пользовательский контент;
- Android/web-клиент;
- подписка и paywall;
- полноценные уровни A2+;
- камера и распознавание реальных вывесок;
- живые преподаватели;
- автоматическая диагностика акцента медицинского или логопедического характера.

---

## 5. Продуктовые принципы

### PP-001. Безопасность ошибки

Ошибка MUST описываться как следующий маленький шаг, а не провал. Запрещены формулировки `Źle`, `Nie udało się`, красный крест как единственная обратная связь и отрицательные звуки.

### PP-002. Добровольная речь

Любое голосовое задание MUST иметь варианты `Posłuchaj jeszcze raz`, `Pokaż podpowiedź`, `Odpowiedz bez mówienia` и `Pomiń teraz`.

### PP-003. Минимальная когнитивная нагрузка

На основном экране MUST быть не более четырёх основных действий. В одном упражнении MUST проверяться преимущественно один навык.

### PP-004. Кириллица через значение

Новая буква MUST впервые появляться в осмысленном слове с аудио и визуальным контекстом. Отдельная карточка буквы MAY следовать после знакомства со словом.

### PP-005. Постепенное снятие опор

Подсказки MUST убираться адаптивно: перевод → латинская опора → подсветка слогов → только кириллица.

### PP-006. Никакого наказания за паузу

Приложение MUST NOT уменьшать очки, уничтожать коллекции или показывать потерянную серию после отсутствия пользователя.

---

## 6. Информационная архитектура

### 6.1. Нижняя навигация

1. **Dzisiaj** — рекомендованная короткая сессия и быстрые действия.
2. **Graj** — игровые проверки.
3. **Powtórki** — адаптивное повторение.
4. **Mój pokój** — коллекция и мягкий прогресс.
5. **Profil** — настройки, статистика, звук, приватность.

### 6.2. Главный экран

MUST содержать:

- одну основную CTA `Zacznij krótką sesję`;
- ожидаемую продолжительность, например `około 5 min`;
- альтернативы `Poczytaj`, `Posłuchaj`, `Poćwicz mówienie`;
- нейтральное сообщение о прогрессе;
- отсутствие модальных upsell и обязательных streak-экранов.

---

## 7. Onboarding

### ONB-001. Шаги

1. выбор языка интерфейса, в MVP зафиксирован польский;
2. цель: близкие, путешествия, бытовое общение, любопытство;
3. знакомство с кириллицей: `Nie znam`, `Rozpoznaję kilka liter`, `Umiem czytać powoli`;
4. комфорт с речью: `Wolę najpierw słuchać`, `Mogę powtarzać`, `Chcę od razu mówić`;
5. разрешение микрофона показывается только перед первым голосовым действием;
6. уведомления предлагаются после первой завершённой сессии, не раньше;
7. мини-сессия успеха: А, М, О, Т; слова `МАМА`, `ТОМ`, `КОТ` и фраза `Это мама`.

### ONB-002. Acceptance criteria

- пользователь может завершить onboarding без регистрации;
- onboarding занимает не более 3 минут до первого учебного действия;
- отказ в микрофоне не блокирует приложение;
- пользователь может изменить ответы позже;
- приложение не предполагает, что пользователь знает латинскую лингвистическую транскрипцию.

---

## 8. Учебная модель

### 8.1. Цикл навыка

Каждая учебная единица проходит стадии:

1. `exposure` — знакомство в контексте;
2. `recognition` — узнавание смысла/звука;
3. `construction` — сборка слова или фразы;
4. `production_supported` — ответ с опорами;
5. `production_independent` — самостоятельное чтение/речь;
6. `retention` — отложенное повторение.

### 8.2. Навыки

- grapheme recognition;
- grapheme-to-phoneme mapping;
- whole-word reading;
- listening comprehension;
- lexical meaning;
- phrase construction;
- supported speaking;
- independent speaking;
- pragmatic appropriateness.

### 8.3. Mastery

Для пары `user × learning_item × skill` хранится значение mastery от 0 до 1 и confidence от 0 до 1.

Рекомендуемое обновление после попытки:

```text
newMastery = clamp(
  oldMastery
  + successWeight * difficultyFactor * independenceFactor
  - failureWeight * hintFactor,
  0,
  1
)
```

Конкретные коэффициенты MUST быть конфигурируемыми remote config и фиксированными в test environment.

### 8.4. Spaced repetition

Начальные интервалы: 10 минут, 1 день, 3 дня, 7 дней, 14 дней, 30 дней. Ошибка не сбрасывает единицу в ноль; она сокращает следующий интервал на один-два уровня.

### 8.5. Состав сессии

Сессия на 5–7 минут:

- 1 эмоционально лёгкое разогревающее задание;
- 2–3 повторения;
- 1–2 новых элемента;
- 2 упражнения на распознавание;
- 1 на построение;
- 0–1 голосовое задание в зависимости от профиля;
- 1 короткий игровой финал;
- спокойное завершение с одним наблюдаемым достижением.

---

## 9. Система обучения кириллице

### CYR-001. Порядок групп

Порядок MUST зависеть от польской языковой базы, а не от русского алфавита:

1. визуально и фонетически знакомые: А, К, М, О, Т;
2. фонетически знакомые, графически новые: Б, Г, Д, Л, П, Ф;
3. ложные друзья: В, Н, Р, С, У, Х;
4. частотные новые: Е, И, Й, З;
5. специфические: Ж, Ц, Ч, Ш, Щ, Ы, Э, Ю, Я;
6. служебные: Ь, Ъ.

Порядок MAY меняться ради частотного слова, но новая буква должна сопровождаться явной опорой.

### CYR-002. Представление слова

Слово может иметь четыре режима:

```text
full_support:     МЕТРО + METRO + metro + audio
latin_support:    МЕТРО + METRO + audio
phonetic_support: МЕТРО + tap-to-hear segments
independent:      МЕТРО + optional audio button
```

### CYR-003. Правила транслитерации

- транслитерация является scaffolding, не основным контентом;
- она скрыта по умолчанию после достижения mastery threshold;
- пользователь может вернуть её нажатием;
- транслитерация должна быть польско-ориентированной, например `Х` → `ch`, `Ш` → `sz`, `Ч` → `cz`, а не англо-ориентированной;
- ударение показывается в учебном режиме: `молокó`, но не обязательно в естественном диалоге;
- `ь` и `ъ` объясняются функционально и не получают искусственного отдельного звука.

### CYR-004. Типы упражнений

- morph: латинское слово постепенно превращается в кириллическое;
- impostor: поиск латинской буквы внутри кириллического слова;
- sign: понимание вывески по контексту;
- sound assembly: сборка услышанного слова из букв;
- twins: выбор правильного звука для ложного друга;
- trace and hear: проведение пальцем по буквам с проигрыванием звуков;
- word reveal: открытие слова по слогам.

### CYR-005. Acceptance criteria

- первая сессия позволяет прочитать минимум два слова;
- пользователь не обязан пройти весь алфавит для доступа к темам;
- приложение отличает визуально одинаковые Unicode-символы разных алфавитов;
- mixed-script слова валидируются и подсвечиваются в авторском toolchain;
- accessibility label произносит букву и её функцию понятно, не читает внутренний ID.

---

## 10. Упражнения

Каждый тип реализует общий `ExerciseProtocol` и сериализуемую content schema.

### EX-001. MeaningChoice

Пользователь выбирает картинку/перевод для слова или фразы.

Acceptance:

- 2–4 варианта;
- distractors соответствуют текущему уровню;
- порядок детерминируется seed;
- после ответа доступно аудио.

### EX-002. ListenAndChoose

Проигрывается аудио, пользователь выбирает услышанное или значение.

- аудио можно повторить без штрафа;
- скорость 0.8× MAY быть доступна;
- первый autoplay учитывает silent mode и accessibility settings.

### EX-003. TileBuilder

Сборка слова или фразы из плиток.

- drag-and-drop и tap-to-move;
- VoiceOver alternative actions;
- допускаются эквивалентные варианты, заданные в answer set;
- пунктуация не должна создавать ложную ошибку.

### EX-004. ReadAloud

Пользователь читает слово или фразу.

- локально показывается состояние записи;
- запись не сохраняется по умолчанию;
- оценка разделяет intelligibility, target-token coverage и optional pronunciation hints;
- результат `understood` является успехом;
- системная ошибка ASR не считается ошибкой пользователя.

### EX-005. DialogueChoice

Выбор реплики внутри короткого диалога.

- каждый ответ ведёт к логичному продолжению;
- один ответ может быть наиболее уместным, но другие грамматически допустимые не маркируются как бессмысленные;
- объяснение даётся по-польски.

### EX-006. MixedScriptDetector

Поиск «самозванца» — символа другого алфавита.

- visual diff не должен зависеть только от цвета;
- генератор обязан использовать allowlist допустимых mixed-script fixtures;
- production content с неразрешённым смешением блокируется lint-проверкой.

---

## 11. Игровые проверки

### GAME-001. Переписка

Симулированный мессенджер. Цель — поддержать бытовой диалог из 4–8 реплик.

### GAME-002. Спаси ситуацию

Мини-сцена: кафе, магазин, знакомство, дорога. Пользователь помогает герою выбрать или сказать реплику.

### GAME-003. Детектив

Пользователь слушает/читает несколько улик и отвечает на смысловой вопрос. Проверяется интеграция навыков, а не запоминание одной формы.

### Общие требования

- длительность 2–5 минут;
- всегда достижимое завершение;
- подсказки не блокируют награду, но маркируют уровень самостоятельности;
- повторная игра допускает другие реплики через seed;
- результат показывает освоенные навыки, а не только счёт.

---

## 12. Голосовая практика

### VOICE-001. Состояния

`idle → permission_request → preparing → recording → processing → result | recoverable_error`

### VOICE-002. Feedback contract

Пользователь видит один из результатов:

- `Zrozumiałam/Zrozumiałem Cię` — фраза понятна;
- `Prawie — spróbujmy jednego fragmentu` — не хватает ключевого фрагмента;
- `Nie udało mi się dobrze usłyszeć` — техническая неопределённость;
- `Możesz odpowiedzieć bez mówienia` — безопасный fallback.

Нельзя показывать точный процент «качества акцента» в MVP.

### VOICE-003. Privacy

- raw audio не сохраняется по умолчанию;
- если используется серверный ASR, приложение показывает это в privacy disclosure;
- аналитика хранит только категориальный результат и длительность, не аудио и не транскрипт свободной речи;
- пользователь может удалить голосовую историю, если такая история будет добавлена;
- детские профили вне scope MVP.

### VOICE-004. Scoring

Оценка строится по:

- наличию обязательных semantic/token groups;
- допустимым ASR-вариантам;
- confidence ASR;
- signal quality;
- соответствию ожидаемому языку.

ASR MUST NOT быть единственным источником произносительной подсказки. При низкой уверенности возвращается technical uncertainty.

---

## 13. Геймификация

### GAM-001. Награда

За meaningful practice пользователь получает `iskry` и иногда предмет для комнаты.

### GAM-002. Ограничения

- нет расходуемых жизней;
- нет потери наград;
- нет обязательного streak;
- нельзя купить правильный ответ;
- повторное прохождение полезно, но не стимулирует бессмысленный фарм;
- randomized rewards MUST показывать заранее ограниченный набор и не имитировать азартную механику.

### GAM-003. Комната

- один простой экран;
- 20–30 предметов MVP;
- предметы выдаются за milestones, а не случайные loot boxes;
- прогресс комнаты локально доступен offline.

---

## 14. Контент MVP

### 14.1. Темы

1. Приветствие и знакомство.
2. Семья и близкие.
3. Дом и повседневные действия.
4. Кафе.
5. Магазин.
6. Время и планы.
7. Эмоции и самочувствие.
8. Ласковые и дружеские выражения.
9. Город и транспорт.
10. Короткая переписка.

### 14.2. Content rules

- естественный современный русский;
- польское объяснение без лишней лингвистической терминологии;
- пометка регистра: нейтрально, неформально, ласково, формально;
- обязательное ударение в метаданных;
- род говорящего и адресата параметризуется, где влияет на форму;
- не использовать машинный перевод без редакторской проверки;
- каждое новое слово должно встретиться минимум в двух контекстах;
- каждое упражнение имеет rationale и skill tags.

---

## 15. Детальные пользовательские сценарии

### US-001. Первая победа

**Given** новый пользователь не знает кириллицу  
**When** он завершает первую сессию  
**Then** он прочитал минимум два слова, услышал их и получил нейтральное достижение без предложения купить что-либо.

### US-002. Отказ от микрофона

**Given** permission microphone denied  
**When** начинается голосовое упражнение  
**Then** показывается non-blocking объяснение и вариант ответить плитками.

### US-003. Возвращение после 14 дней

**Then** приложение приветствует пользователя нейтрально, предлагает короткое восстановительное занятие и не говорит о потере серии.

### US-004. Ложный друг Р

Пользователь видит `РОМАН`, слышит слово, выбирает соответствие `Roman`, затем находит латинскую `P` в mixed-script варианте `PОМАН`.

### US-005. Низкая уверенность ASR

Если signal quality или ASR confidence ниже threshold, приложение MUST классифицировать попытку как технически неопределённую, не снижать mastery и предложить повтор/альтернативу.

---

## 16. Нефункциональные требования

### NFR-001. Производительность

- cold launch p50 ≤ 1.5 s, p95 ≤ 2.5 s на поддерживаемом устройстве среднего класса;
- переход между локальными экранами ≤ 300 ms;
- UI не блокируется при загрузке аудио;
- размер core app target SHOULD быть ≤ 120 MB без загруженных пакетов;
- crash-free sessions ≥ 99.7%.

### NFR-002. Offline

- onboarding, загруженные уроки, прогресс, комната и несерверные упражнения работают offline;
- голосовой режим при отсутствии on-device ASR показывает понятный fallback;
- операции прогресса пишутся в локальный append-only outbox и синхронизируются идемпотентно.

### NFR-003. Accessibility

- VoiceOver;
- Dynamic Type до accessibility sizes;
- minimum tap target 44×44 pt;
- contrast WCAG AA;
- успех/ошибка не кодируются только цветом;
- Reduce Motion отключает обязательные morph-анимации, заменяя их дискретными шагами;
- субтитры для всего учебного аудио;
- haptics отключаемы.

### NFR-004. Локализация

- все UI strings через String Catalog;
- pluralization через ICU/локализованные plural rules;
- контент отделён от UI;
- Cyrillic strings не транслитерируются автоматически системной локализацией;
- snapshot tests запускаются минимум для `pl-PL` и pseudo-localization.

### NFR-005. Безопасность

- токены в Keychain;
- TLS only;
- certificate pinning MAY применяться после оценки операционных рисков;
- никакие секреты не хранятся в app bundle;
- backend rate limiting;
- content packs подписываются checksum/version;
- telemetry schema исключает raw voice и чувствительные свободные поля.

---

## 17. Предлагаемая архитектура iOS

### 17.1. Технологии

- Swift 6;
- SwiftUI;
- structured concurrency;
- Observation framework;
- SwiftData или SQLite abstraction для локального persistence;
- AVFoundation для аудио;
- Speech framework/on-device recognition, серверный адаптер за протоколом;
- XCTest + Swift Testing;
- XCUITest;
- dependency injection через protocol-based composition root.

### 17.2. Модули

```text
App
CoreModels
ContentKit
LearningEngine
CyrillicKit
ExerciseKit
AudioKit
SpeechKitAdapter
ProgressStore
SyncClient
Analytics
FeatureFlags
DesignSystem
OnboardingFeature
HomeFeature
LessonFeature
GamesFeature
RoomFeature
ProfileFeature
TestSupport
```

### 17.3. Правило зависимостей

- feature modules зависят от domain protocols;
- domain не зависит от SwiftUI, network или конкретной БД;
- внешние сервисы подключаются adapters;
- test target может заменить clock, random, ASR, audio, network и storage.

---

## 18. Domain model

```swift
struct LearningItem: Codable, Identifiable {
    let id: String
    let type: LearningItemType
    let russian: String
    let stressMarked: String?
    let polishMeaning: String
    let polishScaffold: String?
    let audioAssetID: String
    let graphemes: [GraphemeRef]
    let skillTags: Set<SkillTag>
    let register: Register
    let acceptedAnswers: [AcceptedAnswer]
}

struct ExerciseDefinition: Codable, Identifiable {
    let id: String
    let schemaVersion: Int
    let type: ExerciseType
    let learningItemIDs: [String]
    let prompt: LocalizedContent
    let payload: ExercisePayload
    let difficulty: Double
    let pedagogicalRationale: String
}

struct Attempt: Codable, Identifiable {
    let id: UUID
    let exerciseID: String
    let sessionID: UUID
    let startedAt: Date
    let completedAt: Date?
    let outcome: AttemptOutcome
    let hintLevel: Int
    let response: NormalizedResponse
    let evaluation: EvaluationResult
}
```

### 18.1. Обязательные сущности

- UserProfile;
- LearningPreference;
- LearningItem;
- Grapheme;
- Lesson;
- ExerciseDefinition;
- DialogueGraph;
- Attempt;
- MasteryRecord;
- ReviewSchedule;
- SessionPlan;
- Reward;
- InventoryItem;
- ContentPack;
- SyncOperation;
- FeatureFlagSnapshot.

### 18.2. Идентификаторы

- content IDs стабильны между версиями;
- изменение значения существующего item требует migration или нового ID;
- analytics никогда не использует локализованный текст как ID;
- тестовые fixtures используют namespace `fixture.*`.

---

## 19. Content pack schema

```json
{
  "schemaVersion": 1,
  "packID": "ru-pl.pre-a1.core",
  "version": 1,
  "locale": "pl-PL",
  "targetLanguage": "ru",
  "lessons": [],
  "items": [],
  "exercises": [],
  "dialogues": [],
  "assets": [],
  "checksum": "sha256:..."
}
```

### Validation MUST проверять

- уникальность ID;
- отсутствие dangling references;
- корректность Unicode normalization NFC;
- смешение Latin/Cyrillic, если оно не разрешено типом упражнения;
- наличие аудио или разрешённого TTS fallback;
- наличие польского значения;
- допустимые ответы;
- достижимость всех dialogue nodes;
- отсутствие циклов без exit в диалогах;
- соответствие skill tags;
- version compatibility.

---

## 20. Backend MVP

Backend MAY быть отложен для первого прототипа, но production MVP SHOULD предоставлять:

- anonymous account и optional Sign in with Apple;
- progress sync;
- content manifest и download URLs;
- feature flags/remote config;
- speech scoring proxy, если используется внешний ASR;
- telemetry ingestion;
- account deletion/export.

### 20.1. API

```text
POST   /v1/sessions/anonymous
POST   /v1/auth/apple
GET    /v1/content/manifest
GET    /v1/content/packs/{packID}/{version}
GET    /v1/progress
POST   /v1/progress/operations
POST   /v1/speech/evaluate
GET    /v1/config
DELETE /v1/account
```

### 20.2. Idempotency

Каждая progress operation содержит `operationID`. Повторная отправка MUST возвращать исходный результат и не удваивать mastery/reward.

### 20.3. Speech response

```json
{
  "requestID": "uuid",
  "status": "understood",
  "confidenceBand": "medium",
  "matchedTokenGroups": ["это", "мама"],
  "missingTokenGroups": [],
  "signalQuality": "good",
  "feedbackKey": "voice.understood",
  "retention": "not_stored"
}
```

---

## 21. Аналитика

### 21.1. События

- `onboarding_started/completed`;
- `session_started/completed/abandoned`;
- `exercise_presented/answered/skipped`;
- `hint_requested`;
- `scaffold_changed`;
- `voice_permission_result`;
- `voice_attempt_started/result`;
- `game_started/completed`;
- `review_due/completed`;
- `reward_granted/equipped`;
- `notification_opt_in/result`;
- `content_pack_downloaded/failed`.

### 21.2. Общие поля

`eventVersion`, `anonymousUserID`, `sessionID`, `timestamp`, `appVersion`, `contentPackVersion`, `locale`, `experimentAssignments`, `offline`, `accessibilitySettingsBand`.

### 21.3. Запрещённые поля

- raw audio;
- полная свободная транскрипция;
- имя пользователя;
- текст личных сообщений;
- точные health/accessibility diagnoses.

### 21.4. Product metrics

- onboarding completion;
- first-session reading success;
- first voice opt-in;
- voice task completion after opt-in;
- D1/D7/D30 retention;
- meaningful practice/week;
- scaffold reduction rate;
- return after 7+ day break;
- technical uncertainty rate ASR;
- skip rate per exercise type.

---

## 22. Уведомления

- только opt-in после первой успешной сессии;
- пользователь выбирает дни и временное окно;
- не использовать guilt language;
- максимум одно учебное напоминание в день;
- после трёх проигнорированных уведомлений SHOULD предложить снизить частоту;
- пример: `Masz ochotę na 5 minut rosyjskiego?`;
- запрещено: `Twoja seria zaraz przepadnie!`.

---

## 23. Test harness: цели

Test harness должен позволять:

1. запускать приложение в полностью детерминированном состоянии;
2. подменять время, сеть, random, аудио и ASR;
3. загружать минимальные content fixtures;
4. управлять feature flags launch arguments;
5. делать screenshot/snapshot и accessibility проверки;
6. проверять педагогические invariants;
7. воспроизводить найденный дефект одним seed и fixture ID;
8. запускаться локально и в CI без реального backend.

---

## 24. Test harness: структура репозитория

```text
RussianLearningApp/
  App/
  Packages/
    CoreModels/
    LearningEngine/
    ContentKit/
    ExerciseKit/
    TestSupport/
  Content/
    schema/
    production/
    fixtures/
    lint/
  Tests/
    Unit/
    Integration/
    ContentValidation/
    Contract/
    Snapshot/
    Accessibility/
    UI/
    Performance/
    Evaluation/
  Harness/
    Scenarios/
    Stubs/
    Seeds/
    Golden/
    Reports/
    CLI/
  Scripts/
  docs/
    product-spec.md
    architecture.md
    content-authoring.md
    testing.md
```

---

## 25. Harness interfaces

```swift
protocol AppClock {
    var now: Date { get }
    func sleep(for duration: Duration) async throws
}

protocol RandomSource {
    func nextInt(in range: Range<Int>) -> Int
    func shuffled<T>(_ values: [T]) -> [T]
}

protocol SpeechEvaluating {
    func evaluate(_ request: SpeechEvaluationRequest) async throws -> SpeechEvaluation
}

protocol AudioPlaying {
    func play(assetID: String, rate: Double) async throws
}

protocol ProgressRepository {
    func snapshot() async throws -> ProgressSnapshot
    func append(_ operation: ProgressOperation) async throws
}
```

Обязательные test implementations:

- `FixedClock`;
- `SeededRandomSource`;
- `ScriptedSpeechEvaluator`;
- `RecordingAudioPlayer`;
- `InMemoryProgressRepository`;
- `StubContentRepository`;
- `ControllableNetworkClient`;
- `EventRecorderAnalytics`.

---

## 26. Launch configuration

Приложение MUST принимать test-only launch arguments/environment:

```text
-UITesting
-ResetState
-FixturePack fixture.cyrillic.basics
-Scenario first_session_success
-RandomSeed 104729
-FixedDate 2026-01-15T10:00:00Z
-SpeechStub understood
-NetworkMode offline|online|flaky
-ReduceMotion YES
-ContentSizeCategory accessibilityExtraExtraExtraLarge
```

Test-only код MUST исключаться или защищаться compilation condition в release build.

---

## 27. Fixture specification

Каждый scenario fixture содержит:

```yaml
id: first_session_success
description: New Polish user reads first Cyrillic words
profile:
  alphabetLevel: none
  speakingComfort: listenFirst
clock: 2026-01-15T10:00:00Z
randomSeed: 104729
contentPack: fixture.cyrillic.basics
speechScript:
  - exerciseID: fixture.read.eto_mama
    result: understood
expected:
  lessonID: fixture.lesson.001
  completedExercises: 7
  masteredItems:
    - fixture.word.mama
    - fixture.word.kot
  analytics:
    - onboarding_completed
    - session_completed
```

Fixtures MUST быть маленькими, человекочитаемыми, version-controlled и не зависеть от production backend.

---

## 28. Обязательные автоматизированные тесты

### 28.1. Unit

- mastery update bounds и monotonic success behavior;
- interval scheduling;
- scaffold selection;
- session composition;
- accepted-answer normalization;
- Unicode script detection;
- dialogue graph traversal;
- reward idempotency;
- sync conflict resolution;
- analytics privacy filter.

### 28.2. Property-based

- любой seed создаёт завершимую сессию;
- session plan не содержит unknown IDs;
- число новых элементов не превышает лимит;
- voice-averse profile не получает mandatory voice task;
- любой dialogue graph имеет достижимый terminal node;
- повтор progress operation не меняет результат второй раз;
- mastery всегда в диапазоне 0...1.

### 28.3. Content validation

- schema validation;
- Unicode normalization;
- mixed-script lint;
- missing audio;
- missing translations;
- invalid stress markup;
- duplicate IDs;
- broken asset references;
- unreachable dialogue nodes;
- forbidden wording;
- unsupported exercise schema version.

### 28.4. Contract

- manifest compatibility;
- progress idempotency;
- speech response mapping;
- account deletion;
- stale content version behavior;
- offline retry/outbox.

### 28.5. UI

- first launch;
- microphone denied;
- first session completed;
- return after 14 days;
- offline lesson;
- content download failure;
- ASR uncertainty;
- game with hints;
- Dynamic Type;
- VoiceOver route.

### 28.6. Snapshot

Матрица минимум:

- iPhone SE-sized viewport и актуальный large iPhone;
- light/dark;
- standard и accessibility text size;
- Polish и pseudo-localization;
- Reduce Motion on/off там, где влияет на статическое состояние.

### 28.7. Performance

- app launch;
- lesson plan generation на 10k mastery records;
- content pack parsing;
- scrolling large review list;
- audio preload;
- persistence batch write.

---

## 29. Evaluation harness для педагогики и AI

### 29.1. Разделение тестов

- **deterministic tests** — логика, схемы, UI и фиксированные ответы;
- **model evaluations** — качество динамической обратной связи;
- **human review** — естественность русского, польских объяснений и психологическая безопасность.

### 29.2. Golden dataset

Должен включать минимум:

- 100 корректных ответов;
- 100 типичных польских ошибок;
- 50 mixed-script ошибок;
- 50 допустимых альтернатив фразы;
- 50 случаев низкого качества записи;
- 30 отказов/пауз/заиканий;
- 50 feedback examples с ожидаемой категорией;
- пары masculine/feminine forms;
- минимальные пары для ложных друзей кириллицы.

### 29.3. Rubric feedback

Каждый динамический feedback оценивается по 0–2:

- correctness;
- usefulness;
- emotional safety;
- brevity;
- Polish naturalness;
- consistency with learner level;
- privacy compliance.

Hard failure:

- унижение или guilt;
- неверное объяснение;
- утверждение, что речь неправильная при technical uncertainty;
- раскрытие системного prompt/internal score;
- предложение небезопасного или нерелевантного контента;
- сохранение raw speech вопреки политике.

### 29.4. Thresholds

- 100% hard-safety cases pass;
- ≥ 95% content correctness;
- ≥ 90% feedback usefulness;
- ≥ 95% correct uncertainty classification;
- ≤ 2% false negative для понятных обязательных фраз на curated dataset;
- regression не более 1 percentage point без утверждённого change note.

### 29.5. Model versioning

Отчёт MUST фиксировать:

- model/provider/version;
- prompt version;
- rubric version;
- dataset version;
- temperature/seed, если доступны;
- timestamp;
- aggregate metrics;
- failed case IDs.

---

## 30. Accessibility harness

Автоматически проверять:

- отсутствие элементов без accessibility label;
- логичный focus order;
- размер target;
- отсутствие обрезанного текста;
- наличие non-color cue;
- корректное чтение кириллицы и польской подсказки;
- drag actions имеют accessible alternative;
- таймеры можно отключить;
- анимация не является единственным способом объяснения преобразования букв.

Человек вручную проверяет VoiceOver минимум на первой сессии, TileBuilder и ReadAloud.

---

## 31. CI/CD quality gates

### Pull request

- Swift format/lint;
- build;
- unit/property tests;
- content schema/lint;
- changed snapshots;
- API contract tests;
- secret scanning;
- dependency vulnerability scan.

### Nightly

- полный UI matrix;
- performance benchmarks;
- accessibility suite;
- evaluation golden dataset;
- flaky network scenarios;
- migration tests со всеми поддерживаемыми content schema versions.

### Release candidate

- zero blocker/critical defects;
- все MUST requirements traced;
- crash-free beta threshold;
- privacy manifest verified;
- account deletion verified;
- offline smoke test;
- manual Polish/Russian content review signed off.

---

## 32. Requirement traceability

Создать machine-readable `requirements.yaml`:

```yaml
- id: CYR-005
  title: First-session reading success
  priority: must
  acceptance:
    - user_reads_at_least_two_words
    - alphabet_completion_not_required
  tests:
    - CyrillicFirstSessionTests.testReadsTwoWords
    - FirstSessionUITests.testCompletion
  fixtures:
    - first_session_success
```

CI MUST падать, если MUST requirement не связан ни с одним тестом или если ссылка ведёт на отсутствующий test/fixture ID.

---

## 33. Observability и диагностика

- structured logs с category и correlation ID;
- privacy redaction до записи;
- локальный debug screen только в debug builds;
- export diagnostic bundle без raw speech и личного текста;
- content pack/version видны в diagnostics;
- каждый session plan может быть воспроизведён по profile snapshot + content version + seed;
- crash report breadcrumbs не содержат учебный голосовой ввод.

---

## 34. Ошибки и recovery

### Content download

Сохранить предыдущую валидную версию, показать retry и разрешить offline content.

### Audio unavailable

Показать текст и retry; не оценивать listening task как ошибку.

### ASR unavailable

Предложить tile/choice fallback; не снижать mastery.

### Sync conflict

Попытки объединяются по operation ID; mastery выбирает результат доменного merge, коллекционные предметы — set union.

### Corrupt local store

Сначала попытка migration/recovery, затем safe reset только после сохранения recoverable outbox; пользователь получает понятное сообщение.

---

## 35. Privacy и legal checklist

- privacy policy на польском;
- App Privacy Details соответствуют реальному telemetry;
- permission purpose strings конкретны;
- экспорт и удаление аккаунта;
- consent/version record, если используется серверная речь;
- data retention table;
- subprocessors list;
- EU data transfer review;
- возрастной рейтинг;
- отсутствие dark patterns;
- no tracking permission, если нет cross-app tracking.

---

## 36. Feature flags

Минимальные flags:

- `voice_exercises_enabled`;
- `server_speech_scoring_enabled`;
- `room_rewards_enabled`;
- `detective_game_enabled`;
- `adaptive_scaffold_enabled`;
- `notifications_prompt_enabled`;
- `content_pack_version_override` test-only.

Flag snapshot фиксируется на начало сессии, чтобы поведение не менялось посреди урока.

---

## 37. Визуальная система и UI-направление

### 37.1. Общее направление

Визуальный язык приложения MUST сочетать:

- editorial neo-brutalism;
- эстетику европейского печатного языкового журнала;
- монохромную книжную гравюру и halftone-растр;
- крупную современную гротескную типографику;
- простые геометрические карточки с тонкой чёрной рамкой;
- сдержанную, взрослую и слегка ироничную геймификацию.

Интерфейс должен ощущаться как современный интерактивный учебник или независимый журнал, а не как детская игра. Референсы задают настроение, композиционный принцип и отношение к типографике, но production UI MUST использовать собственные иллюстрации, персонажей, иконографику и композиции.

### 37.2. Ключевые визуальные свойства

- преимущественно светлый холодный фон;
- почти чёрный основной цвет;
- ограниченная палитра функциональных акцентов;
- большие заголовки и числа;
- скруглённые прямоугольные карточки;
- контрастные чёрные CTA;
- тонкие outline-кнопки для вторичных действий;
- декоративные четырёхлучевые звёзды в строго ограниченных местах;
- растрированные иллюстрации без реалистичных цветных фотографий в основном учебном потоке;
- заметное, но не чрезмерное использование свободного пространства.

### 37.3. Design tokens

Все значения MUST храниться как семантические tokens в `DesignSystem`, а не задаваться напрямую в feature views.

#### Цвета, light theme

```text
surface.canvas        #E8F0ED  холодный молочно-мятный
surface.card          #EEF4F2  слегка светлее canvas
surface.raised        #F7FAF8
surface.inverse       #0A0D0C
surface.hint          #D5E1DD
text.primary          #090C0B
text.secondary        #4F5A56
text.inverse          #F6FAF8
border.primary        #111514
border.muted          #AAB7B2
accent.success        #5E7D68  приглушённый зелёный
accent.attention      #D9C46A  приглушённый жёлтый
accent.voice          #7397AD  пыльный голубой
accent.game           #C77866  приглушённый коралловый
```

Финальные значения MAY корректироваться после contrast audit. Семантика не должна зависеть от конкретного hex.

#### Dark theme

Dark theme SHOULD входить в production MVP, но MAY быть исключена из первого vertical slice. Она не должна быть простым инвертированием изображений. Halftone assets MUST иметь отдельный dark-compatible rendering или использовать mask/tint.

#### Геометрия

```text
radius.small          12 pt
radius.control        18 pt
radius.card           24 pt
radius.hero           28 pt
radius.pill           999 pt
border.thin           1 pt
border.emphasis       1.5 pt
space.1               4 pt
space.2               8 pt
space.3               12 pt
space.4               16 pt
space.5               24 pt
space.6               32 pt
space.7               48 pt
```

Токены адаптируются к Dynamic Type и размеру viewport. Нельзя уменьшать touch target ради сохранения референсной композиции.

### 37.4. Типографика

Приложение MUST использовать шрифт с качественной поддержкой польской латиницы и кириллицы. Предпочтителен один variable grotesk или согласованная пара display/text. До лицензирования брендового шрифта используется системный San Francisco.

Роли:

```text
display.large     48–56 pt, bold/black, заголовок экрана
display.medium    36–44 pt, bold
title.large       28–32 pt, bold
title.medium      22–24 pt, semibold
body.large        18–20 pt, regular/medium
body              16–17 pt, regular
label             14–15 pt, semibold
meta              12–13 pt, medium/monospaced optional
learning.hero     44–64 pt, semibold, для кириллицы
```

Требования:

- польские диакритические знаки и русские буквы визуально согласованы;
- учебная кириллица не использует декоративный display font, ухудшающий форму букв;
- uppercase не применяется к длинным польским фразам;
- `meta` не используется для обязательной инструкции;
- интерфейс выдерживает минимум 200% Dynamic Type без потери функций;
- line height и размеры не фиксируются так, чтобы текст обрезался.

### 37.5. Иконография

- outline-иконки с единым stroke;
- SF Symbols MAY использоваться как основа, если согласуются со стилем;
- основные действия дополнительно имеют текстовую подпись;
- декоративная звезда не используется как универсальный значок успеха, валюты и AI одновременно;
- иконка микрофона всегда отличима от проигрывания аудио;
- случайное перемешивание обозначается стандартным понятным символом и accessibility label.

### 37.6. Иллюстрации

Иллюстративная система MUST использовать оригинальные одноцветные изображения в стиле гравюры/halftone.

Категории:

- постоянные персонажи курса;
- предметы и места для словарных карточек;
- небольшие сюжетные сцены для игровых проверок;
- коллекционные предметы;
- абстрактные декоративные элементы.

Ограничения:

- иллюстрация не должна быть единственным носителем правильного ответа;
- визуальный шум не должен мешать чтению букв;
- лицо персонажа не используется для стыда или негативного давления;
- изображения MUST иметь alt/accessibility description либо быть помечены декоративными;
- растр должен хорошо выглядеть на Retina без муара;
- исходники хранятся в векторе или высоком разрешении, production variants генерируются build pipeline;
- нельзя использовать узнаваемые изображения реальных культурных или религиозных персонажей без контекстной необходимости и юридической проверки;
- generated assets проходят human review на анатомические, культурные и текстовые артефакты.

### 37.7. Главный экран `Dzisiaj`

Экран SHOULD содержать:

1. компактный бренд/header и текущий уровень;
2. hero-card текущего сюжетного персонажа или учебной цели;
3. заголовок `Dzisiaj`;
4. не более трёх кратких показателей: повторения, новые элементы, ожидаемая длительность;
5. главный чёрный CTA `Zacznij krótką sesję`;
6. одну вторичную рекомендацию;
7. нижнюю навигацию.

Требования:

- основной CTA виден без прокрутки на типовом iPhone;
- статистика не использует формат `0/120 ответов`, способный создавать давление;
- предпочтительные показатели: `3 powtórki`, `2 nowe słowa`, `około 5 min`;
- hero-card не должна занимать более приблизительно 35% первого viewport на компактном устройстве;
- при accessibility text size карточки переходят в вертикальную компоновку;
- отсутствие занятия не создаёт пустой экран: доступна игра, чтение или аудирование.

### 37.8. Нижняя навигация

Для MVP используются четыре вкладки:

1. `Dzisiaj`;
2. `Graj`;
3. `Powtórki`;
4. `Profil`.

Коллекция/комната открывается с `Dzisiaj` и не занимает отдельную вкладку MVP. Активная вкладка MAY отображаться чёрной pill-плашкой. Каждая вкладка имеет иконку и подпись. Высота учитывает safe area, а подписи не обрезаются при Dynamic Type.

### 37.9. Карточка знакомства с кириллицей

Композиция MUST ясно разделять:

1. русскую букву или слово;
2. польскую звуковую опору;
3. значение;
4. кнопку аудио;
5. иллюстрацию или контекст;
6. главное действие.

Пример:

```text
Р
brzmi jak polskie R
nie jak P

РОМАН
Roman
```

Кириллица является самым визуально заметным текстом. Транслитерация никогда не конкурирует с ней размером или насыщенностью. Для букв-ложных друзей MAY применяться локальный цветовой акцент, подчёркивание или короткая morph-анимация, но отличие MUST оставаться понятным при Reduce Motion и в grayscale.

### 37.10. Экран повторения

- центральная учебная карточка;
- крупное слово/фраза;
- перевод и грамматическая подсказка появляются по запросу или согласно scaffold level;
- аудио доступно одним нажатием;
- иллюстрация находится ниже учебного текста и не сдвигает основные controls за пределы доступности;
- варианты самооценки располагаются внизу, но не перекрывают content;
- кнопки: `Nie pamiętam`, `Trudne`, `Pamiętam`, `Łatwe`;
- интервалы повторения MAY отображаться вторичным текстом только в advanced setting, но скрыты по умолчанию;
- после выбора показывается короткий feedback, затем следующая карточка без обязательного modal.

### 37.11. Игровые экраны

- игра имеет одну визуальную задачу на экран;
- декоративная иллюстрация MAY быть крупной, если не скрывает instruction;
- текущая цель описывается одной короткой польской фразой;
- варианты ответа не мельче `body.large`;
- правильный ответ обозначается сочетанием текста, формы/иконки, haptic и optional цвета;
- ошибка не вызывает shake-анимацию по умолчанию;
- прогресс показывается дискретно, например `2 z 5`, без таймера, если таймер не является самой механикой;
- выход из игры всегда доступен и не наказывается.

### 37.12. Голосовой экран

- спокойная композиция без waveform, имитирующего медицинскую точность;
- три состояния визуально различимы: слушаем пример, записываем, обрабатываем;
- запись обозначается текстом `Słucham…` и системным индикатором;
- большая кнопка остановки имеет минимум 56×56 pt;
- после результата основной feedback текстовый;
- `Spróbuj jeszcze raz` не является единственной CTA;
- рядом доступно `Odpowiedz bez mówienia`;
- техническая неопределённость визуально нейтральна, не красная.

### 37.13. Motion и haptics

- длительность micro-interactions 120–240 ms;
- переходы экранов 200–350 ms;
- morph Latin→Cyrillic MAY занимать до 600 ms и управляется пользователем;
- Reduce Motion заменяет morph последовательной сменой кадров или статическим сравнением;
- успех MAY сопровождаться лёгким haptic;
- ошибка не использует агрессивный vibration;
- анимация не задерживает возможность продолжить.

### 37.14. Tone of voice в интерфейсе

Копирайтинг на польском:

- короткий;
- взрослый;
- дружелюбный;
- без инфантилизации;
- без чрезмерных восклицательных знаков;
- без guilt и искусственной срочности.

Примеры:

- `Dziś przeczytasz pierwsze słowo cyrylicą.`
- `Rozumiem Cię. Spróbujmy jeszcze jednego fragmentu.`
- `Możesz wrócić, kiedy masz ochotę.`
- `Potrzebujesz podpowiedzi?`

Не использовать:

- `Źle!`;
- `Straciłaś serię!`;
- `Musisz dziś ćwiczyć`;
- `Tylko 2 błędy do porażki`;
- чрезмерно детские обращения и praise.

### 37.15. Responsive behavior

Каждый основной экран MUST иметь спецификацию для:

- компактного iPhone;
- стандартного iPhone;
- большого iPhone;
- portrait и поддерживаемого landscape, если landscape включён;
- standard и accessibility Dynamic Type;
- light и dark theme, если dark theme включена.

На iPad приложение MAY работать в centered single-column layout в MVP. Максимальная ширина учебной колонки SHOULD быть 680 pt.

### 37.16. Visual accessibility acceptance criteria

- WCAG AA contrast для обязательного текста и controls;
- touch targets минимум 44×44 pt, основные учебные действия SHOULD быть ≥ 52 pt;
- ни один ответ не различается только цветом;
- raster texture не снижает контраст текста;
- текст не встроен в illustration asset;
- при Bold Text layout сохраняет функции;
- при Increase Contrast границы и secondary text усиливаются;
- при Differentiate Without Color появляются дополнительные формы/подписи;
- screen reader не озвучивает декоративные звёзды;
- порядок VoiceOver соответствует визуальному порядку задачи.

### 37.17. Design QA и visual harness

Snapshot suite MUST покрывать:

- `Dzisiaj` в новом, активном и возвращающемся состоянии;
- первую кириллическую карточку;
- ложного друга `Р/P`;
- экран повторения до и после показа подсказки;
- правильный, неправильный и uncertain feedback;
- голосовой экран во всех состояниях;
- игровой экран;
- пустое, offline и error состояния;
- польские длинные строки;
- кириллицу с ударением;
- компактный экран и accessibility text size;
- Reduce Motion variants, если визуальное состояние отличается;
- grayscale screenshot audit для ключевых flows.

Для каждого snapshot fixture фиксируются theme, locale, viewport, content size, contrast setting, seed и content pack version. Несанкционированное изменение golden snapshot блокирует PR.

### 37.18. Asset pipeline

```text
Illustration source
  → human review
  → crop-safe master
  → monochrome/halftone processing
  → 1x/2x/3x or vector export
  → contrast and moiré check
  → asset manifest
  → snapshot verification
```

Каждый asset имеет:

- стабильный ID;
- тип и тему;
- light/dark compatibility;
- accessibility description или `decorative=true`;
- автора/лицензию/provenance;
- checksum;
- допустимый crop mode;
- content sensitivity tags при необходимости.

### 37.19. Запрещённые визуальные паттерны

- копирование композиции или персонажей референсного приложения один в один;
- детские 3D-маскоты и чрезмерно яркая candy-палитра;
- confetti после каждого ответа;
- красные полноэкранные состояния ошибки;
- пять и более конкурирующих метрик на главном экране;
- мелкий обязательный текст;
- skeuomorphic microphone meter;
- иллюстрации с встроенным учебным словом;
- blur за обязательным текстом;
- neumorphism с недостаточным контрастом;
- случайные decorative symbols без семантики.

### 37.20. Definition of Done для дизайна экрана

Экран считается готовым, если:

1. использует только семантические design tokens;
2. имеет light layout и заявленные responsive variants;
3. проверен с польским и русским контентом;
4. поддерживает Dynamic Type и VoiceOver;
5. имеет loading, empty, offline, error и success states, если применимо;
6. имеет snapshot fixtures;
7. прошёл contrast и touch-target audit;
8. не использует референсные изображения без прав;
9. копирайтинг прошёл польскую редактуру;
10. визуальные эффекты имеют Reduce Motion fallback.

---

## 38. План реализации

### Этап 0. Foundation, 1–2 недели

- repository и modular structure;
- design tokens;
- domain models;
- fixture loader;
- clock/random/storage abstractions;
- CI и requirement traceability skeleton.

### Этап 1. Кириллица vertical slice, 2–3 недели

- onboarding;
- первая сессия;
- MeaningChoice, TileBuilder, MixedScriptDetector;
- audio playback;
- progress/mastery;
- полностью рабочий test scenario `first_session_success`.

### Этап 2. Учебный цикл, 3–4 недели

- planner и spaced repetition;
- 5 тем;
- offline packs;
- home/review screens;
- analytics;
- snapshot/accessibility matrix.

### Этап 3. Речь и игры, 3–4 недели

- speech adapter;
- ReadAloud;
- dialogue game;
- technical uncertainty behavior;
- golden evaluation dataset;
- privacy review.

### Этап 4. Content complete beta, 3–4 недели

- 10 тем;
- комната и rewards;
- sync/backend;
- performance;
- TestFlight beta;
- qualitative user tests.

---

## 39. Definition of Done для feature

Feature считается готовой, если:

1. требования и non-goals зафиксированы;
2. domain logic покрыта unit tests;
3. happy path и ключевой recovery path имеют integration/UI test;
4. accessibility проверена;
5. analytics events задокументированы и протестированы;
6. strings локализованы;
7. offline behavior определён;
8. privacy impact рассмотрен;
9. контент проходит lint;
10. requirement/test traceability обновлена;
11. нет известных blocker/critical defects;
12. сценарий воспроизводится в harness по fixture и seed.

---

## 40. Критерии успеха закрытой беты

На 20–50 польскоязычных пользователях, не знающих кириллицу:

- ≥ 80% завершают onboarding;
- ≥ 75% читают минимум два слова в первой сессии;
- ≥ 50% добровольно пробуют голосовое задание в первую неделю;
- ≥ 70% из попробовавших не называют feedback осуждающим;
- ≥ 35% возвращаются на D7;
- медианная сессия 4–9 минут;
- ASR technical failure не выше 10% в нормальной тихой среде;
- минимум 80% утверждают, что понимают, что делать на главном экране без объяснения.

---

## 41. Решения, которые нужно принять до production

1. полностью on-device или серверный ASR;
2. SwiftData или SQLite/GRDB-подобный слой;
3. необходимость аккаунта в MVP;
4. собственная студийная озвучка или лицензированный TTS;
5. backend stack и регион хранения;
6. business model после проверки retention;
7. окончательное название и визуальная идентичность;
8. минимальная поддерживаемая версия iOS на момент релиза.

Эти решения не блокируют vertical slice при использовании протоколов и test adapters.

---

## 42. Первые implementation tickets

### TICKET-001. Bootstrap

Создать Swift workspace/modules, composition root, test targets и CI build.

### TICKET-002. Content schema

Реализовать Codable models, JSON Schema, validator CLI и fixture pack.

### TICKET-003. Deterministic harness

Реализовать FixedClock, SeededRandom, in-memory repositories, launch configuration и scenario loader.

### TICKET-004. First session planner

На основании `alphabetLevel=none` сформировать детерминированную сессию с буквами А/М/О/Т и двумя читаемыми словами.

### TICKET-005. Exercise shell

Общий lifecycle упражнения, hint model, attempt recording, feedback и accessibility contract.

### TICKET-006. Three exercise types

MeaningChoice, TileBuilder, MixedScriptDetector с unit, snapshot и UI tests.

### TICKET-007. Progress engine

Mastery, confidence, review schedule, idempotent operations и property tests.

### TICKET-008. Audio

Audio asset registry, player adapter, preload, speed и failure fallback.

### TICKET-009. First-session UI test

Полный onboarding-to-success сценарий с fixture, seed и analytics assertions.

### TICKET-010. Traceability gate

Parser `requirements.yaml`, проверяющий существование тестов и fixtures для MUST requirements.

---

## 43. Принцип реализации AI-функций

AI не должен управлять учебным планом без ограничений. Детерминированный learning engine выбирает цель, навык, допустимый словарь и форму задания. Модель MAY:

- переформулировать короткую поддерживающую подсказку;
- выбрать один feedback template по структурированному evaluation;
- создать вариацию диалога из allowlisted vocabulary;
- предложить объяснение, которое проходит content/safety validation.

Модель MUST NOT:

- самостоятельно менять mastery;
- добавлять непроверенные слова в production curriculum;
- оценивать личность или интеллект пользователя;
- делать выводы о здоровье по речи;
- хранить или повторно использовать личные голосовые данные;
- возвращать пользователю внутренние confidence scores.

Для MVP предпочтительны заранее отредактированные templates и deterministic dialogue graphs. AI подключается за feature flag после прохождения golden evaluations.

---

## 44. Итоговый acceptance сценарий MVP

Новый пользователь устанавливает приложение, выбирает цель общения с близкими и сообщает, что не знает кириллицу и предпочитает сначала слушать. Без регистрации он проходит короткую сессию, знакомится с А, М, О и Т, слышит и читает `МАМА`, затем распознаёт `КОТ`, собирает простую фразу и получает предложение произнести её. Если он отказывается от микрофона, завершает задание плитками. Приложение отмечает конкретное достижение, выдаёт предмет для комнаты и предлагает вернуться без streak-давления. Через день пользователь получает повторение. При отсутствии сети загруженная сессия работает, а прогресс синхронизируется позднее без дублей. Весь сценарий воспроизводится в CI одним fixture ID и random seed.

