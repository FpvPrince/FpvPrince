<p align="center"><img src="assets/cases.svg" width="100%" alt="AXIOM RITE / Engineering"></p>

[← ISHARADJA · AXIOM RITE](https://github.com/FpvPrince) &nbsp; / &nbsp; [English](#en)

# Инженерные решения

[Data Diver](#diver) · [Pocket](#pocket) · [GameDev Nexus](#nexus) · [Flipper Apps](#flipper) · [MOONFALLEN](#moonfallen) · [FPV Game](#fpv)

<a id="diver"></a>

## Data Diver · Как показать заказчику ход аудита

**Задача.** Владельцу небольшого офиса нужно понимать, что проверяют в его сети и какие проблемы требуют внимания в первую очередь.

**Решение.** В Data Diver я связал согласованный объём работ, экран проверки и итоговый отчёт. До начала работ заказчик задаёт границы проверки. Во время аудита он видит устройства и находки на экране. По завершении получает оценку от A до E, три главных приоритета и план исправлений.

**Что можно проверить.** [Интерфейс и примеры отчёта](https://github.com/FpvPrince/datadiver) показаны на вымышленных данных. Код и материалы заказчиков закрыты.

<a id="pocket"></a>

## Pocket · Один бюджет на двух телефонах

**Задача.** Понять, сколько можно потратить сегодня, если до зарплаты ещё десять дней и часть денег потребуется на счета.

**Решение.** Приложение резервирует обязательные платежи и делит остаток на число дней. Все суммы хранит в целых копейках. PWA принимает записи без подключения, а после восстановления связи объединяет их с записями партнёра. Облачная часть использует Cloudflare Workers и D1. Telegram служит вторым способом ввода расходов.

**Прозрачность расчёта.** В окне «Как посчитано?» можно проверить дневной лимит по шагам. Пейзаж меняется в течение суток, а блики на карточках следуют за солнцем и луной. [Интерфейс и пример расчёта](https://datadiver-ru.github.io/pocket.html).

**Пример расчёта.** Из 18 000 ₽ вычитаем 6 000 ₽ на счета. На десять дней остаётся 12 000 ₽, то есть **1 200 ₽ в день на двоих**. [Посмотреть план, календарь и дневной лимит](https://github.com/FpvPrince/pocket-showcase#screens).

<a id="nexus"></a>

## GameDev Nexus · Поиск инструментов без подключения к сети

**Задача.** Перед установкой плагина важно выяснить, для какой версии он предназначен, что разрешает лицензия и проверялась ли совместимость.

**Решение.** Я собрал эти сведения в локальном каталоге. Поиск работает в браузере и через Python. Установщик позволяет сначала посмотреть план установки и проверить выбранные компоненты отдельно.

**Проверяемый результат.** В версии 1.1 собрано 257 ресурсов. Из них 65 относятся к Godot, 73 к Blender, 70 к навыкам агентов и 49 к другим инструментам. [Каталог](https://github.com/FpvPrince/gamedev-nexus) · [Отчёт о проверках](https://github.com/FpvPrince/gamedev-nexus/blob/main/HEALTH.md).

<a id="flipper"></a>

## Flipper Apps · Три приложения на одном устройстве

**Задача.** Показать, как одно устройство может использовать данные с собственных меток для игры, объяснять содержимое карты и предупреждать о радиопомехах.

**Решение.** Три приложения на C разделяют эти сценарии. Rune Keeper превращает чтение метки в игровое действие. Card Insight показывает сведения о карте. Jam Watch отслеживает помехи в диапазоне Sub-GHz. Приложения работают в режиме чтения и приёма.

[Открыть исходный код приложений и примеры экранов](https://github.com/FpvPrince/flipper-apps).

<a id="moonfallen"></a>

## MOONFALLEN · Sovereigns · От города до боя на палубе

**Задача.** За минуту показать связь между жизнью города, командованием войсками и боем от лица героя.

**Моя роль.** Я задал тему трейлера, оценил первый монтаж и попросил изменить характер ударов. Для витрины я выбрал кадр с мушкетёрами у реки, где одновременно видны строй, переправа и противник.

**Проверка.** Сравните город в начале и после набега на 46-й секунде. С 33-й секунды общий план кораблей сменяется схваткой на сходнях. Музыка и дополнительные звуки ударов относятся к монтажу. Для веб-версии сохранены 1 722 кадра и звуковая дорожка, проверены запуск и перемотка.

[▶ Смотреть трейлер · 57 с](https://fpvprince.github.io/FpvPrince/) · [Галерея игры](https://github.com/FpvPrince/moonfallen-sovereigns-showcase).

<a id="fpv"></a>

## FPV Game · Одна долина с трёх точек обзора

**Задача.** Передать скорость полёта и сохранить ориентиры при смене камеры.

**Решение.** Внешняя камера показывает взаимное положение самолётов. Из кабины горизонт и приборы помогают оценить направление полёта. На земле масштаб виден по дороге, домам и технике. Река связывает эти ракурсы.

[Сравнить виды из кабины, с воздуха и с земли](https://github.com/FpvPrince/fpv-game-showcase).

---

<a id="en"></a>

## Engineering notes

| Project | Design decision and evidence |
| --- | --- |
| [Data Diver](https://github.com/FpvPrince/datadiver) | I linked the agreed assessment scope to a live customer view and a report with three priorities. Public examples use fictional data. |
| [Pocket](https://github.com/FpvPrince/pocket-showcase) | The app shows how upcoming bills affect the daily limit step by step. [Explore the interface](https://datadiver-ru.github.io/en/pocket.html). It stores whole kopecks and syncs offline entries from two phones. |
| [GameDev Nexus](https://github.com/FpvPrince/gamedev-nexus) | I organized 257 resources in an offline catalog with filters for license, version and test status. Users can preview installation plans. |
| [Flipper Apps](https://github.com/FpvPrince/flipper-apps) | Three separate C applications cover gameplay, card information and radio interference monitoring. Source and screenshots are public. |
| [MOONFALLEN](https://fpvprince.github.io/FpvPrince/) | I directed the trailer brief and reviewed the combat audio. Compare the town before and after the raid. Music and some impacts were added in postproduction. |
| [FPV Game](https://github.com/FpvPrince/fpv-game-showcase) | The river anchors the scene across formation, cockpit and ground views. |
