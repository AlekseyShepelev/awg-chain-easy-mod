'use strict';

(() => {
  const ru = {
    'Import': 'Импорт',
    'Reset all': 'Сбросить всё', 'Reset statistics for client “{name}”? Traffic totals and the saved last handshake will be cleared for this client only. Keys, configuration and VPN connections are preserved. This cannot be undone in the panel. Continue?': 'Сбросить статистику клиента «{name}»? Только у этого клиента обнулятся трафик и сохранённое время последнего обмена ключами. Ключи, конфигурация и VPN-соединения сохранятся. Отменить сброс в панели нельзя. Продолжить?',
    'Reset traffic for upstream “{name}”? Only its accumulated traffic will be cleared. Configuration, connections and handshake times are preserved. This cannot be undone in the panel. Continue?': 'Сбросить трафик туннеля «{name}»? Обнулится только его накопленный трафик. Конфигурация, соединения и время обмена ключами сохранятся. Отменить сброс в панели нельзя. Продолжить?',
    'Automatic failover checks upstream availability and switches the default route to another eligible tunnel when the current one fails. Enable it to edit the check parameters; disabling preserves their saved values.': 'Автоматическое резервирование проверяет доступность выходных туннелей и при отказе текущего переключает маршрут по умолчанию на другой подходящий туннель. Включите резервирование, чтобы изменить параметры проверок. При выключении сохранённые значения не теряются.',

    'Export': 'Экспорт', 'Export: {name}': 'Экспорт: {name}',
    "Edit tunnel": "Изменить туннель",
    "Edit mode": "Что изменить",
    "Connection address": "Адрес подключения",
    "Replace configuration": "Заменить конфигурацию",
    "Remote address and UDP port": "Удалённый адрес и UDP-порт",
    "Configuration file": "Файл конфигурации",
    "Configuration text": "Текст конфигурации",
    "The file can change the protocol and local port. Existing routing assignments and failover priority are kept.": "Файл может изменить протокол и локальный порт. Привязки маршрутов и приоритет резервирования сохраняются.",
    "Saving restarts this tunnel if enabled. Check for a fresh handshake afterwards.": "При сохранении включённый туннель перезапустится. Затем проверьте, появился ли свежий обмен ключами.",
    "Unable to apply upstream configuration; previous configuration restored": "Не удалось применить конфигурацию. Предыдущая конфигурация восстановлена.",
    "Configuration file is too large": "Файл конфигурации слишком большой",
    "Upstream tunnels and failover": "Выходные туннели и резервирование",
    "Loading tunnels\u2026": "Загрузка туннелей…",
    "Server": "Сервер",
    "Availability": "Доступность",
    "Current": "Текущий",
    "Preferred": "Предпочтительный",
    "Backup": "Резервный",
    "Details": "Подробности",
    "Current route: {name}": "Текущий маршрут: {name}",
    "No route selected": "Маршрут не выбран",
    "Route blocked": "Маршрут заблокирован",
    "Failover enabled": "Резервирование включено",
    "Failover disabled": "Резервирование выключено",
    "Backup route in use": "Используется резервный маршрут",
    "Checks disabled": "Проверка выключена",
    "Excluded from failover": "Исключён из резервирования",
    "Availability checks Internet access through the tunnel. Connection indicates handshake status.": "Доступность — результат проверки выхода в интернет через туннель. Подключение — состояние обмена ключами.",
    'Primary route': 'Основной', 'Check': 'Проверка', 'Successful': 'Успешная',
    'Add': 'Добавить', 'Local UDP port': 'Локальный UDP-порт', 'Choose file': 'Выбрать файл',
    'Add tunnel': 'Добавить туннель', 'Tunnel name': 'Имя туннеля', 'Name in client profiles': 'Имя в профилях клиентов', 'Name in panel': 'Имя в панели', 'Invalid panel name': 'Имя в панели должно содержать не более 64 символов без управляющих знаков',
    'Direct via eth0 ({name})': 'Напрямую через eth0 ({name})', 'Replace configuration (.conf)': 'Заменить конфигурацию (.conf)',
    'Failover:': 'Резервирование:', 'enabled': 'включено', 'disabled': 'выключено',
    'Include in failover': 'Добавить в резервирование', 'Lower numbers are preferred.': 'Чем меньше число, тем выше приоритет.',
    'This tunnel participates in failover (priority {priority}). Deleting it removes it from automatic switching.': 'Туннель сейчас участвует в резервировании (приоритет {priority}). После удаления он больше не будет использоваться для автоматического переключения.',
    'Reassign the clients pinned to this tunnel before deleting it.': 'Перед удалением выберите другой маршрут для клиентов, закреплённых за этим туннелем.',
    'Choose another default route before deleting this tunnel.': 'Перед удалением выберите другое направление в блоке «Маршрут по умолчанию».',
    'Change the routing rules that use this tunnel before deleting it.': 'Перед удалением измените направление в правилах маршрутизации, использующих этот туннель.',
    'Delete tunnel “{name}”?': 'Удалить туннель «{name}»?',
    'Its imported private configuration will be deleted.': 'Его импортированная приватная конфигурация будет удалена.',
    "Fixed route": "Фиксированный маршрут",
    "Automatic failover": "Автоматическое резервирование",
    "Route mode": "Режим маршрута",
    "For automatic clients when no routing rule matches.": "Для клиентов в автоматическом режиме, если ни одно правило маршрутизации не подошло.",
    "Chooses an available tunnel with the lowest priority number.": "Выбирается доступный туннель с наименьшим числом приоритета.",
    "Changes are not applied.": "Изменения не применены.",
    "Preferred: {name}": "Предпочтительный: {name}",
    "Currently used: {name}": "Сейчас используется: {name}",
    "Saved route: {name}": "Сохранённый маршрут: {name}",
    "Automatic return: on": "Автовозврат: включён",
    "Automatic return: off": "Автовозврат: выключен",
    "Priorities are not used in fixed mode.": "Приоритеты не используются в режиме фиксированного маршрута.",
    "Traffic exits directly through Server A.": "Трафик выходит через сервер A, минуя выходные туннели.",
    "Unmatched traffic is blocked.": "Трафик, не соответствующий правилам, блокируется.",
    "Traffic uses only {name}. If unavailable, traffic is blocked.": "Трафик идёт только через {name}. При недоступности туннеля трафик блокируется.",
    "Enable at least two tunnels with priorities": "Включите хотя бы два туннеля с заданным приоритетом",
    "Failover priorities must be unique": "Приоритеты резервирования должны быть уникальны",
    "Fewer than two eligible tunnels will remain. The route will become fixed on the remaining tunnel, or blocked if none remains.": "Останется меньше двух подходящих туннелей. Маршрут закрепится за оставшимся туннелем, а если его нет — будет заблокирован.",
    'Priority is already used by {0}': 'Этот приоритет уже используется туннелем {0}',
    'Some tunnels have the same saved priority. Assign different priorities to remove the tie.': 'У нескольких туннелей одинаковый сохранённый приоритет. Назначьте разные значения.',
    'Automatic return: {name}': 'Автовозврат: {name}',
    'Uses the selected direction for automatic clients when no routing rule matches. It does not switch tunnels.': 'Если ни одно правило не подошло, клиенты в автоматическом режиме используют выбранное направление. Туннели автоматически не переключаются.',
    'For automatic clients outside routing rules, switches to an available tunnel based on priority.': 'Если ни одно правило не подошло, для клиентов в автоматическом режиме система выбирает доступный туннель по приоритету.',
    'Operating mode': 'Режим работы',
    'Default': 'По умолчанию',
    'Change operating mode': 'Изменить режим работы', 'Change mode': 'Переключить',
    'Switch to the saved fixed route? Automatic failover will stop. Active connections may need to reconnect.': 'Перейти на сохранённый фиксированный маршрут? Автоматическое резервирование отключится. Активным соединениям может понадобиться переподключение.',
    'Enable automatic failover? The default route will be selected by tunnel priority and availability. Active connections may need to reconnect.': 'Включить автоматическое резервирование? Маршрут будет выбран по приоритету и доступности туннелей. Активным соединениям может понадобиться переподключение.',
    "Determines where traffic from clients in Automatic mode goes when no routing rule matches.": "Определяет, куда направляется трафик клиентов у которых установлен режим «Автоматически», если ни одно правило маршрутизации не подошло.",
    "Traffic uses only the selected direction. If the selected tunnel is unavailable, traffic is blocked.": "трафик идёт только по выбранному направлению. Если выбранный туннель недоступен, трафик просто блокируется.",
    "If the preferred tunnel fails its checks, the system switches to the next available tunnel by priority. If none are available, traffic is blocked.": "если предпочтительный туннель перестаёт проходить проверки, система переключается на следующий доступный туннель согласно приоритета. Если доступные туннели закончились, трафик блокируется.",
    "Preferred tunnel unavailable": "недоступен",
    "In use: {name}": "Используется: {name}",
    "Auto-return enabled": "Включён",
    "Auto-return disabled": "Выключен",
    'Read-only address prefix': 'Неизменяемая часть адреса', 'Last address octet': 'Последний октет адреса',
    'Client address octet must be between 2 and 254': 'Введите число от 2 до 254',
    'Client address is already in use': 'Этот адрес уже используется',
    'After changing the address, update the address in the client profile or import a fresh export.': 'После смены адреса обновите его в профиле на устройстве или импортируйте профиль заново.',
    "Check for update": "Проверить обновление",
    "Checking for updates\u2026": "Проверяем обновления…",
    "AmneziaWG is up to date.": "Установлена актуальная версия.",
    "Update available: {version}": "Доступна версия {version}",
    "Unable to check AmneziaWG updates": "Не удалось проверить обновление AmneziaWG.",
    "A unified routing mode, priority-based failover and editable upstream tunnels.": "Единый выбор режима маршрутизации, резервирование по приоритетам и редактирование выходных туннелей.",
    "Sortable management tables, editable client addresses and sign-in sessions that survive container restarts.": "Сортировка таблиц, изменение адресов клиентов и сохранение входа после перезапуска контейнера.",
    "Ordered health checks that use fallback URLs only when needed.": "Последовательные проверки доступности с обращением к запасным URL только при необходимости.",
    'About': 'О программе', 'Fork version': 'Версия форка', 'Base commit': 'Базовый коммит', 'Build commit': 'Коммит сборки', 'QR code': 'QR-код', 'Fork repository': 'Репозиторий форка', 'Original project': 'Исходный проект', 'AmneziaWG runtime': 'Версия AmneziaWG', 'Repository': 'Репозиторий', 'Project author': 'Автор проекта',
    "AWG Chain Easy is a web panel for managing a VPN gateway built on AmneziaWG 3, AmneziaWG 2 and WireGuard. It manages client profiles and routes traffic directly or through upstream tunnels using domain and IP rules and automatic failover.": "AWG Chain Easy — веб-панель для управления VPN-шлюзом на базе AmneziaWG 3, AmneziaWG 2 и WireGuard. В ней можно управлять клиентскими профилями и направлять трафик напрямую или через выходные туннели по правилам для доменов и IP, с автоматическим резервированием.",
    "AWG Chain Easy Mod adds:": "AWG Chain Easy Mod добавляет:",
    "Per-client routing: automatic, direct or through a specific upstream tunnel.": "Режим маршрутизации для каждого клиента: автоматический, прямой или через выбранный выходной туннель.",
    "One export window for configurations, vpn:// keys and QR codes, including the Amnezia format.": "Единое окно экспорта конфигураций, ключей vpn:// и QR-кодов, включая формат Amnezia.",
    "Persistent client and tunnel traffic statistics and saved client handshake times.": "Сохранение статистики трафика клиентов и туннелей, а также времени последнего обмена ключами у клиентов.",
    "A Russian and English interface with controls for DNS proxy, failover and export preferences.": "Интерфейс на русском и английском с настройками DNS-прокси, резервирования и формата экспорта.",
    'Enable routing policies before changing a rule': 'Для изменения правил сначала включите правила маршрутизации',

    'Backup DNS servers are used by the proxy on Server A. Clients pinned to B/C currently use only the first DNS server through their selected tunnel. Test DNS measures response times from Server A without changing the settings.': 'Резервные DNS работают в прокси A. Закреплённые за B/C клиенты пока используют первый DNS списка через свой туннель. Кнопка «Проверить DNS» измеряет время ответа с сервера A и не меняет настройки.',
    'Choose the format opened by the client QR button. Configuration QR (.conf) contains the native profile. Amnezia QR (vpn://) includes the server name and may cycle through several frames; scan all frames in Amnezia VPN.': 'Выберите формат, который открывается кнопкой QR у клиента. QR конфигурации (.conf) содержит обычный профиль. QR Amnezia (vpn://) передаёт также имя сервера и может состоять из сменяющихся кадров — в Amnezia VPN нужно отсканировать их все.',
    'Enter a valid IPv4 address (four numbers from 0 to 255).': 'Введите корректный IPv4-адрес: четыре числа от 0 до 255 через точку.', 'DNS addresses must be unique.': 'Адреса DNS не должны повторяться.', 'Testing…': 'Проверяется…', 'No response': 'Нет ответа', '{ms} ms': '{ms} мс',

    'Reset upstream traffic': 'Сбросить трафик туннелей', 'Reset traffic totals for ALL upstream tunnels? This clears accumulated traffic in the panel and cannot be undone here. Tunnel configurations, connections and handshake times are preserved. Active tunnels immediately start accumulating new traffic. Continue?': 'Сбросить накопленный трафик ВСЕХ выходных туннелей? Показания трафика в панели будут обнулены; отменить сброс в панели нельзя. Конфигурации, соединения и время обмена ключами сохранятся. Активные туннели сразу начнут накапливать новый трафик. Продолжить?', 'Traffic reset confirmation is required': 'Требуется подтверждение сброса трафика', 'Upstream statistics storage is unavailable': 'Хранилище статистики туннелей недоступно',
    'Settings': 'Настройки', 'Server name': 'Имя сервера', 'Save': 'Сохранить', 'Settings saved.': 'Настройки сохранены.',
    'Used in exported configurations, vpn:// keys and QR codes.': 'Используется при формировании конфигураций, ключей vpn:// и QR-кодов.',
    'DNS proxy': 'DNS-прокси', 'IPv4 address': 'IPv4-адрес', 'Add DNS server': 'Добавить DNS-сервер', 'Test DNS': 'Проверить DNS', 'Move up': 'Выше', 'Move down': 'Ниже', 'Remove': 'Убрать',
    'DNS servers are queried in order. A timeout or error tries the next server. A domain-not-found response does not trigger a retry.': 'DNS-серверы опрашиваются по порядку. При таймауте или ошибке используется следующий. Ответ «домен не существует» не вызывает переключение.',
    'Primary': 'Основной', 'Backup': 'Резервный', 'Testing DNS…': 'Проверка DNS…', '{address}: responds in {ms} ms': '{address}: ответ за {ms} мс', '{address}: no successful response': '{address}: успешный ответ не получен',
    'Failover parameters': 'Параметры резервирования', 'QR code format': 'Формат QR-кода',
    'Invalid settings': 'Некорректные настройки', 'Server name must contain 1-64 characters without control characters': 'Имя сервера должно содержать 1–64 символа без управляющих символов',
    'Specify 1-8 unique IPv4 DNS servers': 'Укажите от 1 до 8 уникальных IPv4-адресов DNS-серверов', 'Invalid QR format': 'Некорректный формат QR', 'DNS server cannot point to this VPN DNS proxy': 'Нельзя указать собственный адрес VPN DNS-прокси',

    'Automatic': 'Автоматически', 'Routing mode': 'Режим маршрутизации', 'Edit client': 'Изменить клиента', 'Save changes': 'Сохранить изменения',
    'Routing rules and B/C failover apply. DNS goes directly via Server A.': 'Применяются правила маршрутизации и резервирование B/C. DNS через A.',
    'All traffic and DNS go directly via Server A. Destination routing rules are ignored.': 'Весь трафик и DNS через A. Правила маршрутизации игнорируются.',
    'All traffic and DNS use only {name}. Destination rules and failover are ignored; access is blocked if this tunnel fails.': 'Весь трафик и DNS только через {name}. Правила маршрутизации не применяются. Автоматическое переключение на другие серверы отключено. При отказе этого туннеля доступ блокируется.',
    'Changing the routing mode may interrupt active connections. No profile reimport is needed.': 'Смена режима может прервать активные соединения. Повторный импорт профиля не требуется.',
    'Selected client upstream does not exist': 'Выбранный туннель клиента не существует', 'Client protocol cannot be changed': 'Протокол существующего клиента изменить нельзя',
    'Upstream is assigned to a client': 'Туннель назначен клиенту; сначала измените его режим',
    'Unable to apply failover routing; another check will retry.': 'Не удалось применить резервный маршрут; следующая проверка повторит попытку.', 'Online': 'Онлайн', 'Delete upstream': 'Удалить туннель', 'Delete routing policy': 'Удалить правило', 'Enable routing policies': 'Включить правила', 'Disable routing policies': 'Выключить правила', 'Routing policies are enabled': 'Правила маршрутизации включены', 'Routing policies are disabled': 'Правила маршрутизации выключены', 'Switching policies may interrupt automatic-mode client connections. Individual rule settings are preserved.': 'Переключение может прервать соединения клиентов в автоматическом режиме. Индивидуальные настройки правил сохраняются.', 'Clients': 'Клиенты', 'Routing': 'Маршрутизация', 'Sign out': 'Выйти',
    'Expand': 'Развернуть', 'Restore size': 'Свернуть',
    'Export to file': 'Выгрузить в файл', 'Pause display': 'Пауза', 'Resume display': 'Продолжить',
    'Only with a domain': 'Только с доменом', 'All exits': 'Все направления',
    'Diagnostics': 'Диагностика', 'Clear diagnostics': 'Очистить', 'Actual exit': 'Фактический выход', 'Reason': 'Причина',
    'Reason not recorded': 'Причина не зафиксирована', 'Client blocked': 'Трафик клиента заблокирован',
    'Pinned tunnel': 'Закреплённый туннель', 'Direct client mode': 'Прямой режим клиента',
    'System direct route': 'Системный прямой маршрут', 'Rule: {name}': 'Правило «{name}»',
    'New IPv4 connections for the selected client. DNS names are inferred when available.': 'Новые IPv4-соединения выбранного клиента. Домен показывается, если его удалось сопоставить с DNS.',
    'Open AdGuard Home ↗': 'Открыть AdGuard Home ↗',
    'IP:port': 'IP:порт',
    'Domain': 'Домен',
    'Loaded {total} · with domain {named} · without domain {unnamed}': 'Загружено {total} · с доменом {named} · без домена {unnamed}',
    ' · Matches {matches}': ' · По фильтру {matches}',
    'Web panel port': 'Порт веб-панели',
    'Panel port': 'Порт панели',
    'Saving records the desired port. Update the server Compose configuration before applying it.': 'Сохраняется выбранный порт. Для применения нужно обновить конфигурацию Compose на сервере.',
    "Use for clients by default": "\u0418\u0441\u043f\u043e\u043b\u044c\u0437\u043e\u0432\u0430\u0442\u044c \u0434\u043b\u044f \u043a\u043b\u0438\u0435\u043d\u0442\u043e\u0432 \u043f\u043e \u0443\u043c\u043e\u043b\u0447\u0430\u043d\u0438\u044e",
    "Change DNS filtering": "\u0418\u0437\u043c\u0435\u043d\u0438\u0442\u044c DNS-\u0444\u0438\u043b\u044c\u0442\u0440\u0430\u0446\u0438\u044e",
    "The change affects {count} VPN profiles.": "\u0418\u0437\u043c\u0435\u043d\u0435\u043d\u0438\u0435 \u0437\u0430\u0442\u0440\u043e\u043d\u0435\u0442 \u043f\u0440\u043e\u0444\u0438\u043b\u0435\u0439 VPN: {count}.",
    "AdGuard DNS socket is available": "DNS-\u0441\u043e\u043a\u0435\u0442 AdGuard \u0434\u043e\u0441\u0442\u0443\u043f\u0435\u043d",
    "AdGuard DNS socket is unavailable": "DNS-\u0441\u043e\u043a\u0435\u0442 AdGuard \u043d\u0435\u0434\u043e\u0441\u0442\u0443\u043f\u0435\u043d",
    "External address opens the web interface. VPN DNS filtering requires local AdGuard Home.": "\u0412\u043d\u0435\u0448\u043d\u0438\u0439 \u0430\u0434\u0440\u0435\u0441 \u043e\u0442\u043a\u0440\u044b\u0432\u0430\u0435\u0442 \u0432\u0435\u0431-\u0438\u043d\u0442\u0435\u0440\u0444\u0435\u0439\u0441. \u0414\u043b\u044f DNS-\u0444\u0438\u043b\u044c\u0442\u0440\u0430\u0446\u0438\u0438 VPN \u0442\u0440\u0435\u0431\u0443\u0435\u0442\u0441\u044f \u043b\u043e\u043a\u0430\u043b\u044c\u043d\u044b\u0439 AdGuard Home.",
    "Default (AdGuard Home)": "\u041f\u043e \u0443\u043c\u043e\u043b\u0447\u0430\u043d\u0438\u044e (AdGuard Home)",
    "Default (standard DNS)": "\u041f\u043e \u0443\u043c\u043e\u043b\u0447\u0430\u043d\u0438\u044e (\u043e\u0431\u044b\u0447\u043d\u044b\u0439 DNS)",
    "DNS for clients": "DNS \u0434\u043b\u044f \u043a\u043b\u0438\u0435\u043d\u0442\u043e\u0432",
    "Default DNS mode": "DNS \u043f\u043e \u0443\u043c\u043e\u043b\u0447\u0430\u043d\u0438\u044e",
    "Standard DNS": "\u041e\u0431\u044b\u0447\u043d\u044b\u0439 DNS",
    "Standard DNS servers": "\u041e\u0431\u044b\u0447\u043d\u044b\u0435 DNS-\u0441\u0435\u0440\u0432\u0435\u0440\u044b",
    "Save DNS mode": "\u0421\u043e\u0445\u0440\u0430\u043d\u0438\u0442\u044c \u043d\u0430\u0441\u0442\u0440\u043e\u0439\u043a\u0438 AdGuard",
    "Connection settings": "\u041f\u0430\u0440\u0430\u043c\u0435\u0442\u0440\u044b \u043f\u043e\u0434\u043a\u043b\u044e\u0447\u0435\u043d\u0438\u044f",
    "How these servers are used": "\u041a\u0430\u043a \u0438\u0441\u043f\u043e\u043b\u044c\u0437\u0443\u044e\u0442\u0441\u044f \u044d\u0442\u0438 \u0441\u0435\u0440\u0432\u0435\u0440\u044b",
    "Add DNS": "\u0414\u043e\u0431\u0430\u0432\u0438\u0442\u044c DNS",
    "Test all": "\u041f\u0440\u043e\u0432\u0435\u0440\u0438\u0442\u044c \u0432\u0441\u0435",
    "Check": "\u041f\u0440\u043e\u0432\u0435\u0440\u043a\u0430",
    "AdGuard Home by profile: {names}.": "AdGuard Home \u043f\u043e \u043d\u0430\u0441\u0442\u0440\u043e\u0439\u043a\u0435 \u043f\u0440\u043e\u0444\u0438\u043b\u044f \u2014 {names}.",
    "Standard DNS by profile: {names}.": "\u041e\u0431\u044b\u0447\u043d\u044b\u0439 DNS \u043f\u043e \u043d\u0430\u0441\u0442\u0440\u043e\u0439\u043a\u0435 \u043f\u0440\u043e\u0444\u0438\u043b\u044f \u2014 {names}.",
    "Choose DNS for profiles using the default mode. Individual profile settings take precedence.": "\u0412\u044b\u0431\u0435\u0440\u0438\u0442\u0435 DNS \u0434\u043b\u044f \u043f\u0440\u043e\u0444\u0438\u043b\u0435\u0439 \u0441 \u0440\u0435\u0436\u0438\u043c\u043e\u043c \u00ab\u041f\u043e \u0443\u043c\u043e\u043b\u0447\u0430\u043d\u0438\u044e\u00bb. \u0418\u043d\u0434\u0438\u0432\u0438\u0434\u0443\u0430\u043b\u044c\u043d\u044b\u0435 \u043d\u0430\u0441\u0442\u0440\u043e\u0439\u043a\u0438 \u043f\u0440\u043e\u0444\u0438\u043b\u044f \u0438\u043c\u0435\u044e\u0442 \u043f\u0440\u0438\u043e\u0440\u0438\u0442\u0435\u0442.",
    "Apply connection settings": "\u041f\u0440\u0438\u043c\u0435\u043d\u0438\u0442\u044c \u043f\u0430\u0440\u0430\u043c\u0435\u0442\u0440\u044b \u043f\u043e\u0434\u043a\u043b\u044e\u0447\u0435\u043d\u0438\u044f",
    "Web panel": "\u0412\u0435\u0431-\u043f\u0430\u043d\u0435\u043b\u044c",
    "Set the port used to open the management panel. After applying a change, open the panel at the new port.": "\u0417\u0430\u0434\u0430\u0439\u0442\u0435 \u043f\u043e\u0440\u0442 \u0434\u043b\u044f \u0432\u0445\u043e\u0434\u0430 \u0432 \u043f\u0430\u043d\u0435\u043b\u044c \u0443\u043f\u0440\u0430\u0432\u043b\u0435\u043d\u0438\u044f. \u041f\u043e\u0441\u043b\u0435 \u043f\u0440\u0438\u043c\u0435\u043d\u0435\u043d\u0438\u044f \u043e\u0442\u043a\u0440\u043e\u0439\u0442\u0435 \u043f\u0430\u043d\u0435\u043b\u044c \u043f\u043e \u043d\u043e\u0432\u043e\u043c\u0443 \u043f\u043e\u0440\u0442\u0443.",
    "The new port applies to the AdGuard Home link over VPN.": "\u041d\u043e\u0432\u044b\u0439 \u043f\u043e\u0440\u0442 \u0438\u0441\u043f\u043e\u043b\u044c\u0437\u0443\u0435\u0442\u0441\u044f \u0434\u043b\u044f \u0434\u043e\u0441\u0442\u0443\u043f\u0430 \u043a AdGuard Home \u0447\u0435\u0440\u0435\u0437 VPN.",
    "Change AdGuard Home web port": "\u0418\u0437\u043c\u0435\u043d\u0438\u0442\u044c \u043f\u043e\u0440\u0442 AdGuard Home",
    "The AdGuard Home link over VPN will use port {port}.": "\u0414\u043b\u044f \u0434\u043e\u0441\u0442\u0443\u043f\u0430 \u043a AdGuard Home \u0447\u0435\u0440\u0435\u0437 VPN \u0431\u0443\u0434\u0435\u0442 \u0438\u0441\u043f\u043e\u043b\u044c\u0437\u043e\u0432\u0430\u0442\u044c\u0441\u044f \u043f\u043e\u0440\u0442 {port}.",
    "Unable to open the AdGuard Home web port": "\u041d\u0435 \u0443\u0434\u0430\u043b\u043e\u0441\u044c \u043e\u0442\u043a\u0440\u044b\u0442\u044c \u043f\u043e\u0440\u0442 \u0432\u0435\u0431-\u0438\u043d\u0442\u0435\u0440\u0444\u0435\u0439\u0441\u0430 AdGuard Home",
    "DNS for clients without a custom DNS choice": "DNS \u0434\u043b\u044f \u043a\u043b\u0438\u0435\u043d\u0442\u043e\u0432 \u0431\u0435\u0437 \u0438\u043d\u0434\u0438\u0432\u0438\u0434\u0443\u0430\u043b\u044c\u043d\u043e\u0433\u043e \u0432\u044b\u0431\u043e\u0440\u0430",
    "The change affects {count} VPN profiles: {names}.": "\u0418\u0437\u043c\u0435\u043d\u0435\u043d\u0438\u0435 \u0437\u0430\u0442\u0440\u043e\u043d\u0435\u0442 \u0441\u043b\u0435\u0434\u0443\u044e\u0449\u0438\u0435 {count} \u043f\u0440\u043e\u0444\u0438\u043b\u044f: {names}.",
    "VPN profiles affected ({count}): {names}.": "\u0418\u0437\u043c\u0435\u043d\u0435\u043d\u0438\u0435 \u0437\u0430\u0442\u0440\u043e\u043d\u0435\u0442 \u0441\u043b\u0435\u0434\u0443\u044e\u0449\u0438\u0435 {count} \u043f\u0440\u043e\u0444\u0438\u043b\u0435\u0439: {names}.",
    "The change affects one VPN profile: {names}.": "\u0418\u0437\u043c\u0435\u043d\u0435\u043d\u0438\u0435 \u0437\u0430\u0442\u0440\u043e\u043d\u0435\u0442 \u0441\u043b\u0435\u0434\u0443\u044e\u0449\u0438\u0439 \u043f\u0440\u043e\u0444\u0438\u043b\u044c: {names}.",
    "No VPN profiles will change DNS mode.": "\u0420\u0435\u0436\u0438\u043c DNS \u0443 \u043f\u0440\u043e\u0444\u0438\u043b\u0435\u0439 \u043d\u0435 \u0438\u0437\u043c\u0435\u043d\u0438\u0442\u0441\u044f.",
    "AdGuard DNS is available": "DNS AdGuard \u0434\u043e\u0441\u0442\u0443\u043f\u0435\u043d",
    "AdGuard DNS is unavailable": "DNS AdGuard \u043d\u0435\u0434\u043e\u0441\u0442\u0443\u043f\u0435\u043d",
    "Enable AdGuard Home?": "\u0412\u043a\u043b\u044e\u0447\u0438\u0442\u044c AdGuard Home?",
    "Disable AdGuard Home?": "\u0412\u044b\u043a\u043b\u044e\u0447\u0438\u0442\u044c AdGuard Home?",
    "Configure standard DNS servers and AdGuard Home filtering. The default applies to clients without individual DNS settings.": "\u0417\u0434\u0435\u0441\u044c \u0437\u0430\u0434\u0430\u044e\u0442\u0441\u044f \u043e\u0431\u044b\u0447\u043d\u044b\u0435 DNS-\u0441\u0435\u0440\u0432\u0435\u0440\u044b \u0438 \u0444\u0438\u043b\u044c\u0442\u0440\u0430\u0446\u0438\u044f \u0447\u0435\u0440\u0435\u0437 AdGuard Home. \u041e\u0431\u0449\u0438\u0439 \u0432\u044b\u0431\u043e\u0440 \u043f\u0440\u0438\u043c\u0435\u043d\u044f\u0435\u0442\u0441\u044f \u043a \u043f\u0440\u043e\u0444\u0438\u043b\u044f\u043c, \u0443 \u043a\u043e\u0442\u043e\u0440\u044b\u0445 DNS \u043d\u0435 \u0437\u0430\u0434\u0430\u043d \u043e\u0442\u0434\u0435\u043b\u044c\u043d\u043e.",
    "Default DNS filtering": "DNS-\u0444\u0438\u043b\u044c\u0442\u0440\u0430\u0446\u0438\u044f \u043f\u043e \u0443\u043c\u043e\u043b\u0447\u0430\u043d\u0438\u044e",
    "Available": "\u0414\u043e\u0441\u0442\u0443\u043f\u0435\u043d",
    "Unavailable": "\u041d\u0435\u0434\u043e\u0441\u0442\u0443\u043f\u0435\u043d",
    "AdGuard (A)": "AdGuard (\u0410)",
    "AdGuard enabled in this profile": "AdGuard \u0432\u043a\u043b\u044e\u0447\u0451\u043d \u0432 \u043d\u0430\u0441\u0442\u0440\u043e\u0439\u043a\u0430\u0445 \u043f\u0440\u043e\u0444\u0438\u043b\u044f",
    "AdGuard enabled by default": "AdGuard \u0432\u043a\u043b\u044e\u0447\u0451\u043d \u043f\u043e \u0443\u043c\u043e\u043b\u0447\u0430\u043d\u0438\u044e",
    "Panel": "\u041f\u0430\u043d\u0435\u043b\u044c",
    "Check again": "\u041f\u0440\u043e\u0432\u0435\u0440\u0438\u0442\u044c \u0441\u043d\u043e\u0432\u0430",
    "Checking AdGuard Home\u2026": "\u041f\u0440\u043e\u0432\u0435\u0440\u044f\u0435\u043c AdGuard Home\u2026",
    "Default \u2014 {mode}": "\u041f\u043e \u0443\u043c\u043e\u043b\u0447\u0430\u043d\u0438\u044e \u2014 {mode}",
    "By profile settings \u2014 {count}": "\u041f\u043e \u043d\u0430\u0441\u0442\u0440\u043e\u0439\u043a\u0435 \u043f\u0440\u043e\u0444\u0438\u043b\u044f \u2014 {count}",
    "Standard DNS by profile settings \u2014 {count}": "\u041e\u0431\u044b\u0447\u043d\u044b\u0439 DNS \u043f\u043e \u043d\u0430\u0441\u0442\u0440\u043e\u0439\u043a\u0435 \u043f\u0440\u043e\u0444\u0438\u043b\u044f \u2014 {count}",
    "DNS requests through AdGuard are currently failing.": "DNS-\u0437\u0430\u043f\u0440\u043e\u0441\u044b \u0447\u0435\u0440\u0435\u0437 AdGuard \u0441\u0435\u0439\u0447\u0430\u0441 \u043d\u0435 \u043f\u0440\u043e\u0445\u043e\u0434\u044f\u0442.",
    "DNS proxy unavailable": "DNS-\u043f\u0440\u043e\u043a\u0441\u0438 \u043d\u0435\u0434\u043e\u0441\u0442\u0443\u043f\u0435\u043d",
    "Optional AdGuard Home filtering with per-profile overrides, DNS status and private per-client query accounting.": "Фильтрация через AdGuard Home с исключениями для отдельных профилей, статусом DNS и раздельным учётом запросов через закрытый канал.",
    'DNS filtering': 'DNS-фильтрация',
    'Default DNS': 'По умолчанию',
    'Disable AdGuard Home': 'Выключить AdGuard Home',
    'Use AdGuard Home': 'Использовать AdGuard Home',
    'AdGuard Home location': 'Расположение AdGuard Home',
    'On this server': 'На этом сервере',
    'External server': 'Внешний сервер',
    'AdGuard Home web port': 'Порт веб-интерфейса AdGuard Home',
    'The local web port changes after the VPN container is recreated.': 'Локальный веб-порт применяется после пересоздания VPN-контейнера.',
    'External IP or hostname': 'Внешний IP или имя хоста',
    'External web port (optional)': 'Внешний веб-порт (необязательно)',
    'These settings configure the web interface. Client DNS is configured separately.': 'Эти настройки относятся к веб-интерфейсу. DNS клиентов настраивается отдельно.',
    'Web port must be between 1024 and 65535': 'Веб-порт должен быть в диапазоне от 1024 до 65535',
    'Panel and AdGuard Home ports must be different': 'Порты панели и AdGuard Home должны отличаться',
    'Invalid external AdGuard Home address': 'Проверьте внешний адрес AdGuard Home',
    'Invalid external AdGuard Home port': 'Проверьте внешний порт AdGuard Home',
    'Directions': 'Направления', 'Online / Total': 'Онлайн / Всего',
    'Apply new port': 'Применить новый порт',
    'Change web panel port': 'Сменить порт веб-панели',
    'Applying the new port recreates the VPN container and briefly interrupts VPN connections. Then open the panel at {url}. If using an SSH tunnel, update its port forwarding.': 'При смене порта VPN-контейнер будет пересоздан, и VPN-подключения кратко прервутся. Затем откройте панель по адресу {url}. Если используете SSH-туннель, обновите проброс порта.',
    'Port change queued. Open {url} after the VPN reconnects.': 'Смена порта запущена. После переподключения VPN откройте {url}.',
    'Automatic port changes are unavailable': 'Автоматическая смена порта недоступна на этом сервере',
    'A panel port change is already pending': 'Смена порта уже выполняется',
    'The port change failed. The previous port was restored.': 'Сменить порт не удалось. Прежний порт восстановлен.',
    'Search diagnostics': 'Поиск по таблице', 'No matching connections': 'Совпадений нет',
    'Route diagnostics': 'Диагностика маршрута',
    'New IPv4 connections for Keenetic. DNS names are inferred when available.': 'Новые IPv4-соединения Keenetic. Домены сопоставляются с DNS-запросами, когда это возможно.',
    'Start for 15 minutes': 'Начать на 15 минут', 'Stop': 'Остановить', 'Time': 'Время',
    'Recording until {time}': 'Запись до {time}', 'Results available until {time}': 'Результаты доступны до {time}',
    'Could not read connection data.': 'Не удалось прочитать данные соединений.',
    'Menu': 'Меню', 'Connection endpoints': 'Адреса подключения', 'Failover order': 'Порядок резервирования', 'Incoming VPN': 'Входящий VPN', 'Total profiles': 'Всего', 'Primary navigation': 'Основная навигация', 'Interface language': 'Язык интерфейса',
    'Administrator sign in': 'Вход администратора', 'Use the password configured for this server.': 'Введите пароль, настроенный для этого сервера.',
    'Password': 'Пароль', 'Sign in': 'Войти', 'New client': 'Новый клиент',
    'Manage AWG3, legacy AWG2, and native WireGuard access profiles and connection state.': 'Управление профилями AWG3, AWG2 и WireGuard, подключениями и передачей данных.',
    'Server status': 'Состояние сервера', 'Tunnel': 'Туннель', 'Running': 'Работает', 'AmneziaWG server': 'Сервер AmneziaWG',
    'Endpoint': 'Адрес подключения', 'Connected': 'Подключено', 'Name': 'Имя', 'Protocol': 'Протокол', 'Address': 'Адрес',
    'Status': 'Состояние', 'Latest handshake': 'Последний обмен ключами', 'Transfer': 'Трафик', 'Actions': 'Действия',
    'The next free address is assigned automatically.': 'Следующий свободный адрес назначается автоматически.',
    'Cancel': 'Отмена', 'AWG2 (legacy/mobile)': 'AWG2 (для мобильных устройств)', 'WireGuard (native)': 'WireGuard (обычный)',
    'Create client': 'Создать клиента', 'Access profiles': 'Профили доступа', 'Waiting for server data.': 'Ожидание данных сервера.',
    'Delete client': 'Удалить клиента', 'Reset statistics': 'Сбросить статистику', 'Reset': 'Сброс', 'Reset traffic totals and last handshake for ALL clients? This clears the displayed statistics; undo is not available in the panel. Keys, profiles and VPN connections will remain unchanged. Active clients will immediately start accumulating new statistics. Continue?': 'Сбросить трафик и время последнего обмена ключами у ВСЕХ клиентов? Отображаемая статистика будет очищена; отменить сброс в панели нельзя. Ключи, профили и VPN-соединения сохранятся. Активные клиенты сразу начнут накапливать новую статистику. Продолжить?', 'Statistics reset confirmation is required': 'Необходимо подтвердить сброс статистики', 'Client statistics storage is unavailable': 'Хранилище статистики клиентов недоступно', 'Refresh': 'Обновить', 'No clients configured.': 'Клиенты ещё не созданы.', 'Create first client': 'Создать первого клиента',
    'Destination routing': 'Маршрутизация трафика', 'Route domains and IPv4 networks directly, through an upstream AWG tunnel, or block them.': 'Направляйте домены и IPv4-сети напрямую, через выходной AWG-туннель или блокируйте их.',
    'Import upstream': 'Импорт туннеля', 'New policy': 'Новое правило', 'Routing status': 'Состояние маршрутизации',
    'DNS policy': 'DNS-прокси', 'Resolver': 'DNS-сервер', 'Upstreams': 'Выходные туннели', 'Policies': 'Правила',
    'Default route': 'Маршрут по умолчанию', 'Used when no enabled destination policy matches. With failover enabled, the selected failover upstream handles this traffic.': 'Используется, если ни одно включённое правило не подошло. При резервировании трафик идёт через выбранный резервный туннель.',
    'Destination': 'Направление', 'Save default': 'Сохранить маршрут', 'Default-route failover': 'Резервирование основного маршрута',
    'Disabled': 'Выключено', 'Enabled': 'Включено', 'Use higher priority': 'Выбрать более высокий приоритет',
    'Failover health checks': 'Проверки резервных туннелей', 'Upstream': 'Выходной туннель', 'Failover priority': 'Приоритет резервирования',
    'Health': 'Доступность', 'Last checked': 'Последняя проверка', 'Last successful check': 'Последняя успешная проверка',
    'Configure failover': 'Настроить резервирование', 'Enable automatic failover': 'Включить автоматическое переключение',
    'Lower numbers are preferred. Equal-priority upstreams are interchangeable; the current choice stays selected while it works. Destination policies keep their selected routes.': 'Меньшее число означает более высокий приоритет. Туннели с одинаковым приоритетом взаимозаменяемы; рабочий туннель сохраняется. Маршруты отдельных правил не меняются.',
    'Set priorities in the': 'Задайте приоритеты в', 'Upstreams list': 'списке выходных туннелей',
    '. Include at least two upstreams, including the saved default, and enable their tunnels. A blank priority excludes an upstream from failover.': '. Добавьте хотя бы два туннеля, включая основной, и включите их. Пустой приоритет исключает туннель из резервирования.',
    'Check interval (seconds)': 'Интервал проверки (сек.)', 'Probe timeout (seconds)': 'Таймаут проверки (сек.)',
    'Failures before switching': 'Ошибок до переключения', 'Successes before recovery': 'Успехов до восстановления',
    'HTTPS health-check URLs (one per line)': 'HTTPS-адреса проверки (по одному в строке)',
    'One to three URLs. Any successful 2xx response passes the check; redirects do not. All included upstreams are checked.': 'От одного до трёх адресов. Любой ответ 2xx считается успешным; перенаправления — нет. Проверяются все участвующие туннели.',
    'Automatically return to a higher priority after recovery': 'Возвращаться к более высокому приоритету после восстановления',
    'If no candidate is usable, new default-route traffic is blocked. With automatic return off, a working upstream stays selected until it fails or you choose “Use higher priority”. Existing connections may need to reconnect after a switch.': 'Если доступных туннелей нет, новые соединения основного маршрута блокируются. Без автоматического возврата рабочий туннель сохраняется до сбоя или ручного выбора. После переключения может потребоваться переподключение.',
    'Save failover': 'Сохранить резервирование', 'Import upstream AWG config': 'Импорт выходного AWG-туннеля',
    'AWG3 and legacy AWG profiles are supported; executable directives are rejected.': 'Поддерживаются AWG3 и прежние версии AWG; исполняемые команды в конфигурации запрещены.',
    'Config file': 'Файл конфигурации', 'Configuration': 'Конфигурация', 'An optional': 'Необязательный комментарий',
    "comment sets this upstream's failover priority. You can also set it after import.": 'задаёт приоритет резервирования. Его можно изменить и после импорта.',
    'Fixed local UDP port (optional)': 'Фиксированный локальный UDP-порт (необязательно)', 'Keep imported port': 'Сохранить порт из файла',
    'Use a published port when the upstream initiates connections.': 'Для входящих подключений от удалённого сервера используйте опубликованный порт.',
    'Import and start': 'Импортировать и запустить', 'Upstream tunnels': 'Выходные туннели',
    'Each upstream has an isolated network namespace, so configs can share tunnel addresses.': 'Каждый туннель изолирован в своём сетевом пространстве, поэтому адреса туннелей могут совпадать.',
    'Interface': 'Интерфейс', 'Connection': 'Подключение', 'Handshake': 'Обмен ключами', 'No upstream tunnels configured.': 'Выходные туннели ещё не настроены.',
    'New destination policy': 'Новое правило маршрутизации', 'Lower priority numbers are evaluated first.': 'Правила с меньшим числом приоритета проверяются первыми.',
    'Specify at least one domain, IPv4 network, or GeoIP country': 'Укажите хотя бы один домен, IPv4-сеть или страну GeoIP',
    'Invalid GeoIP country': 'Неверная страна GeoIP',
    'IPv4 GeoIP rules, route preview, and database updates without a VPN restart.': 'Правила GeoIP для IPv4, проверка маршрута и обновление базы без перезапуска VPN.',
    'Priority': 'Приоритет', 'Domains': 'Домены', 'IPv4 networks': 'IPv4-сети', 'Create policy': 'Создать правило',
    'Website rules apply on a new DNS lookup. If a site still uses its old route after a rule change, reconnect the VPN on your device.': 'Правила для сайтов применяются при новом DNS-запросе. Если после изменения правила сайт всё ещё открывается по старому маршруту, переподключите VPN на устройстве.',
    'Active: {active} of {total}': 'Активно {active} из {total}', 'Routing policies': 'Правила маршрутизации', 'Domain results are added with DNS TTL-based expiration.': 'Полученные IP-адреса доменов действуют в течение DNS TTL.',
    'Matches': 'Условия', 'No destination policies configured.': 'Правила маршрутизации ещё не настроены.',
    'Peer connection': 'Подключение к клиенту', 'Close': 'Закрыть',
    'Initiate the tunnel from this server when the remote peer cannot reach it directly.': 'Инициируйте туннель с этого сервера, если удалённая сторона не может подключиться напрямую.',
    'Initiate connections to this peer': 'Инициировать подключения к этому клиенту', 'Remote endpoint': 'Удалённый адрес подключения',
    "Use the remote peer's published UDP port.": 'Укажите опубликованный UDP-порт удалённой стороны.',
    'Keepalive (seconds)': 'Keepalive (сек.)', 'Save connection': 'Сохранить подключение',
    'Upstream failover priority': 'Приоритет выходного туннеля', 'Excluded': 'Исключён',
    'Lower numbers are preferred. Equal numbers share a priority group. Leave blank to exclude this upstream.': 'Меньшее число означает более высокий приоритет. Одинаковые числа образуют одну группу. Пустое поле исключает туннель из резервирования.',
    'Changing priority keeps the tunnel running. Downloaded configs include the current priority as a comment.': 'Изменение приоритета не перезапускает туннель. При скачивании приоритет добавляется в конфигурацию как комментарий.',
    'Save priority': 'Сохранить приоритет', 'Upstream listen port': 'Порт выходного туннеля', 'Fixed local UDP port': 'Фиксированный локальный UDP-порт',
    'Automatic': 'Автоматически', "Changing this port briefly restarts this upstream. Update the remote peer's endpoint to match. Leave blank for automatic allocation.": 'Изменение порта кратковременно перезапускает этот туннель. Обновите адрес на удалённой стороне. Оставьте поле пустым для автоматического выбора.',
    'Save port': 'Сохранить порт', 'Client config': 'Конфигурация клиента', 'Loading configuration…': 'Загрузка конфигурации…',
    'Client configuration': 'Конфигурация клиента', 'Client QR code': 'QR-код клиента',
    'Scan with a client compatible with the selected protocol.': 'Сканируйте приложением, поддерживающим выбранный протокол.',
    'Client configuration QR code': 'QR-код конфигурации клиента',
    'Configuration QR (.conf)': 'QR конфигурации (.conf)', 'Amnezia QR (vpn://)': 'QR Amnezia (vpn://)', 'Scan all changing QR codes to import the connection.': 'Для импорта подключения отсканируйте все сменяющиеся QR-коды.', 'QR {current} of {total}': 'QR {current} из {total}', 'Loading QR codes…': 'Загрузка QR-кодов…', 'Includes the server name for Amnezia import.': 'Содержит имя сервера для импорта в Amnezia.', 'Amnezia connection QR code': 'QR-код подключения Amnezia',
    'Never': 'Никогда', '{n}s ago': '{n} сек. назад', '{n}m ago': '{n} мин. назад', '{n}h ago': '{n} ч. назад', '{n}d ago': '{n} дн. назад',
    'B': 'Б', 'KiB': 'КиБ', 'MiB': 'МиБ', 'GiB': 'ГиБ', 'Port': 'Порт', 'Download': 'Скачать', 'Download .vpn': 'Скачать .vpn',
    'Config (.conf)': 'Конфиг (.conf)', 'Key (vpn://)': 'Ключ (vpn://)', 'Copy': 'Скопировать', 'Copied': 'Скопировано', 'Could not copy. Select and copy the text manually.': 'Не удалось скопировать. Выделите и скопируйте текст вручную.', 'View .cfg': 'Просмотр .cfg', 'View vpn://': 'Просмотр vpn://', 'Rename': 'Переименовать', 'Rename client': 'Переименовать клиента', 'Save name': 'Сохранить имя', 'Client renamed.': 'Клиент переименован.', 'View': 'Просмотр', 'Disable': 'Выключить', 'Enable': 'Включить', 'Delete': 'Удалить', 'Edit': 'Изменить',
    'Direct': 'Напрямую', 'Blocked': 'Заблокировано', 'Missing upstream': 'Туннель не найден', 'Direct via eth0 (Server A)': 'Напрямую через eth0 (Server A)',
    'Upstream: {name}{status}': 'Туннель: {name}{status}', 'up': 'работает', 'down': 'остановлен', 'disabled': 'выключен', 'error': 'ошибка',
    'Awaiting': 'Ожидание', 'Idle': 'Нет активности', 'Stale': 'Нет свежего handshake', 'Unknown': 'Неизвестно', 'Unavailable': 'Недоступен',
    'A recent authenticated handshake succeeded. Traffic forwarding is not actively probed.': 'Недавний handshake успешен. Передача трафика отдельно не проверяется.',
    'No handshake yet. An idle tunnel may wait for traffic.': 'Handshake ещё не было. Туннель может ожидать трафик.',
    'The previous handshake is old; keepalive is off, so inactivity does not establish a failure.': 'Последний handshake был давно; keepalive выключен, поэтому отсутствие активности не означает сбой.',
    'No recent handshake despite enabled keepalives. Check reachability and the peer configuration.': 'Нет свежего handshake при включённом keepalive. Проверьте доступность и настройки удалённой стороны.',
    'The running interface did not provide readable peer status.': 'Не удалось прочитать состояние удалённой стороны у работающего интерфейса.',
    'This upstream is disabled.': 'Выходной туннель выключен.', 'The upstream interface is not running.': 'Интерфейс выходного туннеля не работает.',
    'Configured published UDP ports: {ports}. Apply Compose changes before using a new range.': 'Настроенные опубликованные UDP-порты: {ports}. Перед использованием нового диапазона примените изменения Compose.',
    'Published port range is unavailable.': 'Нет данных о диапазоне опубликованных портов.',
    '{hint} Leave blank to preserve the imported setting.': '{hint} Оставьте поле пустым, чтобы сохранить значение из файла.',
    'Listen port: {name}': 'Порт: {name}', 'Failover priority: {name}': 'Приоритет резервирования: {name}',
    'Delete upstream “{name}”? Its imported private config will be removed.': 'Удалить туннель «{name}»? Его импортированная приватная конфигурация будет удалена.',
    '{protocol} · {interface} / table {table}': '{protocol} · {interface} / таблица {table}',
    'Local UDP {port}{mode}': 'Локальный UDP {port}{mode}', ' · fixed': ' · фиксированный', ' · automatic': ' · автоматический',
    ' · outside published range': ' · вне опубликованного диапазона', 'Edit failover priority for {name}': 'Изменить приоритет резервирования: {name}',
    'Domains: {domains}, networks: {networks}': 'Доменов: {domains}, сетей: {networks}',
    'Delete routing policy “{name}”?': 'Удалить правило «{name}»?', 'Not selected': 'Не выбран',
    'Traffic blocked — no usable selected upstream': 'Трафик заблокирован — выбранный туннель недоступен',
    'Using {name} · priority {priority}': 'Используется {name} · приоритет {priority}', 'Not yet checked': 'Ещё не проверялся',
    'Retrying ({n}/{total})': 'Повторная проверка ({n}/{total})', 'Checking ({n}/{total})': 'Проверка ({n}/{total})',
    'Healthy': 'Доступен', 'Unhealthy': 'Недоступен', 'Checking': 'Проверяется', ' (selected)': ' (выбран)', 'Never succeeded': 'Успешных проверок не было',
    'Connection: {name}': 'Подключение: {name}', 'Config: {name}': 'Конфигурация: {name}', 'QR code: {name}': 'QR-код: {name}',
    'Initiates to {endpoint}; keepalive {seconds}s': 'Подключается к {endpoint}; keepalive {seconds} сек.',
    'Delete client “{name}”? This permanently removes its private key.': 'Удалить клиента «{name}»? Его приватный ключ будет безвозвратно удалён.',
    'Updated {time}': 'Обновлено в {time}', 'Edit destination policy': 'Изменение правила маршрутизации', 'Save policy': 'Сохранить правило',
    'Request failed ({status})': 'Ошибка запроса ({status})', 'Not authenticated': 'Требуется вход', 'Invalid password': 'Неверный пароль',
    'Invalid credentials': 'Неверный пароль', 'Too many login attempts': 'Слишком много попыток входа',
    'Incorrect password': 'Неверный пароль', 'Too many login attempts; try again later': 'Слишком много попыток входа; повторите позже',
    'Client name already exists': 'Клиент с таким именем уже существует',
    'Name must contain 1-64 characters': 'Имя должно содержать от 1 до 64 символов',
    'Client not found': 'Клиент не найден', 'Internal server error': 'Внутренняя ошибка сервера',
    'Direct via server A': 'Напрямую через сервер A',
    'Failed to fetch': 'Не удалось связаться с сервером', 'Invalid request origin': 'Недопустимый источник запроса',
  };
  Object.assign(ru, {
    'amneziawg-go version': 'Версия amneziawg-go',
    'Edit tunnel names, addresses, ports, priorities and configurations in the panel.': 'Редактирование имён, адресов, портов, приоритетов и конфигураций туннелей из панели.',
    'Sortable tables, editable client IP addresses and sign-in sessions that survive container restarts.': 'Сортировка таблиц, изменение IP-адресов клиентов и сохранение входа после перезапуска контейнера.',
    'Rules apply first. Other traffic follows the panel route, with failover if enabled. DNS uses the proxy on {server}.': 'Сначала применяются правила. Остальной трафик идёт по общему маршруту панели. Если включено резервирование, панель может выбрать другой туннель. DNS через прокси {server}.',
    'All traffic and DNS go directly through eth0 on {server}. Routing rules and failover are off for this client.': 'Весь трафик и DNS идут напрямую через eth0 {server}. Правила и резервирование для этого клиента отключены.',
    'Matching traffic follows the rules. Other traffic uses the tunnel {tunnel}. DNS uses the proxy on {server}. If the tunnel fails, its traffic is blocked. Direct rules keep working.': 'Совпавший трафик идёт по правилам, остальной — через туннель {tunnel}. DNS через прокси {server}. При отказе туннеля трафик через него блокируется. Прямые правила продолжают работать.',
    'All traffic and DNS use the tunnel {tunnel}. Routing rules and failover are off. If the tunnel fails, access is blocked.': 'Весь трафик и DNS идут через туннель {tunnel}. Правила и резервирование отключены. При отказе туннеля доступ блокируется.',
    'Online since': 'Онлайн с',
    'Routing rules updated': 'Правила маршрутизации обновлены',
    'Reconnect affected VPN clients to apply the changes.': 'Чтобы изменения вступили в силу, переподключите затронутых VPN-клиентов.',
    'After saving, reconnect the VPN on the client device to apply the changes.': 'После сохранения переподключите VPN на устройстве клиента, чтобы изменения вступили в силу.',
    'Overview': 'Статус',
    'Client settings': 'Настройки клиента',
    'Allow panel access over VPN': 'Разрешить доступ к панели через VPN',
    'This profile can open the panel over VPN. The panel password is required.': 'Через этот профиль можно открыть панель по VPN. Для входа нужен пароль.',
    'Panel access': 'Доступ к панели',
    'Revoke panel access': 'Отозвать доступ к панели',
    'This VPN profile is used to open the panel. Saving will close access through this profile. Use the SSH tunnel to sign in again.': 'Панель открыта через этот VPN-профиль. После сохранения доступ через него закроется. Для повторного входа используй SSH-туннель.',
    'Panel access revoked. Sign in through the SSH tunnel.': 'Доступ через этот VPN-профиль закрыт. Войди через SSH-туннель.',
    'Panel access must be a boolean': 'Доступ к панели должен быть включён или выключен.',
    'Current route': 'Текущий маршрут',
    'Default route for clients in Automatic mode when no rule matches.': 'Маршрут для клиентов в режиме «Автоматически», если ни одно правило не подошло.',
    'On failure, the panel selects an available tunnel by priority. Traffic is blocked if none is available.': 'При сбое панель выбирает доступный туннель по приоритету. Если доступных туннелей нет, трафик блокируется.',
    'Effective route': 'Сейчас используется',
    'Rules and DNS': 'Правила и DNS',
    'Rules': 'Правила',
    'Active': 'Активные',
    'Last route switch': 'Последнее переключение',
    'Using a backup tunnel': 'Используется резерв',
    'Status data is stale. Showing the last successful update.': 'Данные устарели. Показано последнее успешное обновление.',
    'Waiting for status data.': 'Ожидание данных о состоянии.',
    'Changelog': 'История изменений', 'Build date': 'Дата сборки', 'Commit date': 'Дата коммита',
    'Changelog unavailable': 'История изменений недоступна',
    'Status dashboard with incoming VPN, failover order, client totals by protocol, routing rules and DNS proxy.': 'Панель «Статус» с входящим VPN, очередностью резервирования, числом клиентов по протоколам, правилами и DNS-прокси.',
    'Panel access over the VPN can be enabled per client profile.': 'Доступ к панели из VPN настраивается для каждого профиля.',
    'Per-client routing with optional destination rules for pinned tunnels.': 'Индивидуальная маршрутизация клиентов с возможностью учитывать правила для закреплённых туннелей.',
    'IPv6 upstream endpoints, priority-based failover and tunnel diagnostics.': 'Выходные туннели с IPv6-адресами, резервирование по приоритетам и диагностика туннелей.',
    'Unified export of .conf, vpn:// and QR codes, including the Amnezia format.': 'Единый экспорт .conf, vpn:// и QR-кодов, включая формат Amnezia.',
    'Persistent traffic statistics, last handshake history and time since reset.': 'Сохранение статистики трафика и последнего обмена ключами, время с момента сброса.',
    'Russian and English interface, DNS proxy settings and AmneziaWG update checks.': 'Русский и английский интерфейс, настройки DNS-прокси и проверка обновлений AmneziaWG.',
    'Rules:': 'Правила:',
    'Apply routing rules': 'Учитывать правила маршрутизации', 'Apply': 'Учитывать', 'Do not apply': 'Не учитывать',
    'Matching traffic follows routing rules. Other traffic uses {name}. DNS uses the proxy on Server A.': 'Совпавший трафик идёт по правилам, остальной — через {name}. DNS обрабатывает прокси на сервере A.',
    'Ping': 'Пинг', 'No reply': 'нет ответа', '{ms} ms': '{ms} мс', '{days} d {time}': '{days} дн. {time}',
    'Traffic last reset': 'Последний сброс трафика', 'Connected since': 'Начало подключения',
  });
  Object.assign(ru, {"A higher-priority upstream must pass fresh recovery checks before switching back": "Перед возвратом приоритетный туннель должен пройти новые проверки восстановления", "AWG 3 requires S1-S4 to be at least 12": "Для AWG3 значения S1–S4 должны быть не меньше 12", "AWG 3.1 toggles must be on or off": "Параметры AWG3.1 должны иметь значение on или off", "Cannot check reserved ports: repair or delete the unreadable upstream configuration first.": "Нельзя проверить занятые порты: исправьте или удалите нечитаемую конфигурацию туннеля", "Clear this upstream’s failover priority before deleting it": "Перед удалением уберите приоритет резервирования этого туннеля", "Client egress must be default, direct, or upstream": "Режим клиента должен быть default, direct или upstream", "Client traffic counter overflow": "Переполнение счётчика трафика клиента", "Configure one to three HTTPS probe URLs": "Укажите от одного до трёх HTTPS-адресов проверки", "Configure up to eight failover candidates": "Можно выбрать не более восьми резервных туннелей", "DNS client closed": "DNS-клиент закрыл соединение", "DNS proxy stopped": "DNS-прокси остановлен", "DNS request limit reached": "Достигнут лимит DNS-запросов", "DNS upstream closed": "DNS-сервер закрыл соединение", "DNS upstream must be IPv4": "DNS-сервер должен иметь IPv4-адрес", "DNS upstream response too large": "Слишком большой ответ DNS-сервера", "DNS upstream timeout": "Истекло время ожидания DNS-сервера", "DNS_TTL_MIN must not exceed DNS_TTL_MAX": "DNS_TTL_MIN не должен превышать DNS_TTL_MAX", "DNS_UPSTREAM must be an IPv4 address": "DNS_UPSTREAM должен содержать IPv4-адрес", "Disable failover before choosing Direct or Blocked as the default route": "Отключите резервирование, прежде чем выбирать «Напрямую» или «Заблокировано» в качестве основного маршрута", "Each candidate needs an upstreamId and priority": "Для каждого кандидата нужны идентификатор туннеля и приоритет", "Each upstream may appear only once in failover candidates": "Туннель нельзя добавлять в резервирование несколько раз", "Existing wg0.json is not an AWG 3 state file; migrate it manually or use an empty CONFIG_DIR": "Файл wg0.json не соответствует AWG3: выполните миграцию или используйте пустой CONFIG_DIR", "Failover priority must be an integer between 1 and 10000": "Приоритет резервирования должен быть целым числом от 1 до 10000", "Failover priority must be an integer between 1 and 10000, or null to exclude the upstream": "Укажите приоритет от 1 до 10000 либо null для исключения туннеля", "Failover settings must be an object": "Неверный формат настроек резервирования", "Fixed listen port must be in UPSTREAM_PORT_RANGE; update the Compose deployment to publish other ports": "Фиксированный порт должен входить в UPSTREAM_PORT_RANGE; для других портов измените публикацию в Compose", "IPv4 forwarding is disabled in new network namespaces; enable forwarding on the Docker host and recreate the container": "IPv4-пересылка отключена в новых сетевых пространствах: включите её на Docker-хосте и пересоздайте контейнер", "Include the saved default upstream in failover candidates": "Добавьте сохранённый основной туннель в список резервирования", "Incomplete peer status": "Неполная статистика соединения", "Incomplete profile": "Неполная конфигурация профиля", "Invalid DNS frame": "Некорректный DNS-фрейм", "Invalid DNS packet": "Некорректный DNS-пакет", "Invalid HTTPS probe URL": "Некорректный HTTPS-адрес проверки", "Invalid IPv4 transit exclusion": "Некорректное исключение транзитной IPv4-сети", "Invalid JSON": "Некорректный JSON", "Invalid client IPv4 address": "Некорректный IPv4-адрес клиента", "Invalid client statistics entry": "Некорректная запись статистики клиента", "Invalid client statistics file": "Некорректный файл статистики клиентов", "Invalid direct client IPv4 address": "Некорректный IPv4-адрес прямого клиента", "Invalid handshake history format": "Некорректный формат истории обмена ключами", "Invalid profile": "Некорректный профиль", "Invalid proxy address": "Некорректный адрес прокси", "Invalid proxy address chain": "Некорректная цепочка адресов прокси", "Invalid upstream configuration syntax": "Ошибка синтаксиса конфигурации туннеля", "Listen port must be an integer between 0 and 65535": "Порт должен быть целым числом от 0 до 65535", "Listen port must be between 0 and 65535": "Порт должен быть от 0 до 65535", "Login is busy; try again later": "Сервис входа занят; повторите позже", "Method not allowed": "Метод запроса не поддерживается", "Missing AWG3 header protection": "Отсутствует параметр защиты заголовка AWG3", "Native WireGuard server identity is missing": "Отсутствуют ключи сервера WireGuard", "No available IPv4 addresses remain in this client pool.": "В пуле клиентов не осталось свободных IPv4-адресов", "No non-overlapping private transit subnet is available for this upstream": "Не найдена свободная непересекающаяся транзитная подсеть", "Not found": "Не найдено", "PASSWORD_HASH must contain a bcrypt hash": "PASSWORD_HASH должен содержать bcrypt-хеш", "Password verification is unavailable": "Проверка пароля недоступна", "Password verification timed out": "Истекло время проверки пароля", "Peer endpoint must be an IP address or hostname with a valid UDP port": "Укажите IP-адрес или имя узла с допустимым UDP-портом", "Policy name must contain 1-64 characters": "Имя правила должно содержать от 1 до 64 символов", "Policy not found": "Правило не найдено", "Policy priority is already used": "Этот приоритет уже занят другим правилом", "Policy priority must be between 1 and 10000": "Приоритет правила должен быть от 1 до 10000", "Policy requires at least one domain or IPv4 network": "Добавьте хотя бы один домен или IPv4-сеть", "Probe URLs must use HTTPS with an IPv4 address or hostname, without credentials or fragments": "Адрес проверки должен быть HTTPS с IPv4 или именем узла, без данных входа и фрагмента", "Probe targets must be HTTPS URLs of at most 2048 characters": "Укажите HTTPS-адреса проверки длиной до 2048 символов", "Probe timeout must not exceed the check interval": "Тайм-аут проверки не должен превышать интервал", "Protocol must be AWG3, AWG2, or WG": "Выберите протокол AWG3, AWG2 или WG", "RandomTrailers requires equal S1-S4 in this deployment": "Для RandomTrailers в этой конфигурации требуются одинаковые S1–S4", "Request body is too large": "Слишком большой размер запроса", "Request body timed out": "Истекло время получения запроса", "Require AWG2_JMIN <= AWG2_JMAX < WG_MTU": "Необходимо AWG2_JMIN ≤ AWG2_JMAX < WG_MTU", "Require JMIN <= JMAX < WG_MTU": "Необходимо JMIN ≤ JMAX < WG_MTU", "Reverse initiation requires an endpoint and keepalive interval": "Для обратной инициации укажите адрес и интервал keepalive", "Reverse keepalive must be an integer between 1 and 65535 seconds": "Интервал keepalive должен быть целым числом от 1 до 65535 секунд", "Route type must be direct, blocked, or upstream": "Тип маршрута должен быть direct, blocked или upstream", "Routing shutdown could not complete; forwarding guards were retained": "Завершение маршрутизации не выполнено; защитные правила сохранены", "Select an existing backup upstream": "Выберите существующий резервный туннель", "Select an existing candidate upstream": "Выберите существующий туннель-кандидат", "Select an existing upstream as the default route before enabling failover": "Перед включением резервирования выберите туннель основным маршрутом", "Select at least two failover candidates": "Выберите не менее двух туннелей для резервирования", "Selected upstream does not exist": "Выбранный туннель не существует", "Too many active sessions": "Слишком много активных сессий", "UPSTREAM_PORT_RANGE must be a port or a consecutive range": "UPSTREAM_PORT_RANGE должен содержать порт или последовательный диапазон", "UPSTREAM_PORT_RANGE must contain 1-8 ports between 1 and 65535": "UPSTREAM_PORT_RANGE должен содержать 1–8 портов в пределах 1–65535", "UPSTREAM_PORT_RANGE must not overlap inbound UDP ports or DNS port 53": "Диапазон upstream-портов не должен пересекать входящие UDP-порты и DNS-порт 53", "Unable to apply direct client routing and pinned upstreams": "Не удалось применить индивидуальные маршруты клиентов", "Unable to apply upstream configuration; check its AWG parameters and listen port": "Не удалось применить конфигурацию туннеля: проверьте параметры AWG и порт", "Unable to clear previous client connections": "Не удалось очистить прежние соединения клиента", "Unable to create upstream namespace; verify SYS_ADMIN capability and namespace support": "Не удалось создать сетевое пространство туннеля: проверьте SYS_ADMIN и поддержку namespaces", "Unable to guard downstream forwarding during routing initialization or shutdown": "Не удалось защитить клиентскую пересылку при запуске или остановке", "Unable to stop owned upstream process": "Не удалось остановить процесс туннеля", "Unable to update the default route": "Не удалось обновить основной маршрут", "Unsupported export protocol": "Неподдерживаемый протокол экспорта", "Unsupported routing.json format": "Неподдерживаемый формат routing.json", "Upstream Endpoint must be an IPv4 address, bracketed IPv6 address, or hostname plus a valid port": "Укажите IPv4-адрес, IPv6-адрес в квадратных скобках или имя узла и допустимый UDP-порт", "Upstream MTU is invalid": "Некорректный MTU туннеля", "Upstream config Peer AllowedIPs must include 0.0.0.0/0": "AllowedIPs в Peer туннеля должен включать 0.0.0.0/0", "Upstream config must contain 80-131072 characters": "Конфигурация туннеля должна содержать 80–131072 символа", "Upstream config must contain exactly one [Peer] section": "Конфигурация туннеля должна содержать ровно одну секцию [Peer]", "Upstream config requires an IPv4 Interface Address": "Укажите IPv4-адрес в Interface Address туннеля", "Upstream configuration was rejected by awg-quick": "Конфигурация туннеля отклонена awg-quick", "Upstream is used by a routing policy": "Туннель используется правилом маршрутизации", "Upstream is used by the default route": "Туннель используется основным маршрутом", "Upstream listen port conflicts with an inbound UDP listener": "Порт туннеля совпадает с входящим UDP-портом", "Upstream listen port is already reserved by another upstream": "Порт уже занят другим туннелем", "Upstream name already exists": "Туннель с таким именем уже существует", "Upstream name must contain 1-64 characters": "Имя туннеля должно содержать от 1 до 64 символов", "Upstream namespace identity changed": "Сетевое пространство туннеля изменилось", "Upstream namespace is unavailable": "Сетевое пространство туннеля недоступно", "Upstream namespace was not isolated": "Сетевое пространство туннеля не изолировано", "Upstream not found": "Туннель не найден", "Upstream userspace daemon failed to start": "Не удалось запустить процесс туннеля", "Use # FailoverPriority = 20, or omit the comment to exclude the upstream": "Используйте # FailoverPriority = 20 или уберите комментарий для исключения туннеля", "Use candidates instead of backupUpstreamId": "Используйте candidates вместо backupUpstreamId", "Use only one FailoverPriority comment": "Допустим только один комментарий FailoverPriority", "VPN control socket is unavailable": "Управляющий сокет VPN недоступен", "WEBUI_HTTPS must be true or false": "WEBUI_HTTPS должен иметь значение true или false", "WG_DEFAULT_ADDRESS, AWG2_DEFAULT_ADDRESS, and NATIVE_WG_DEFAULT_ADDRESS must use different /24 networks": "WG_DEFAULT_ADDRESS, AWG2_DEFAULT_ADDRESS и NATIVE_WG_DEFAULT_ADDRESS должны использовать разные сети /24", "WG_HOST is required": "Необходимо указать WG_HOST", "WG_PORT, AWG2_PORT, and NATIVE_WG_PORT must be different": "WG_PORT, AWG2_PORT и NATIVE_WG_PORT должны различаться", "failoverPriority is required; use null to exclude the upstream": "Укажите failoverPriority; null исключает туннель из резервирования", "listenPort is required; use 0 for automatic allocation": "Укажите listenPort; 0 означает автоматический выбор", "reverseInitiation is required; use null to disable": "Укажите reverseInitiation; null отключает обратную инициацию", "Policies enabled must be a boolean": "Состояние правил должно быть логическим значением", "Unable to apply routing policy switch": "Не удалось переключить применение правил маршрутизации", "Cannot read saved upstream port": "Не удалось прочитать сохранённый порт туннеля", "Upstream namespace link is unavailable": "Сетевая связь с пространством туннеля недоступна"});
  const errorTranslations = [[ "^Priority is already used by (.+)$", "Этот приоритет уже используется туннелем {0}"], ["^(.+) is forbidden in imported upstream configs$", "Параметр {0} запрещён в импортируемой конфигурации"], ["^(.+) must be a boolean$", "Параметр {0} должен быть логическим значением"], ["^(.+) must be an integer between (.+) and (.+)$", "Параметр {0} должен быть целым числом от {1} до {2}"], ["^(.+) must be between (.+) and (.+)$", "Параметр {0} должен быть от {1} до {2}"], ["^(.+) must be an IPv4 /24 template such as 10.8.3.x$", "Параметр {0} должен быть IPv4-шаблоном /24, например 10.8.3.x"], ["^AWG 3 requires (.+) to be at least 12$", "Для AWG3 параметр {0} должен быть не меньше 12"], ["^AWG 3 upstream config is missing Interface (.+)$", "В секции Interface AWG3 отсутствует {0}"], ["^At most (.+) upstreams are supported$", "Поддерживается не более {0} выходных туннелей"], ["^Invalid IPv4 network: (.+)$", "Некорректная IPv4-сеть: {0}"], ["^Invalid domain: (.+)$", "Некорректный домен: {0}"], ["^Legacy AWG upstream (.+) must be an unsigned integer$", "Параметр {0} прежнего AWG должен быть целым неотрицательным числом"], ["^UAPI socket did not appear for (.+)$", "Не появился управляющий сокет интерфейса {0}"], ["^Unable to add DNS route for (.+): (.+)$", "Не удалось добавить DNS-маршрут для {0}: {1}"], ["^Unable to start upstream: (.+)$", "Не удалось запустить туннель: {0}"], ["^Unable to update upstream listen port: (.+)$", "Не удалось изменить порт туннеля: {0}"], ["^Unknown failover setting: (.+)$", "Неизвестная настройка резервирования: {0}"], ["^Unsupported config section: (.+)$", "Неподдерживаемая секция конфигурации: {0}"], ["^Upstream config is missing Interface (.+)$", "В секции Interface туннеля отсутствует {0}"], ["^Upstream config is missing Peer (.+)$", "В секции Peer туннеля отсутствует {0}"], ["^Upstream namespace command failed: (.+)$", "Ошибка команды в пространстве туннеля: {0}"], ["^Upstream network command failed: (.+)$", "Ошибка сетевой команды туннеля: {0}"], ["^nft reconciliation failed: (.+)$", "Не удалось применить nft-правила: {0}"], ["^(.+) failed: (.+)$", "Ошибка выполнения {0}: {1}"]];
  const storageKey = 'awg-chain-easy.language';
  let language = 'ru';
  try { const saved = localStorage.getItem(storageKey); if (saved === 'ru' || saved === 'en') language = saved; } catch (_) { /* Storage may be unavailable. */ }
  const t = (key, values = {}) => {
    const requestError = /^Request failed \((\d+)\)$/.exec(key);
    if (requestError) { key = 'Request failed ({status})'; values = { status: requestError[1] }; }
    if (language === 'ru' && !ru[key]) {
      for (const [pattern, replacement] of errorTranslations) {
        const match = new RegExp(pattern).exec(key);
        if (match) return replacement.replace(/\{(\d+)\}/g, (_, index) => t(match[Number(index) + 1]));
      }
    }
    return (language === 'ru' ? ru[key] || key : key).replace(/\{(\w+)\}/g, (_, k) => String(values[k] ?? `{${k}}`));
  };
  const staticNodes = [];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    if (['SCRIPT', 'STYLE', 'TEXTAREA'].includes(node.parentElement?.tagName)) continue;
    const key = node.nodeValue.trim(); if (key && ru[key]) staticNodes.push({ node, raw: node.nodeValue, key });
  }
  const attributes = [];
  for (const node of document.querySelectorAll('[aria-label], [placeholder], [title], [alt]')) {
    for (const attr of ['aria-label', 'placeholder', 'title', 'alt']) {
      const key = node.getAttribute(attr); if (ru[key]) attributes.push({ node, attr, key });
    }
  }
  const labels = new Map();
  const text = (node, key, values = {}) => { labels.set(node, { key, values }); node.textContent = t(key, values); };
  function apply() {
    document.documentElement.lang = language;
    for (const { node, raw, key } of staticNodes) if (node.isConnected) node.nodeValue = raw.replace(key, t(key));
    for (const { node, attr, key } of attributes) node.setAttribute(attr, t(key));
    for (const [node, { key, values }] of labels) if (node.isConnected) node.textContent = t(key, values);
    for (const node of document.querySelectorAll('[data-language]')) node.setAttribute('aria-pressed', String(node.dataset.language === language));
  }
  function setLanguage(value) {
    if (!['ru', 'en'].includes(value)) return;
    language = value; try { localStorage.setItem(storageKey, value); } catch (_) { /* Use in-memory selection. */ }
    apply(); window.dispatchEvent(new Event('awg-language-change'));
  }
  window.I18N = { t, text, setLanguage, get language() { return language; }, get locale() { return language === 'ru' ? 'ru-RU' : 'en-GB'; } };
  for (const node of document.querySelectorAll('[data-language]')) node.addEventListener('click', () => setLanguage(node.dataset.language));
  apply();
})();

'use strict';

const { t, text } = window.I18N;

const elements = Object.fromEntries([
  'confirm-action-dialog', 'confirm-action-title', 'confirm-action-message', 'confirm-action-cancel', 'confirm-action-accept', 'login-view', 'app-view', 'logout-button', 'login-form', 'password', 'login-error',
  'new-client-button', 'create-panel', 'cancel-create-button', 'create-form', 'client-name', 'client-protocol',
  'create-error', 'page-message', 'endpoint-value',
  'client-rows', 'empty-state', 'empty-create-button', 'refresh-button', 'reset-statistics-button', 'upstreams-refresh', 'reset-upstream-statistics', 'last-updated',
  'qr-dialog', 'qr-title', 'qr-image', 'qr-vpn-image', 'qr-vpn-status', 'qr-conf-panel', 'qr-amnezia-panel',  'close-qr-button',
  'rename-dialog', 'rename-title', 'close-rename', 'rename-form', 'rename-name', 'rename-route', 'rename-route-hint', 'client-route', 'client-route-hint', 'rename-error', 'rename-save', 'config-copy', 'config-vpn-text', 'config-download', 'config-dialog', 'config-title', 'config-text', 'config-loading', 'config-error', 'close-config-button',
  'peer-connection-dialog', 'peer-connection-title', 'close-peer-connection', 'peer-connection-form',
  'peer-connection-enabled', 'peer-connection-fields', 'peer-connection-endpoint', 'peer-connection-keepalive', 'peer-connection-error',
  'upstream-listen-port', 'upstream-port-hint',
  'primary-nav', 'clients-page', 'routing-page', 'settings-page', 'about-page', 'about-version', 'about-commit', 'about-build-commit', 'about-awg', 'server-settings-form', 'settings-server-name', 'settings-panel-name', 'server-settings-message', 'dns-settings-form', 'dns-settings-rows', 'dns-settings-message', 'dns-add', 'dns-test', 'qr-settings-form', 'settings-qr-format', 'qr-settings-message', 'new-upstream-button', 'new-policy-button',
  'default-route-form', 'default-route', 'default-route-error',
  'failover-status', 'failover-runtime-error', 'failover-settings', 'failover-form', 'failover-fields',
  'failover-interval', 'failover-timeout', 'failover-failures',
  'failover-recovery', 'failover-targets', 'failover-auto-return', 'failover-error', 'failover-return',
  'upstream-create-panel', 'cancel-upstream-button', 'upstream-form', 'upstream-name',
  'upstream-file', 'upstream-config', 'upstream-error', 'upstream-rows', 'upstream-empty',
  'policy-create-panel', 'cancel-policy-button', 'policy-form', 'policy-name',
  'policy-priority', 'policy-route', 'policy-domains', 'policy-networks', 'policy-error',
  'policies-enable', 'policies-disable', 'policy-rows', 'policy-empty', 'policy-create-title', 'policy-submit-button',
].map((id) => [id, document.getElementById(id)]));

let refreshTimer;
let configViewController = null;
let editingPolicyId = null;
let editingPeerId = null;
let publishedUpstreamPorts = [];
let failoverFormDirty = false;
let defaultRouteDirty = false;
let lastData = null;

async function request(url, options = {}) {
  const response = await fetch(url, {
    ...options,
    headers: options.body ? { 'Content-Type': 'application/json', ...(options.headers || {}) } : options.headers,
  });
  if (response.status === 401 && url !== '/api/session') showLogin();
  if (!response.ok) {
    let message = `Request failed (${response.status})`;
    try { message = (await response.json()).error || message; } catch (_) { /* Response is not JSON. */ }
    throw new Error(message);
  }
  const type = response.headers.get('content-type') || '';
  return type.includes('application/json') ? response.json() : response.text();
}

function showLogin() {
  mobileNavToggle.hidden = true;
  closeMobileNavigation();
  clearInterval(refreshTimer);
  failoverFormDirty = false;
  defaultRouteDirty = false;
  for (const key of Object.keys(settingsDirty)) settingsDirty[key] = false;
  dnsTestResults = null;
  elements['app-view'].hidden = true;
  elements['logout-button'].hidden = true;
  elements['primary-nav'].hidden = true;
  elements['login-view'].hidden = false;
  for (const dialog of document.querySelectorAll('dialog[open]')) dialog.close();
  elements.password.focus();
}

const panelPageStorageKey = 'awg-chain-easy.active-page';
function restoredPanelPage() {
  let saved;
  try { saved = sessionStorage.getItem(panelPageStorageKey); } catch (_) { /* Storage may be unavailable. */ }
  return [...document.querySelectorAll('.nav-button')].some(item => item.dataset.page === saved) ? saved : 'status';
}

function showApp() {
  mobileNavToggle.hidden = false;
  elements['login-view'].hidden = true;
  elements['app-view'].hidden = false;
  elements['logout-button'].hidden = false;
  elements['primary-nav'].hidden = false;
  showPage(restoredPanelPage());
  refresh();
  clearInterval(refreshTimer);
  refreshTimer = setInterval(refresh, 5000);
}

function showMessage(message) {
  text(elements['page-message'], message);
  elements['page-message'].hidden = !message;
}

function bytes(value) {
  const number = Number(value || 0);
  if (number < 1024) return `${number} ${t('B')}`;
  if (number < 1024 ** 2) return `${(number / 1024).toFixed(1)} ${t('KiB')}`;
  if (number < 1024 ** 3) return `${(number / 1024 ** 2).toFixed(1)} ${t('MiB')}`;
  return `${(number / 1024 ** 3).toFixed(1)} ${t('GiB')}`;
}

function time(value, relativeDays = false) {
  if (!value) return t('Never');
  const elapsed = Math.max(0, Date.now() - Date.parse(value));
  if (elapsed < 60_000) return t('{n}s ago', { n: Math.floor(elapsed / 1000) });
  if (elapsed < 3_600_000) return t('{n}m ago', { n: Math.floor(elapsed / 60_000) });
  if (elapsed < 86_400_000) return t('{n}h ago', { n: Math.floor(elapsed / 3_600_000) });
  if (relativeDays) return t('{n}d ago', { n: Math.floor(elapsed / 86_400_000) });
  return new Date(value).toLocaleString(I18N.locale);
}

let pendingConfirmation = null;
let confirmedAction = null;
const confirmationError = document.querySelector('#confirm-action-error');
function renderPortLink(node, message, url) {
  const offset = url ? message.indexOf(url) : -1;
  if (offset < 0 || !/^https?:\/\//i.test(url)) {
    node.textContent = message;
    return;
  }
  const link = document.createElement('a');
  link.href = url;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.textContent = url;
  node.replaceChildren(message.slice(0, offset), link, message.slice(offset + url.length));
}

function confirmAction(title, message, acceptLabel, values = {}, action = null, warning = '') {
  const dialog = elements['confirm-action-dialog'];
  if (dialog.open || pendingConfirmation) return Promise.resolve(false);
  text(elements['confirm-action-title'], title);
  const messageNode = elements['confirm-action-message'];
  renderPortLink(messageNode, [...[message].flat(), warning].filter(Boolean).map(key => t(key, values)).join('\n\n'), values.portLink);
  confirmedAction = action;
  confirmationError.hidden = true;
  confirmationError.textContent = '';
  text(elements['confirm-action-accept'], acceptLabel);
  dialog.returnValue = 'cancel';
  elements['confirm-action-accept'].disabled = false;
  return new Promise((resolve) => {
    pendingConfirmation = resolve;
    dialog.showModal();
    elements['confirm-action-cancel'].focus();
  });
}
elements['confirm-action-cancel'].addEventListener('click', () => elements['confirm-action-dialog'].close('cancel'));
elements['confirm-action-accept'].addEventListener('click', async () => {
  const accept = elements['confirm-action-accept'];
  const cancel = elements['confirm-action-cancel'];
  const dialog = elements['confirm-action-dialog'];
  accept.disabled = true;
  cancel.disabled = true;
  confirmationError.hidden = true;
  try {
    if (confirmedAction) await confirmedAction();
    dialog.close('confirm');
  } catch (error) {
    const hints = {
      'Upstream is assigned to a client': 'Reassign the clients pinned to this tunnel before deleting it.',
      'Upstream is used by the default route': 'Choose another default route before deleting this tunnel.',
      'Upstream is used by a routing policy': 'Change the routing rules that use this tunnel before deleting it.',
    };
    const reason = Object.keys(hints).find(key => error.message === key || error.message === t(key));
    text(confirmationError, hints[reason] || error.message);
    confirmationError.hidden = false;
  } finally {
    accept.disabled = false;
    cancel.disabled = false;
  }
});
elements['confirm-action-dialog'].addEventListener('cancel', (event) => {
  if (elements['confirm-action-cancel'].disabled) event.preventDefault();
});
elements['confirm-action-dialog'].addEventListener('close', () => {
  const resolve = pendingConfirmation;
  pendingConfirmation = null;
  resolve?.(elements['confirm-action-dialog'].returnValue === 'confirm');
});

function button(label, style, action) {
  const item = document.createElement('button');
  item.type = 'button';
  item.className = `button ${style} compact`;
  item.textContent = t(label);
  item.addEventListener('click', action);
  return item;
}

function cell(label, content, className = '') {
  const item = document.createElement('td');
  item.dataset.label = t(label);
  item.className = className;
  if (content instanceof Node) item.append(content); else item.textContent = content;
  return item;
}

function clientStatus(client) {
  const age = client.runtimeLatestHandshakeAt ? Date.now() - Date.parse(client.runtimeLatestHandshakeAt) : Infinity;
  return !client.enabled ? 'Disabled' : age >= -60000 && age < 300000 ? 'Online' : 'Enabled';
}

function statusBadge(client) {
  const label = clientStatus(client);
  const badge = stateBadge(label, { Disabled: 'disabled', Online: 'running', Enabled: 'enabled' }[label]);
  if (label !== 'Online' || !client.onlineSince) return badge;
  const box = document.createElement('div');
  box.className = 'resource-details upstream-connection-duration';
  box.append(badge, durationLine(client.onlineSince, 'Online since'));
  return box;
}

function stateBadge(label, style) {
  const badge = document.createElement('span');
  badge.className = `status-badge ${style}`;
  const dot = document.createElement('span');
  dot.className = 'status-dot';
  badge.append(dot, t(label));
  return badge;
}

function routeValue(route) {
  return route.type === 'upstream' ? `upstream:${route.upstreamId}` : route.type;
}

function routeFromValue(value) {
  return value.startsWith('upstream:') ? { type: 'upstream', upstreamId: value.slice(9) } : { type: value };
}

function directRouteLabel() {
  return t('Direct via eth0 ({name})', { name: lastData?.guiSettings?.panelName || 'Server A' });
}

function routeLabel(route, upstreams) {
  if (route.type === 'direct') return directRouteLabel();
  if (route.type === 'blocked') return t('Blocked');
  return upstreams.find((item) => item.id === route.upstreamId)?.name || t('Missing upstream');
}

function updateRouteSelect(select, upstreams, selected, clientMode = false) {
  const previous = selected || select.value;
  select.replaceChildren();
  for (const [value, label] of (clientMode ? [['default', 'Automatic'], ['direct', 'Direct via eth0 (Server A)']] : [['direct', 'Direct via eth0 (Server A)'], ['blocked', 'Blocked']])) {
    const option = document.createElement('option'); option.value = value; option.textContent = label === 'Direct via eth0 (Server A)' ? directRouteLabel() : t(label); select.append(option);
  }
  for (const upstream of upstreams) {
    const option = document.createElement('option');
    option.value = `upstream:${upstream.id}`;
    option.textContent = t('Upstream: {name}{status}', { name: upstream.name, status: '' });
    select.append(option);
  }
  if ([...select.options].some((option) => option.value === previous)) select.value = previous;
}

function clientModeValue(client) {
  return client.egress === 'upstream' ? `upstream:${client.upstreamId}` : (client.egress || 'default');
}
function clientModeBody(value) {
  return value.startsWith('upstream:') ? { egress: 'upstream', upstreamId: value.slice(9) } : { egress: value, upstreamId: null };
}
function clientModeLabel(value, upstreams = lastData?.routing.upstreams || []) {
  if (value === 'default') return t('Automatic');
  if (value === 'direct') return directRouteLabel();
  return t('Upstream: {name}{status}', { name: upstreams.find((u) => `upstream:${u.id}` === value)?.name || t('Missing upstream'), status: '' });
}

function elapsedLabel(value) {
  const since = Date.parse(value);
  if (!Number.isFinite(since)) return '—';
  const seconds = Math.max(0, Math.floor((Date.now() - since) / 1000));
  const days = Math.floor(seconds / 86400);
  const time = [Math.floor(seconds / 3600) % 24, Math.floor(seconds / 60) % 60, seconds % 60]
    .map((part) => String(part).padStart(2, '0')).join(':');
  return days ? t('{days} d {time}', { days, time }) : time;
}

function durationLine(value, label, className = '') {
  const line = document.createElement('span');
  line.className = ('secondary-value numeric ' + className).trim();
  line.textContent = elapsedLabel(value);
  line.dataset.since = value || '';
  line.title = t(label) + ': ' + (value ? new Date(value).toLocaleString(I18N.locale) : '—');
  return line;
}

function trafficDisplay(peer) {
  const box = document.createElement('div');
  box.className = 'traffic-display';
  const values = document.createElement('span');
  values.className = 'secondary-value numeric traffic-values';
  values.textContent = `↓ ${bytes(peer.transferRx)}\n↑ ${bytes(peer.transferTx)}`;
  box.append(values, durationLine(peer.trafficResetAt, 'Traffic last reset', 'traffic-age'));
  return box;
}

setInterval(() => {
  for (const line of document.querySelectorAll('[data-since]')) line.textContent = elapsedLabel(line.dataset.since);
}, 1000);

function updateClientModeHint(select, hint) {
  const value = select.value;
  const policies = document.getElementById(select.id + '-policies');
  const pinned = value.startsWith('upstream:');
  policies.disabled = !pinned;
  policies.value = pinned ? (policies.dataset.preferred === 'yes' ? 'yes' : 'no') : value === 'default' ? 'yes' : 'no';
  const names = {
    server: lastData?.guiSettings?.panelName || 'Server A',
    tunnel: lastData?.routing.upstreams.find(upstream => 'upstream:' + upstream.id === value)?.name || t('Missing upstream')
  };
  if (value === 'default') text(hint, 'Rules apply first. Other traffic follows the panel route, with failover if enabled. DNS uses the proxy on {server}.', names);
  else if (value === 'direct') text(hint, 'All traffic and DNS go directly through eth0 on {server}. Routing rules and failover are off for this client.', names);
  else if (policies.value === 'yes') text(hint, 'Matching traffic follows the rules. Other traffic uses the tunnel {tunnel}. DNS uses the proxy on {server}. If the tunnel fails, its traffic is blocked. Direct rules keep working.', names);
  else text(hint, 'All traffic and DNS use the tunnel {tunnel}. Routing rules and failover are off. If the tunnel fails, access is blocked.', names);
}

function upstreamConnectionBadge(upstream, showDuration = true) {
  const states = {
    connected: ['Connected', 'running', 'A recent authenticated handshake succeeded. Traffic forwarding is not actively probed.'],
    awaiting: ['Awaiting', 'disabled', 'No handshake yet. An idle tunnel may wait for traffic.'],
    idle: ['Idle', 'disabled', 'The previous handshake is old; keepalive is off, so inactivity does not establish a failure.'],
    stale: ['Stale', 'warning', 'No recent handshake despite enabled keepalives. Check reachability and the peer configuration.'],
    unknown: ['Unknown', 'warning', 'The running interface did not provide readable peer status.'],
    disabled: ['Disabled', 'disabled', 'This upstream is disabled.'],
    unavailable: ['Unavailable', 'failed', 'The upstream interface is not running.'],
  };
  const [label, style, description] = states[upstream.connectionStatus] || states.unknown;
  const badge = stateBadge(label, style);
  if (label === 'Stale' && I18N.language === 'ru') {
    const wording = document.createElement('span');
    wording.append('Нет свежего', document.createElement('br'), 'handshake');
    badge.replaceChildren(badge.firstChild, wording);
  }
  badge.title = t(description);
  if (!showDuration || upstream.connectionStatus !== 'connected' || !upstream.connectedSince) return badge;
  const box = document.createElement('div');
  box.className = 'resource-details upstream-connection-duration';
  box.append(badge, durationLine(upstream.connectedSince, 'Connected since'));
  return box;
}

function publishedPortsHint() {
  return publishedUpstreamPorts.length ? t('Configured published UDP ports: {ports}. Apply Compose changes before using a new range.', { ports: publishedUpstreamPorts.join(', ') }) : t('Published port range is unavailable.');
}

const upstreamEditDialog = document.querySelector('#upstream-edit-dialog');
const upstreamEditForm = document.querySelector('#upstream-edit-form');
const upstreamEditError = upstreamEditForm.querySelector('[role="alert"]');
let upstreamEditId = null;

function syncUpstreamEditMode() {
  const mode = upstreamEditForm.elements.mode.value;
  const endpoint = mode === 'endpoint';
  document.querySelector('#upstream-edit-endpoint').hidden = !endpoint;
  document.querySelector('#upstream-edit-config').hidden = mode !== 'config';
  document.querySelector('#upstream-edit-port').hidden = mode !== 'port';
  upstreamEditForm.elements.listenPort.disabled = mode !== 'port';
  document.querySelector('#upstream-edit-name').hidden = mode !== 'name';
  document.querySelector('#upstream-edit-priority').hidden = mode !== 'priority';
  document.querySelector('#upstream-edit-restart').hidden = mode === 'name' || mode === 'priority';
  upstreamEditForm.elements.priority.disabled = mode !== 'priority';
  upstreamEditForm.elements.tunnelName.required = mode === 'name';
  upstreamEditForm.elements.endpoint.required = endpoint;
  upstreamEditForm.elements.config.required = mode === 'config';
}

function openUpstreamEdit(upstream, shortcutMode) {
  const mode = shortcutMode || 'endpoint';
  upstreamEditId = upstream.id;
  upstreamEditForm.reset();
  upstreamEditForm.elements.mode.querySelector('[value=priority]').hidden = !lastData?.routing.failover.config.enabled;
  upstreamEditForm.elements.mode.value = mode;
  upstreamEditForm.elements.tunnelName.value = upstream.name;
  upstreamEditForm.elements.priority.value = upstream.failoverPriority ?? '';
  document.querySelector('#upstream-edit-filename').textContent = '';
  upstreamEditForm.elements.listenPort.value = upstream.configuredListenPort || '';
  document.querySelector('#upstream-edit-port-range').textContent = publishedPortsHint();
  upstreamEditForm.elements.endpoint.value = upstream.endpoint || '';
  text(upstreamEditError, '');
  syncUpstreamEditMode();
  upstreamEditDialog.showModal();
  const field = { name: 'tunnelName', endpoint: 'endpoint', priority: 'priority' }[shortcutMode];
  if (field) upstreamEditForm.elements[field].focus();
}

upstreamEditForm.elements.mode.addEventListener('change', syncUpstreamEditMode);
document.querySelector('#upstream-edit-cancel').addEventListener('click', () => upstreamEditDialog.close());
upstreamEditDialog.addEventListener('close', () => {
  upstreamEditId = null;
  upstreamEditForm.reset();
});
document.querySelector('#upstream-edit-pick').addEventListener('click', () => upstreamEditForm.elements.file.click());
upstreamEditForm.elements.file.addEventListener('change', async () => {
  const picker = upstreamEditForm.elements.file;
  const file = picker.files[0];
  if (!file) return;
  if (file.size > 131072) {
    text(upstreamEditError, 'Configuration file is too large');
    return;
  }
  try {
    const config = await file.text();
    if (upstreamEditDialog.open && picker.files[0] === file) {
      upstreamEditForm.elements.config.value = config;
      document.querySelector('#upstream-edit-filename').textContent = file.name;
      text(upstreamEditError, '');
    }
  } catch (error) {
    if (upstreamEditDialog.open && picker.files[0] === file) text(upstreamEditError, error.message);
  }
});
upstreamEditForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  const submit = upstreamEditForm.querySelector('[type="submit"]');
  if (submit.disabled || !upstreamEditId) return;
  const id = upstreamEditId;
  const mode = upstreamEditForm.elements.mode.value;
  const fields = upstreamEditForm.elements;
  const priority = fields.priority.value;
  const [suffix, payload] = {
    endpoint: ['/configuration', { mode, endpoint: fields.endpoint.value }],
    config: ['/configuration', { mode, config: fields.config.value }],
    port: ['', { listenPort: Number(fields.listenPort.value || 0) }],
    name: ['/name', { name: fields.tunnelName.value }],
    priority: ['/failover-priority', { failoverPriority: priority === '' ? null : Number(priority) }],
  }[mode];
  if (mode === 'priority' && priority === '' && losesFailoverCandidate(id) && !await confirmAction('Failover priority', fallbackWarning, 'Save')) return;
  text(upstreamEditError, '');
  submit.disabled = true;
  try {
    await request(`/api/routing/upstreams/${id}${suffix}`, { method: 'PUT', body: JSON.stringify(payload) });
    if (upstreamEditId === id) upstreamEditDialog.close();
    await refresh();
  } catch (error) {
    if (upstreamEditId === id) text(upstreamEditError, error.message);
  } finally {
    submit.disabled = false;
  }
});


// Keep only the last displayed probe timestamps when checks are switched off.
const upstreamCheckTimes = new Map();

function losesFailoverCandidate(id) {
  const routing = lastData?.routing;
  return routing?.failover.config.enabled && routing.upstreams.some(u => u.id === id && u.enabled && u.failoverPriority != null)
    && routing.upstreams.filter(u => u.id !== id && u.enabled && u.failoverPriority != null).length < 2;
}
const fallbackWarning = 'Fewer than two eligible tunnels will remain. The route will become fixed on the remaining tunnel, or blocked if none remains.';
const tableSort = {
  'upstreams-title': { key: 'priority', direction: 1 },
  'policies-title': { key: 'priority', direction: 1 },
};
const tableSortButtons = [...document.querySelectorAll('[data-table-sort]')];
for (const control of tableSortButtons) {
  control.addEventListener('click', () => {
    const order = tableSort[control.dataset.tableSort];
    const key = control.dataset.sortKey;
    order.direction = order.key === key ? -order.direction : 1;
    order.key = key;
    if (!lastData) return;
    const { routing } = lastData;
    if (control.dataset.tableSort === 'upstreams-title') renderUpstreams(routing);
    else renderPolicies(routing.policies, routing.upstreams);
  });
}

function sortRows(table, rows, getValue) {
  const { key, direction } = tableSort[table];
  for (const control of tableSortButtons.filter(button => button.dataset.tableSort === table)) {
    const active = control.dataset.sortKey === key;
    const header = control.closest('th');
    if (active) header.setAttribute('aria-sort', direction === 1 ? 'ascending' : 'descending');
    else header.removeAttribute('aria-sort');
    control.querySelector('.client-sort-indicator').textContent = active ? (direction === 1 ? '↑' : '↓') : '';
  }
  const collator = new Intl.Collator(I18N.locale, { numeric: true, sensitivity: 'base' });
  return [...rows].sort((a, b) => {
    const left = getValue(a, key), right = getValue(b, key);
    if (left == null) return right == null ? 0 : 1;
    if (right == null) return -1;
    return direction * (typeof left === 'number' ? left - right : collator.compare(left, right));
  });
}

function renderUpstreams(routing) {
  const { failover } = routing;
  const upstreams = sortRows('upstreams-title', routing.upstreams, (item, key) => {
    if (key === 'priority') return item.failoverPriority;
    if (key === 'availability') {
      if (!failover.config.enabled || item.failoverPriority == null) return null;
      const status = failover.health[item.id]?.status;
      if (!item.enabled || ['unavailable', 'unhealthy'].includes(status)) return 0;
      return status === 'healthy' ? 1 : null;
    }
    if (key === 'connection') return item.connectionStatus;
    if (key === 'handshake') return Date.parse(item.latestHandshakeAt) || null;
    return item.name;
  });
  for (const id of upstreamCheckTimes.keys()) {
    if (!upstreams.some((item) => item.id === id)) upstreamCheckTimes.delete(id);
  }
  const enabled = failover.config.enabled;
  const effective = routing.effectiveDefaultRoute;
  const priorities = upstreams.filter((item) => item.enabled && item.failoverPriority != null).map((item) => item.failoverPriority);
  const preferred = Math.min(...priorities);
  const routeStatus = elements['failover-status'];
  routeStatus.hidden = effective?.type !== 'blocked';
  text(routeStatus, 'Route blocked');
  const open = new Set([...elements['upstream-rows'].querySelectorAll('details.upstream-server-details[open]')].map((item) => item.closest('tr').dataset.upstreamId));
  const availabilityOpen = new Set([...elements['upstream-rows'].querySelectorAll('.upstream-check-details[open]')].map((item) => item.closest('tr').dataset.upstreamId));
  const active = document.activeElement;
  const focusRow = active?.closest('#upstream-rows tr');
  const focusIndex = focusRow ? [...focusRow.querySelectorAll('button, a, summary')].indexOf(active) : -1;
  elements['upstream-rows'].replaceChildren();
  elements['upstream-empty'].hidden = upstreams.length !== 0;
  for (const upstream of upstreams) {
    const actions = document.createElement('div');
    actions.className = 'row-actions upstream-actions';
    actions.append(button('Edit', 'secondary', () => openUpstreamEdit(upstream)));
    const download = document.createElement('a');
    download.className = 'button secondary compact'; download.textContent = t('Download');
    download.href = `/api/routing/upstreams/${upstream.id}/configuration`;
    actions.append(download);
    actions.append(button('Reset', 'danger', async () => {
      if (!await confirmAction('Reset upstream traffic', 'Reset traffic for upstream “{name}”? Only its accumulated traffic will be cleared. Configuration, connections and handshake times are preserved. This cannot be undone in the panel. Continue?', 'Reset', { name: upstream.name })) return;
      try { await request(`/api/routing/upstreams/${upstream.id}/statistics/reset`, { method: 'POST', body: JSON.stringify({ confirm: true }) }); await refresh(); }
      catch (error) { showMessage(error.message); }
    }));
    actions.append(button(upstream.enabled ? 'Disable' : 'Enable', 'outline-blue', async () => {
      if (upstream.enabled && losesFailoverCandidate(upstream.id) &&
          !await confirmAction('Disable', fallbackWarning, 'Disable')) return;
      try {
        await request(`/api/routing/upstreams/${upstream.id}/${upstream.enabled ? 'disable' : 'enable'}`, { method: 'POST' });
        await refresh();
      } catch (error) { showMessage(error.message); }
    }));
    actions.append(button('Delete', 'danger', async () => {
      const removed = await confirmAction('Delete upstream', ['Delete tunnel “{name}”?', 'Its imported private configuration will be deleted.'], 'Delete upstream',
        { name: upstream.name, priority: upstream.failoverPriority },
        () => request(`/api/routing/upstreams/${upstream.id}`, { method: 'DELETE' }),
        losesFailoverCandidate(upstream.id) ? fallbackWarning : upstream.failoverPriority == null ? '' : 'This tunnel participates in failover (priority {priority}). Deleting it removes it from automatic switching.');
      if (removed) await refresh();
    }));
    const upstreamButtons = [...actions.children]; actions.replaceChildren();
    for (const group of [upstreamButtons.slice(0, 2), upstreamButtons.slice(2)]) {
      const line = document.createElement('div'); line.className = 'upstream-action-line'; line.append(...group); actions.append(line);
    }
    const statusStyle = upstream.status === 'up' ? 'running' : upstream.status === 'disabled' ? 'disabled' : 'failed';
    const transfer = trafficDisplay(upstream);
    const interfaceInfo = document.createElement('div');
    interfaceInfo.className = 'resource-details';
    const interfaceName = document.createElement('span');
    interfaceName.className = 'mono';
    interfaceName.textContent = t('{protocol} · {interface} / table {table}', { protocol: upstream.protocol || 'AWG', interface: upstream.interface, table: upstream.table });
    interfaceInfo.append(interfaceName, stateBadge(upstream.status === 'up' ? 'Running' : upstream.status, statusStyle));
    const endpointInfo = document.createElement('div');
    endpointInfo.className = 'resource-details';
    const endpointValue = document.createElement('button');
    endpointValue.type = 'button';
    endpointValue.addEventListener('click', () => openUpstreamEdit(upstream, 'endpoint'));
    endpointValue.className = 'mono upstream-edit-link';
    endpointValue.textContent = upstream.endpoint || '—';
    const portValue = document.createElement('span');
    portValue.className = 'secondary-value';
    portValue.textContent = t('Local UDP {port}{mode}', { port: upstream.listenPort || '—', mode: t(upstream.configuredListenPort ? ' · fixed' : ' · automatic') });
    if (upstream.configuredListenPort && !upstream.portInPublishedRange) portValue.textContent += t(' · outside published range');
    const name = document.createElement('strong');
    const nameLink = document.createElement('button');
    nameLink.type = 'button';
    nameLink.className = 'upstream-edit-link';
    nameLink.textContent = upstream.name;
    nameLink.addEventListener('click', () => openUpstreamEdit(upstream, 'name'));
    name.append(nameLink);
    const heading = document.createElement('div');
    heading.className = 'upstream-name';
    heading.append(name);
    if (!enabled && routing.defaultRoute.type === 'upstream' && routing.defaultRoute.upstreamId === upstream.id) {
      heading.append(stateBadge('Default', 'enabled'));
    }
    if (enabled && upstream.enabled && upstream.failoverPriority != null) {
      heading.append(stateBadge(upstream.failoverPriority === preferred ? 'Primary route' : 'Backup', upstream.failoverPriority === preferred ? 'enabled' : 'enabled upstream-backup'));
    }
    const details = document.createElement('details');
    details.className = 'upstream-server-details';
    details.open = open.has(upstream.id);
    const summary = document.createElement('summary');
    text(summary, 'Details');
    interfaceInfo.append(portValue);
    details.append(summary, interfaceInfo);
    endpointInfo.append(heading, endpointValue, details);
    const priority = button(upstream.failoverPriority == null ? 'Excluded' : String(upstream.failoverPriority), 'secondary', () => openUpstreamEdit(upstream, 'priority'));
    priority.disabled = !enabled;
    priority.setAttribute('aria-label', t('Edit failover priority for {name}', { name: upstream.name }));
    const row = document.createElement('tr');
    row.classList.toggle('row-disabled', !upstream.enabled);
    row.append(
      cell('Server', endpointInfo, 'upstream-server'),
      cell('Priority', priority, 'numeric upstream-priority-column'),
      cell('Availability', upstreamAvailability(upstream, failover, availabilityOpen.has(upstream.id)), 'connection-column upstream-availability'),
      cell('Connection', upstreamConnectionBadge(upstream), 'connection-column'),
      cell('Handshake', time(upstream.latestHandshakeAt), 'numeric'),
      cell('Transfer', transfer),
      cell('Actions', actions, 'actions-column'),
    );
    if (upstream.error) row.title = t(upstream.error);
    row.dataset.upstreamId = upstream.id;
    elements['upstream-rows'].append(row);
    if (focusRow?.dataset.upstreamId === upstream.id && focusIndex >= 0) {
      row.querySelectorAll('button, a, summary')[focusIndex]?.focus({ preventScroll: true });
    }
  }
}

function editShortcut(label, action) {
  const control = document.createElement('button');
  control.type = 'button';
  control.className = 'upstream-edit-link';
  control.textContent = label;
  control.addEventListener('click', action);
  return control;
}

function renderPolicies(policies, upstreams) {
  const locked = lastData?.routing.policiesEnabled === false;
  elements['policy-rows'].replaceChildren();
  elements['policy-empty'].hidden = policies.length !== 0;
  const sorted = sortRows('policies-title', policies, (item, key) => {
    if (key === 'destination') return routeLabel(item.route, upstreams);
    if (key === 'status') return Number(item.enabled);
    return item[key];
  });
  for (const policy of sorted) {
    const matches = document.createElement('span');
    matches.className = 'secondary-value';
    matches.textContent = t('Domains: {domains}, networks: {networks}', { domains: policy.domains.length, networks: policy.networks.length });
    if (policy.countries?.length) matches.textContent += ' · GeoIP: ' + policy.countries.join(', ');
    matches.title = [...policy.domains, ...policy.networks, ...(policy.countries || [])].join('\n');
    const actions = document.createElement('div');
    actions.className = 'row-actions';
    actions.append(button('Edit', 'secondary', () => openPolicyEditor(policy, upstreams)));
    actions.append(button(policy.enabled ? 'Disable' : 'Enable', 'outline-blue', async () => {
      try { await request(`/api/routing/policies/${policy.id}/${policy.enabled ? 'disable' : 'enable'}`, { method: 'POST' }); await refresh(); }
      catch (error) { showMessage(error.message); }
    }));
    actions.append(button('Delete', 'danger', async () => {
      if (!await confirmAction('Delete routing policy', 'Delete routing policy “{name}”?', 'Delete routing policy', { name: policy.name })) return;
      try { await request(`/api/routing/policies/${policy.id}`, { method: 'DELETE' }); await refresh(); }
      catch (error) { showMessage(error.message); }
    }));
    const row = document.createElement('tr');
    row.append(
      cell('Priority', editShortcut(String(policy.priority), () => openPolicyEditor(policy, upstreams, 'priority')), 'numeric'),
      cell('Name', editShortcut(policy.name, () => openPolicyEditor(policy, upstreams, 'name')), 'client-name'),
      cell('Matches', matches),
      cell('Destination', editShortcut(routeLabel(policy.route, upstreams), () => openPolicyEditor(policy, upstreams, 'route'))),
      cell('Status', stateBadge(policy.enabled ? 'Enabled' : 'Disabled', policy.enabled ? 'running' : 'disabled'), 'status-column'),
      cell('Actions', actions, 'actions-column'),
    );
    row.classList.toggle('row-disabled', locked || !policy.enabled);
    elements['policy-rows'].append(row);
  }
}

function renderRouting(routing) {
  for (const [id, active] of [['policies-enable', routing.policiesEnabled !== false], ['policies-disable', routing.policiesEnabled === false]]) {
    elements[id].classList.toggle('primary', active);
    elements[id].classList.toggle('secondary', !active);
    elements[id].setAttribute('aria-pressed', String(active));
  }

  text(document.getElementById('policies-summary'), 'Active: {active} of {total}', {
    active: routing.policiesEnabled === false ? 0 : routing.policies.filter(policy => policy.enabled).length,
    total: routing.policies.length
  });
  for (const [select, hint] of [['client-route', 'client-route-hint'], ['rename-route', 'rename-route-hint']]) {
    updateRouteSelect(elements[select], routing.upstreams, undefined, true);
    updateClientModeHint(elements[select], elements[hint]);
  }
  publishedUpstreamPorts = routing.publishedUpstreamPorts || [];
  elements['upstream-port-hint'].textContent = t('{hint} Leave blank to preserve the imported setting.', { hint: publishedPortsHint() });
  updateRouteSelect(elements['default-route'], routing.upstreams, defaultRouteDirty ? undefined : routeValue(routing.defaultRoute));
  updateRouteSelect(elements['policy-route'], routing.upstreams);
  renderUpstreams(routing);
  renderPolicies(routing.policies, routing.upstreams);
  renderFailover(routing);
  renderRouteMode(routing);
}

function upstreamHealthBadge(upstream, {config, health}) {
  const sample = health[upstream.id];
  const status = sample?.status || 'checking';
  const retrying = status === 'healthy' && sample.failures > 0;
  const checkable = config.enabled && upstream.enabled && upstream.failoverPriority != null;
  const label = !config.enabled ? t('Checks disabled') : !upstream.enabled ? t('Disabled')
    : upstream.failoverPriority == null ? t('Excluded from failover')
      : retrying ? t('Retrying ({n}/{total})', { n: sample.failures, total: config.failureThreshold })
        : status === 'checking' ? t('Checking ({n}/{total})', { n: sample?.successes || 0, total: config.recoveryThreshold })
          : t(status[0].toUpperCase() + status.slice(1));
  const tone = !checkable ? 'disabled' : status === 'healthy' && !retrying ? 'running'
    : ['unavailable', 'unhealthy'].includes(status) ? 'failed' : 'warning';
  return stateBadge(label, tone);
}

function upstreamAvailability(upstream, failover, open) {
  const {config, health} = failover;
  const sample = health[upstream.id];
  if (config.enabled && sample) {
    upstreamCheckTimes.set(upstream.id, { checkedAt: sample.checkedAt, lastSuccessAt: sample.lastSuccessAt });
  }
  const times = config.enabled ? sample : upstreamCheckTimes.get(upstream.id);
  const box = document.createElement('div');
  box.className = 'resource-details';
  box.append(upstreamHealthBadge(upstream, failover));
  const details = document.createElement('details');
  details.className = 'upstream-check-details';
  details.open = open;
  const summary = document.createElement('summary');
  text(summary, 'Details');
  const checks = document.createElement('div');
  checks.className = 'resource-details';
  const ping = document.createElement('span');
  ping.className = 'secondary-value';
  const samplePing = upstream.endpointPing;
  ping.textContent = t('Ping') + ': ' + (samplePing?.status === 'ok' ?
    t('{ms} ms', { ms: Math.round(samplePing.ms) }) : samplePing?.status === 'timeout' ? t('No reply') : '—');
  checks.append(ping);
  details.append(summary, checks);
  box.append(details);
  for (const [key, value, fallback] of [['Check', times?.checkedAt, '—'],
      ['Successful', times?.lastSuccessAt, '—']]) {
    const line = document.createElement('span');
    line.className = 'secondary-value';
    line.textContent = t(key) + ': ' + (value ? new Date(value).toLocaleTimeString(I18N.locale) : t(fallback));
    checks.append(line);
  }
  return box;
}

function renderFailover(routing) {
  if (!routing.failover) return;
  const { config, selectedUpstreamId, preferredUpstreamIds, error } = routing.failover;
  const candidates = routing.upstreams.filter((upstream) => upstream.failoverPriority != null)
    .map((upstream) => ({ upstreamId: upstream.id, priority: upstream.failoverPriority }));
  text(elements['failover-runtime-error'], error || '');
  elements['failover-runtime-error'].hidden = !error;
  const selectedPriority = candidates.find((item) => item.upstreamId === selectedUpstreamId)?.priority;
  elements['failover-return'].hidden = !config.enabled || !candidates.some((item) => item.priority < selectedPriority);
  elements['failover-return'].disabled = !preferredUpstreamIds?.length;

  if (failoverFormDirty) return;
  elements['failover-auto-return'].checked = config.autoFailback;
  for (const [id, key] of [['interval', 'intervalSeconds'], ['timeout', 'timeoutSeconds'], ['failures', 'failureThreshold'], ['recovery', 'recoveryThreshold']]) {
    elements[`failover-${id}`].value = config[key];
  }
  elements['failover-targets'].value = config.targets.join('\n');
}

function updatePeerConnectionFields() {
  const enabled = elements['peer-connection-enabled'].checked;
  elements['peer-connection-fields'].hidden = !enabled;
  for (const id of ['peer-connection-endpoint', 'peer-connection-keepalive']) {
    elements[id].disabled = !enabled;
    elements[id].required = enabled;
  }
}

function openPeerConnection(client) {
  editingPeerId = client.id;
  text(elements['peer-connection-title'], 'Connection: {name}', { name: client.name });
  elements['peer-connection-enabled'].checked = Boolean(client.reverseInitiation);
  elements['peer-connection-endpoint'].value = client.reverseInitiation?.endpoint || '';
  elements['peer-connection-keepalive'].value = client.reverseInitiation?.persistentKeepalive || 25;
  text(elements['peer-connection-error'], '');
  updatePeerConnectionFields();
  elements['peer-connection-dialog'].showModal();
}

let renamingClientId = null;
let originalClientEdit = null;

function openRenameClient(client, field = 'name') {
  renamingClientId = client.id;
  document.getElementById('rename-diagnostics').hidden = !client.enabled;
  elements['rename-name'].value = client.name;
  const divider = client.address.lastIndexOf('.') + 1;
  document.querySelector('#rename-address-prefix').textContent = client.address.slice(0, divider);
  document.querySelector('#rename-address-octet').value = client.address.slice(divider);
  updateRouteSelect(elements['rename-route'], lastData?.routing.upstreams || [], clientModeValue(client), true);
  document.getElementById('rename-route-policies').dataset.preferred = client.egress === 'upstream' && client.useRoutingPolicies ? 'yes' : 'no';
  updateClientModeHint(elements['rename-route'], elements['rename-route-hint']);
  text(elements['rename-error'], '');
  const dnsFilter = document.getElementById('rename-dns-filter');
  const adGuard = lastData?.guiSettings?.adGuard;
  document.getElementById('rename-dns-field').hidden = !lastData?.status.adGuardEnabled || adGuard?.mode === 'external';
  text(dnsFilter.options[0], adGuard?.defaultForClients ? 'Default (AdGuard Home)' : 'Default (standard DNS)');
  dnsFilter.value = client.dnsFilter || 'default';
  document.getElementById('rename-panel-access').checked = client.panelAccess === true;
  originalClientEdit = {
    name: client.name,
    panelAccess: client.panelAccess === true,
    dnsFilter: client.dnsFilter || 'default',
    addressOctet: Number(client.address.slice(divider)),
    route: clientModeValue(client),
    useRoutingPolicies: client.egress === 'upstream' && client.useRoutingPolicies === true,
  };
  updateClientRulesWarning();
  elements['rename-dialog'].showModal();
  const control = document.getElementById(field === 'address' ? 'rename-address-octet' : 'rename-' + field);
  control.focus();
  if (field === 'name') control.select();
}

const exportMode = document.querySelector('#export-mode');
const exportQr = document.querySelector('#export-qr');
const qrContent = document.querySelector('#qr-content');
let exportClient = null;

function selectClientExport(mode) {
  const client = exportClient;
  if (!client) return;
  const qr = mode === 'qr';
  exportQr.hidden = !qr;
  if (!qr) {
    stopQrAnimation();
    elements['qr-image'].removeAttribute('src');
    openClientConfig(client, mode === 'vpn');
    return;
  }
  configViewController?.abort();
  configViewController = null;
  elements['config-loading'].hidden = true;
  elements['config-text'].value = '';
  elements['config-text'].hidden = true;
  elements['config-vpn-text'].textContent = '';
  elements['config-vpn-text'].hidden = true;
  elements['config-copy'].hidden = true;
  elements['config-download'].hidden = true;
  elements['config-download'].removeAttribute('href');
  text(elements['config-error'], '');
  qrClient = client;
  selectQrMode(lastData?.guiSettings?.qrFormat === 'amnezia');
}

exportMode.addEventListener('change', () => selectClientExport(exportMode.value));

function openClientExport(client) {
  exportClient = client;
  exportMode.hidden = false;
  exportMode.value = 'qr';
  elements['config-dialog'].classList.add('export-dialog');
  exportQr.append(qrContent);
  text(elements['config-title'], 'Export: {name}', { name: client.name });
  elements['config-dialog'].showModal();
  selectClientExport('qr');
}

async function openClientConfig(client, vpn = false) {
  configViewController?.abort();
  const controller = new AbortController();
  configViewController = controller;
  if (!exportClient) text(elements['config-title'], vpn ? 'vpn://: {name}' : 'Config: {name}', { name: client.name });
  elements['config-vpn-text'].textContent = '';
  elements['config-vpn-text'].hidden = true;
  elements['config-copy'].hidden = true;
  text(elements['config-copy'], 'Copy');
  elements['config-download'].hidden = true;
  elements['config-download'].removeAttribute('href');
  elements['config-text'].value = '';
  elements['config-text'].hidden = true;
  text(elements['config-error'], '');
  elements['config-loading'].hidden = false;
  if (!elements['config-dialog'].open) elements['config-dialog'].showModal();
  try {
      const config = await request(`/api/wireguard/client/${client.id}/${vpn ? 'configuration.vpn' : 'configuration'}`, {
      signal: controller.signal, cache: 'no-store',
    });
    if (!controller.signal.aborted && elements['config-dialog'].open) {
      elements['config-text'].value = config;
      elements['config-text'].hidden = vpn;
      elements['config-vpn-text'].textContent = vpn ? config : '';
      elements['config-vpn-text'].hidden = !vpn;
      elements['config-copy'].hidden = !vpn;
      elements['config-download'].href = `/api/wireguard/client/${client.id}/${vpn ? 'configuration.vpn' : 'configuration'}`;
      elements['config-download'].hidden = false;
    }
  } catch (error) {
    if (!controller.signal.aborted && elements['config-dialog'].open) text(elements['config-error'], error.message);
  } finally {
    if (configViewController === controller) {
      elements['config-loading'].hidden = true;
      configViewController = null;
    }
  }
}

const clientSortButtons = [...document.querySelectorAll('[data-client-sort]')];
let clientSort = { key: 'address', direction: 1 };
for (const control of clientSortButtons) {
  control.addEventListener('click', () => {
    const key = control.dataset.clientSort;
    clientSort = { key, direction: clientSort.key === key ? -clientSort.direction : 1 };
    if (lastData) renderClients(lastData.clients);
  });
}

function sortedClients(clients) {
  const { key, direction } = clientSort;
  if (!key) return clients;
  const address = value => value.split('.').reduce((n, octet) => n * 256 + Number(octet), 0);
  const collator = new Intl.Collator(I18N.locale, { numeric: true, sensitivity: 'base' });
  return [...clients].sort((a, b) => {
    if (key === 'address') return direction * (address(a.address) - address(b.address));
    if (key === 'handshake') {
      const left = Date.parse(a.latestHandshakeAt), right = Date.parse(b.latestHandshakeAt);
      if (!Number.isFinite(left)) return Number.isFinite(right) ? 1 : 0;
      if (!Number.isFinite(right)) return -1;
      return direction * (left - right);
    }
    const value = client => key === 'status' ? t(clientStatus(client)) : key === 'protocol' ? client.protocol || 'AWG3' : client.name;
    return direction * collator.compare(value(a), value(b));
  });
}

function renderClients(clients) {
  for (const control of clientSortButtons) {
    const active = control.dataset.clientSort === clientSort.key;
    const header = control.closest('th');
    if (active) header.setAttribute('aria-sort', clientSort.direction === 1 ? 'ascending' : 'descending');
    else header.removeAttribute('aria-sort');
    control.querySelector('.client-sort-indicator').textContent = active ? (clientSort.direction === 1 ? '↑' : '↓') : '';
  }
  elements['client-rows'].replaceChildren();
  elements['empty-state'].hidden = clients.length !== 0;
  for (const client of sortedClients(clients)) {
    const row = document.createElement('tr');
    row.classList.toggle('row-disabled', !client.enabled);
    const name = document.createElement('span');
    name.className = 'client-name';
    name.append(editShortcut(client.name, () => openRenameClient(client)));
    const marker = document.createElement('small');
    marker.className = 'secondary-value'; marker.textContent = clientModeLabel(clientModeValue(client));
    marker.replaceChildren(editShortcut(marker.textContent, () => openRenameClient(client, 'route')));
    name.append(document.createElement('br'), marker);
    if (client.egress === 'upstream') {
      const rules = editShortcut('', () => openRenameClient(client, 'route-policies'));
      const ruleLine = document.createElement('small');
      ruleLine.className = 'secondary-value client-rule-mode';
      const value = document.createElement('span');
      const applies = client.useRoutingPolicies === true;
      value.className = applies ? 'client-rule-apply' : 'client-rule-skip';
      text(value, applies ? 'Apply' : 'Do not apply');
      rules.append(t('Rules:'), ' ', value);
      ruleLine.append(rules);
      name.append(ruleLine);
    }
    if (client.panelAccess || client.dnsFilterActive) {
      const badges = document.createElement('div');
      badges.className = 'client-access-badges';
      if (client.panelAccess) {
        const access = editShortcut('', () => openRenameClient(client, 'panel-access'));
        access.append(stateBadge('Panel', 'running'));
        badges.append(access);
      }
      if (client.dnsFilterActive) {
        const manual = client.dnsFilter === 'adguard';
        const adGuard = editShortcut('', () => openRenameClient(client, 'dns-filter'));
        adGuard.title = t(manual ? 'AdGuard enabled in this profile' : 'AdGuard enabled by default');
        adGuard.append(stateBadge(manual ? 'AdGuard' : 'AdGuard (A)', 'running'));
        badges.append(adGuard);
      }
      name.append(badges);
    }
    if (client.reverseInitiation) name.title = t('Initiates to {endpoint}; keepalive {seconds}s', { endpoint: client.reverseInitiation.endpoint, seconds: client.reverseInitiation.persistentKeepalive });
    const transfer = trafficDisplay(client);
    const actions = document.createElement('div');
    actions.className = 'row-actions';

    actions.append(button('Settings', 'secondary', () => openRenameClient(client)));
    actions.append(button('Export', 'secondary', () => openClientExport(client)));
    actions.append(button('Reset', 'danger', async () => {
      if (!await confirmAction('Reset statistics', 'Reset statistics for client “{name}”? Traffic totals and the saved last handshake will be cleared for this client only. Keys, configuration and VPN connections are preserved. This cannot be undone in the panel. Continue?', 'Reset', { name: client.name })) return;
      try { await request(`/api/wireguard/client/${client.id}/statistics/reset`, { method: 'POST', body: JSON.stringify({ confirm: true }) }); await refresh(); }
      catch (error) { showMessage(error.message); }
    }));
    actions.append(button(client.enabled ? 'Disable' : 'Enable', 'outline-blue', async () => {
      try {
        await request(`/api/wireguard/client/${client.id}/${client.enabled ? 'disable' : 'enable'}`, { method: 'POST' });
        await refresh();
      } catch (error) { showMessage(error.message); }
    }));
    actions.append(button('Delete', 'danger', async () => {
      if (!await confirmAction('Delete client', 'Delete client “{name}”? This permanently removes its private key.', 'Delete client', { name: client.name })) return;
      try {
        await request(`/api/wireguard/client/${client.id}`, { method: 'DELETE' });
        await refresh();
      } catch (error) { showMessage(error.message); }
    }));

    actions.classList.add('client-actions');
    const actionButtons = [...actions.children];
    actions.replaceChildren();
    for (const group of [actionButtons.slice(0, 2), actionButtons.slice(2)]) {
      const line = document.createElement('div');
      line.className = 'client-action-line';
      line.append(...group);
      actions.append(line);
    }
    row.append(
      cell('Name', name),
      cell('Protocol', client.protocol || 'AWG3', 'mono'),
      cell('Address', editShortcut(client.address, () => openRenameClient(client, 'address')), 'mono'),
      cell('Status', statusBadge(client), 'status-column'),
      cell('Latest handshake', time(client.latestHandshakeAt, true), 'numeric'),
      cell('Transfer', transfer),
      cell('Actions', actions, 'actions-column'),
    );
    elements['client-rows'].append(row);
  }
}

const upstreamRefreshError = document.querySelector('#upstream-refresh-error');

async function refresh() {
  try {
    const [status, clients, routing, guiSettings, geoStatus] = await Promise.all([
      request('/api/wireguard/status'),
      request('/api/wireguard/client'),
      request('/api/routing'),
      request('/api/settings'),
      request('/api/settings/geoip').catch(() => null),
    ]);
    if (geoStatus) geoData = geoStatus;
    lastData = { status, clients, routing, guiSettings, refreshedAt: Date.now() };
    renderData(lastData);
    upstreamRefreshError.hidden = true;
    document.getElementById('overview-stale').hidden = true;
    showMessage('');
  } catch (error) {
    text(upstreamRefreshError, error.message);
    upstreamRefreshError.hidden = false;
    const stale = document.getElementById('overview-stale');
    text(stale, lastData ? 'Status data is stale. Showing the last successful update.' : 'Waiting for status data.');
    stale.hidden = false;
    if (!lastData) text(elements['failover-status'], 'Unknown');
    if (!elements['app-view'].hidden) showMessage(error.message);
  }
}

function overviewFacts(id, rows) {
  const nodes = rows.flatMap(([label, value]) => {
    const term = document.createElement('dt');
    const detail = document.createElement('dd');
    term.textContent = t(label);
    detail.append(value);
    return [term, detail];
  });
  document.getElementById(id).replaceChildren(...nodes);
}

function renderClientDirections(clients, upstreams, route) {
  const groups = new Map(upstreams.map(upstream => ['upstream:' + upstream.id, { name: upstream.name, online: 0, total: 0 }]));
  groups.set('direct', { name: lastData?.guiSettings?.panelName || directRouteLabel(), online: 0, total: 0 });
  groups.set('blocked', { name: t('Blocked'), online: 0, total: 0 });
  groups.set('missing', { name: t('Missing upstream'), online: 0, total: 0 });
  for (const client of clients) {
    const target = !client.egress || client.egress === 'default'
      ? route : { type: client.egress, upstreamId: client.upstreamId };
    const key = target.type === 'upstream' ? 'upstream:' + target.upstreamId : target.type;
    const group = groups.get(key) || groups.get('missing');
    group.total++;
    if (clientStatus(client) === 'Online') group.online++;
  }
  const rows = [...groups.values()].filter(group => group.total > 0);
  document.getElementById('overview-directions').hidden = !rows.length;
  document.getElementById('overview-direction-facts').replaceChildren(...rows.flatMap(group => {
    const label = document.createElement('dt');
    label.textContent = group.name;
    const count = document.createElement('dd');
    const online = document.createElement('span');
    online.className = group.online ? 'overview-count-online' : 'overview-count-disabled';
    online.textContent = String(group.online);
    count.append(online, ' / ' + group.total);
    return [label, count];
  }));
}

function renderOverview(clients, routing, refreshedAt) {
  document.getElementById('overview-vpn-status').replaceChildren(stateBadge('Running', 'running'));
  const { failover, effectiveDefaultRoute: route } = routing;
  const automatic = failover.config.enabled;
  const upstreams = [...routing.upstreams].sort((a, b) =>
    (a.failoverPriority ?? Infinity) - (b.failoverPriority ?? Infinity) || a.name.localeCompare(b.name, I18N.locale));
  const preferred = upstreams.find(tunnel => tunnel.enabled && tunnel.failoverPriority != null);
  const active = upstreams.find(tunnel => tunnel.id === route.upstreamId);
  const activeName = active?.name || (route.type === 'direct' ? directRouteLabel() : t('Blocked'));
  const time = value => value ? new Date(value).toLocaleTimeString(I18N.locale) : '—';
  text(document.getElementById('overview-updated'), 'Updated {time}', { time: time(refreshedAt) });
  const alert = document.getElementById('overview-route-alert');
  const blocking = route.type === 'blocked';
  const backup = automatic && active && preferred && active.failoverPriority > preferred.failoverPriority;
  const notice = blocking ? 'Route blocked' : backup ? 'Using a backup tunnel' : failover.error || '';
  text(alert, notice);
  alert.hidden = !notice;
  alert.classList.toggle('failed', blocking);
  alert.classList.toggle('warning', !blocking);
  const routeRows = [['Operating mode', t(automatic ? 'Automatic failover' : 'Fixed route')]];
  if (automatic) {
    const chain = document.createElement('span');
    chain.className = 'overview-inline overview-failover-chain';
    for (const tunnel of upstreams.filter(item => item.enabled && item.failoverPriority != null)) {
      if (chain.childElementCount) {
        const arrow = document.createElement('span');
        arrow.setAttribute('aria-hidden', 'true');
        arrow.className = 'overview-chain-arrow';
        arrow.textContent = '→';
        chain.append(arrow);
      }
      const item = document.createElement('span');
      item.className = 'overview-inline overview-chain-item';
      item.append(tunnel.name);
      if (tunnel.id === active?.id) item.setAttribute('aria-current', 'true');
      const badge = upstreamHealthBadge(tunnel, failover);
      if (!badge.classList.contains('running')) item.append(badge);
      chain.append(item);
    }
    routeRows.push(['Failover order', chain.childElementCount ? chain : '—']);
  }
  const activeValue = document.createElement('span');
  activeValue.className = blocking ? 'overview-active failed' : 'overview-active running';
  activeValue.textContent = activeName;
  routeRows.unshift(['Effective route', activeValue]);
  if (automatic) routeRows.push(['Last route switch', time(failover.lastSwitchAt)]);
  overviewFacts('overview-route-facts', routeRows);

  const tbody = document.getElementById('overview-tunnel-rows');
  tbody.replaceChildren(...upstreams.map(tunnel => {
    const tr = document.createElement('tr');
    tr.classList.toggle('overview-current-tunnel', tunnel.id === active?.id);
    const name = document.createElement('span');
    name.className = 'overview-inline';
    const title = document.createElement('strong');
    title.textContent = tunnel.name;
    name.append(title);
    if (automatic && tunnel.enabled && tunnel.failoverPriority != null) {
      const primary = tunnel.failoverPriority === preferred?.failoverPriority;
      name.append(stateBadge(primary ? 'Primary route' : 'Backup', primary ? 'enabled' : 'enabled upstream-backup'));
    }
    const ping = tunnel.endpointPing;
    const pingValue = ping?.status === 'ok' ? t('{ms} ms', { ms: Math.round(ping.ms) })
      : ping?.status === 'timeout' ? t('No reply') : '—';
    tr.append(cell('Server', name), cell('Availability', upstreamHealthBadge(tunnel, failover)),
      cell('Connection', upstreamConnectionBadge(tunnel, false)),
      cell('Ping', tunnel.endpoint?.startsWith('[') ? pingValue + ' · IPv6' : pingValue));
    return tr;
  }));
  document.getElementById('overview-tunnels-empty').hidden = upstreams.length > 0;
  tbody.closest('table').hidden = upstreams.length === 0;

  renderClientDirections(clients, upstreams, route);
  const online = clients.filter(client => clientStatus(client) === 'Online');
  const enabled = clients.filter(client => client.enabled).length;
  const count = (value, style) => {
    const node = document.createElement('span');
    node.className = style;
    node.textContent = String(value);
    return node;
  };
  overviewFacts('overview-client-facts', [
    ['Total profiles', String(clients.length)],
    ['Online', count(online.length, 'overview-count-online')],
    ['Enabled', count(enabled, 'overview-count-enabled')],
    ['Disabled', count(clients.length - enabled, 'overview-count-disabled')]
  ]);
  overviewFacts('overview-protocols', ['AWG3', 'AWG2', 'WG'].map(protocol => [
    protocol === 'WG' ? 'WireGuard' : protocol,
    String(clients.filter(client => (client.protocol || 'AWG3') === protocol).length)
  ]));

  renderOverviewRules(routing);
  renderOverviewDns();
}

function renderOverviewRules(routing) {
  const policiesEnabled = routing.policiesEnabled !== false;
  overviewFacts('overview-rules-facts', [
    ['Rules', stateBadge(policiesEnabled ? 'Enabled' : 'Disabled', policiesEnabled ? 'running' : 'disabled')],
    ['Active', `${policiesEnabled ? routing.policies.filter(policy => policy.enabled).length : 0} / ${routing.policies.length}`],
    [overviewGeoLabel(routing), overviewGeoStatus(routing)]
  ]);
}

function renderOverviewDns() {
  if (!lastData) return;
  const { status, clients, routing, guiSettings } = lastData;
  const adGuard = guiSettings.adGuard;
  const localEnabled = status.adGuardEnabled && adGuard?.mode !== 'external';
  const adGuardDefault = localEnabled && adGuard?.defaultForClients === true;
  const active = clients.filter(client => client.enabled);
  const target = document.getElementById('overview-dns-status');
  const mode = document.createElement('p');
  mode.className = 'overview-dns-primary';
  mode.textContent = t('Default — {mode}', { mode: t(adGuardDefault ? 'AdGuard Home' : 'Standard DNS') });
  target.replaceChildren(mode);

  if (!adGuardDefault) {
    const servers = document.createElement('p');
    servers.className = 'secondary-value mono';
    servers.textContent = (routing.dns?.upstreams || []).join(' → ') || '—';
    target.append(servers);
  }
  if (routing.dns?.status !== 'running') target.append(stateBadge('DNS proxy unavailable', 'failed'));
  if (!localEnabled) return;

  const filter = document.createElement('div');
  filter.className = adGuardDefault ? 'overview-dns-filter' : 'overview-dns-filter overview-dns-divider';
  const heading = document.createElement('div');
  heading.className = 'overview-inline';
  if (!adGuardDefault) {
    const name = document.createElement('strong');
    name.textContent = 'AdGuard Home';
    heading.append(name);
  }
  heading.append(stateBadge(
    adGuardAvailable === undefined ? 'Checking…' : adGuardAvailable ? 'Available' : 'Unavailable',
    adGuardAvailable === undefined ? 'warning' : adGuardAvailable ? 'running' : 'failed'
  ));
  filter.append(heading);
  const count = active.filter(client => adGuardDefault ? client.dnsFilter === 'off' : client.dnsFilter === 'adguard').length;
  if (count) {
    const exceptions = document.createElement('p');
    exceptions.className = 'secondary-value';
    exceptions.textContent = t(adGuardDefault ? 'Standard DNS by profile settings — {count}' : 'By profile settings — {count}', { count });
    filter.append(exceptions);
  }
  if (adGuardAvailable === false && active.some(client => client.dnsFilterActive)) {
    const warning = document.createElement('p');
    warning.className = 'overview-dns-warning';
    text(warning, 'DNS requests through AdGuard are currently failing.');
    filter.append(warning);
  }
  target.append(filter);
  if (!document.getElementById('status-page').hidden && Date.now() - adGuardCheckedAt >= 30000) checkLocalAdGuard();
}

function renderData({ status, clients, routing, guiSettings, refreshedAt }) {
    const adGuardLink = document.getElementById('open-adguard-home');
    adGuardLink.hidden = !status.adGuardUrl;
    if (status.adGuardUrl) adGuardLink.href = status.adGuardUrl;
    else adGuardLink.removeAttribute('href');
    const endpoints = status.endpoints
      ? Object.entries(status.endpoints).map(([protocol, value]) => `${protocol === 'WG' ? 'WireGuard' : protocol} ${value}`)
      : status.endpoint.split(' · ');
    elements['endpoint-value'].textContent = endpoints.join('\n');
    document.getElementById('endpoint-inline').replaceChildren(...endpoints.map(value => {
      const item = document.createElement('span');
      item.textContent = value;
      return item;
    }));
    elements['last-updated'].textContent = t('Updated {time}', { time: new Date().toLocaleTimeString(I18N.locale) });
    renderOverview(clients, routing, refreshedAt);
    renderClients(clients);
    renderRouting(routing);
    renderGuiSettings(guiSettings);
}

window.addEventListener('awg-language-change', () => { if (lastData && !elements['app-view'].hidden) renderData(lastData); });

function openCreate() {
  text(elements['create-error'], '');
  elements['create-panel'].showModal();
  updateRouteSelect(elements['client-route'], lastData?.routing.upstreams || [], 'default', true);
  document.getElementById('client-route-policies').dataset.preferred = 'no';
  updateClientModeHint(elements['client-route'], elements['client-route-hint']);
  elements['client-name'].focus();
}

let aboutInfo;
const changelogDialog = document.getElementById('about-changelog');
function renderAboutDates() {
  for (const [id, value] of [['about-commit-date', aboutInfo?.commitDate], ['about-build-date', aboutInfo?.builtAt]]) {
    document.getElementById(id).textContent = Number.isFinite(Date.parse(value)) ?
      new Date(value).toLocaleString(I18N.locale) : '—';
  }
}
function renderChangelog() {
  const content = document.getElementById('about-changelog-content');
  content.replaceChildren();
  const entries = aboutInfo?.changelog?.[I18N.language];
  if (!entries) { content.textContent = t('Changelog unavailable'); return; }
  for (const [heading, changes] of entries) {
    const title = document.createElement('h3');
    title.textContent = heading;
    const list = document.createElement('ul');
    for (const change of changes) {
      const item = document.createElement('li');
      item.textContent = change;
      list.append(item);
    }
    content.append(title, list);
  }
}
document.getElementById('about-changelog-open').addEventListener('click', () => {
  renderChangelog();
  changelogDialog.showModal();
});
window.addEventListener('awg-language-change', () => {
  renderAboutDates();
  if (changelogDialog.open) renderChangelog();
});

function showPage(page) {
  try { sessionStorage.setItem(panelPageStorageKey, page); } catch (_) { /* Storage may be unavailable. */ }
  closeMobileNavigation(true);
  document.getElementById('status-page').hidden = page !== 'status';
  elements['clients-page'].hidden = page !== 'clients';
  elements['routing-page'].hidden = page !== 'routing';
  elements['settings-page'].hidden = page !== 'settings';
  if (page === 'status') renderOverviewDns();
  if (page === 'settings') {
    testDnsOnFirstOpen();
    checkLocalAdGuard();
  }
  elements['about-page'].hidden = page !== 'about';
  if (page === 'about') request('/api/about').then(info => {
    aboutInfo = info;
    renderAboutDates();
    if (changelogDialog.open) renderChangelog();
    for (const [id, key] of [['about-version','version'],['about-commit','baseCommit'],['about-awg','amneziawgVersion']]) elements[id].textContent = info[key] || '—';
    const commit = elements['about-build-commit'];
    commit.textContent = '—';
    if (/^[0-9a-f]{40}$/.test(info.commit)) {
      const link = document.createElement('a');
      link.href = `https://github.com/AlekseyShepelev/awg-chain-easy-mod/commit/${info.commit}`;
      link.textContent = info.commit.slice(0, 7);
      link.title = info.commit;
      commit.replaceChildren(link);
    }
  }).catch(error => showMessage(error.message));
  for (const item of document.querySelectorAll('.nav-button')) {
    const active = item.dataset.page === page;
    item.classList.toggle('active', active);
    if (active) item.setAttribute('aria-current', 'page');
    else item.removeAttribute('aria-current');
  }
}

function listValues(value) {
  return [...new Set(value.split(/[\n,]/).map((item) => item.trim()).filter(Boolean))];
}

const policyGeo = new Set();
const geoSearch = document.getElementById('policy-geo-search');
const geoOptions = document.getElementById('policy-geo-options');
const geoSelected = document.getElementById('policy-geo-selected');
function renderPolicyGeo() {
  const localNames = new Intl.DisplayNames([I18N.locale], { type: 'region' });
  const countryLabel = code => localNames.of(code) + ' (' + code + ')';
  const query = geoSearch.value.trim().toLowerCase();
  geoSearch.placeholder = I18N.language === 'ru' ? 'Поиск стран' : 'Search countries';
  geoOptions.replaceChildren(...'AD AE AF AG AI AL AM AO AQ AR AS AT AU AW AX AZ BA BB BD BE BF BG BH BI BJ BL BM BN BO BQ BR BS BT BV BW BY BZ CA CC CD CF CG CH CI CK CL CM CN CO CR CU CV CW CX CY CZ DE DJ DK DM DO DZ EC EE EG EH ER ES ET FI FJ FK FM FO FR GA GB GD GE GF GG GH GI GL GM GN GP GQ GR GS GT GU GW GY HK HM HN HR HT HU ID IE IL IM IN IO IQ IR IS IT JE JM JO JP KE KG KH KI KM KN KP KR KW KY KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MF MG MH MK ML MM MN MO MP MQ MR MS MT MU MV MW MX MY MZ NA NC NE NF NG NI NL NO NP NR NU NZ OM PA PE PF PG PH PK PL PM PN PR PS PT PW PY QA RE RO RS RU RW SA SB SC SD SE SG SH SI SJ SK SL SM SN SO SR SS ST SV SX SY SZ TC TD TF TG TH TJ TK TL TM TN TO TR TT TV TW TZ UA UG UM US UY UZ VA VC VE VG VI VN VU WF WS YE YT ZA ZM ZW'.split(' ').filter(code =>
    !policyGeo.has(code) && countryLabel(code).toLowerCase().includes(query))
    .sort((a, b) => countryLabel(a).localeCompare(countryLabel(b), I18N.locale))
    .map(code => new Option(countryLabel(code), code)));
  geoOptions.selectedIndex = -1;
  geoSelected.replaceChildren(...[...policyGeo].map(code => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'button secondary';
    button.textContent = countryLabel(code) + ' ×';
    button.onclick = () => { policyGeo.delete(code); renderPolicyGeo(); geoSearch.focus(); };
    return button;
  }));
}
geoSearch.addEventListener('input', renderPolicyGeo);
geoSearch.addEventListener('keydown', event => {
  if (event.key === 'Enter') { event.preventDefault(); geoOptions.focus(); }
});
geoOptions.addEventListener('change', () => {
  if (!geoOptions.value) return;
  policyGeo.add(geoOptions.value);
  geoSearch.value = '';
  renderPolicyGeo();
  geoSearch.focus();
});
window.addEventListener('awg-language-change', renderPolicyGeo);

function resetPolicyEditor() {
  editingPolicyId = null;
  for (const control of elements['policy-form'].querySelectorAll('input, select, textarea, button')) control.disabled = false;
  elements['policy-form'].reset();
  policyGeo.clear();
  renderPolicyGeo();
  elements['policy-priority'].value = '100';
  text(elements['policy-create-title'], 'New destination policy');
  text(elements['policy-submit-button'], 'Create policy');
  text(elements['policy-error'], '');
}

function openPolicyEditor(policy = null, upstreams = [], field = 'name') {
  resetPolicyEditor();
  if (policy) {
    editingPolicyId = policy.id;
    text(elements['policy-create-title'], 'Edit destination policy');
    text(elements['policy-submit-button'], 'Save policy');
    elements['policy-name'].value = policy.name;
    elements['policy-priority'].value = String(policy.priority);
    elements['policy-domains'].value = policy.domains.join('\n');
    elements['policy-networks'].value = policy.networks.join('\n');
    for (const code of policy.countries || []) policyGeo.add(code);
    renderPolicyGeo();
    updateRouteSelect(elements['policy-route'], upstreams, routeValue(policy.route));
  }
  elements['policy-create-panel'].showModal();
  elements['policy-' + field].focus();
}

elements['login-form'].addEventListener('submit', async (event) => {
  event.preventDefault();
  text(elements['login-error'], '');
  try {
    await request('/api/session', { method: 'POST', body: JSON.stringify({ password: elements.password.value }) });
    elements.password.value = '';
    showApp();
  } catch (error) { text(elements['login-error'], error.message); }
});

const mobileNavToggle = document.getElementById('mobile-nav-toggle');
const mobileNav = elements['primary-nav'];
const logoutButton = elements['logout-button'];
const headerActions = logoutButton.parentElement;
const narrowHeader = matchMedia('(max-width: 760px)');

function closeMobileNavigation(restoreFocus = false) {
  if (restoreFocus && mobileNavToggle.getAttribute('aria-expanded') === 'true') mobileNavToggle.focus();
  mobileNavToggle.setAttribute('aria-expanded', 'false');
}

function placeLogoutButton() {
  closeMobileNavigation();
  (narrowHeader.matches ? mobileNav : headerActions).append(logoutButton);
}

placeLogoutButton();
narrowHeader.addEventListener('change', placeLogoutButton);
mobileNavToggle.addEventListener('click', () => {
  const open = mobileNavToggle.getAttribute('aria-expanded') === 'false';
  mobileNavToggle.setAttribute('aria-expanded', String(open));
  if (open) mobileNav.querySelector('[aria-current="page"]')?.focus();
});
document.addEventListener('click', event => {
  if (!mobileNav.contains(event.target) && !mobileNavToggle.contains(event.target)) closeMobileNavigation();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') closeMobileNavigation(true);
});
elements['logout-button'].addEventListener('click', async () => {
  try { await request('/api/session', { method: 'DELETE' }); } finally { showLogin(); }
});
for (const item of document.querySelectorAll('.nav-button')) item.addEventListener('click', () => showPage(item.dataset.page));
document.getElementById('overview-refresh').addEventListener('click', refresh);
for (const item of document.querySelectorAll('[data-overview-page]')) {
  item.addEventListener('click', () => {
    showPage(item.dataset.overviewPage);
    const target = document.getElementById(item.dataset.overviewTarget || item.dataset.overviewPage + '-page');
    target?.scrollIntoView({ block: 'start' });
  });
}
elements['new-client-button'].addEventListener('click', openCreate);
elements['empty-create-button'].addEventListener('click', openCreate);
elements['cancel-create-button'].addEventListener('click', () => elements['create-panel'].close());
elements['create-panel'].addEventListener('close', () => text(elements['create-error'], ''));
elements['refresh-button'].addEventListener('click', refresh);
for (const [id, enabled] of [['policies-enable', true], ['policies-disable', false]]) {
  elements[id].addEventListener('click', async () => {
    if ((lastData.routing.policiesEnabled !== false) === enabled) return;
    elements['policies-enable'].disabled = elements['policies-disable'].disabled = true;
    try {
      await request('/api/routing/policies/enabled', { method: 'PUT', body: JSON.stringify({ enabled }) });
      document.getElementById('routing-rules-info').showModal();
      await refresh();
    }
    catch (error) { showMessage(error.message); }
    finally { elements['policies-enable'].disabled = elements['policies-disable'].disabled = false; }
  });
}

elements['reset-statistics-button'].addEventListener('click', async () => {
  if (!await confirmAction('Reset statistics', 'Reset traffic totals and last handshake for ALL clients? This clears the displayed statistics; undo is not available in the panel. Keys, profiles and VPN connections will remain unchanged. Active clients will immediately start accumulating new statistics. Continue?', 'Reset statistics')) return;
  elements['reset-statistics-button'].disabled = true;
  try {
    await request('/api/wireguard/statistics/reset', { method: 'POST', body: JSON.stringify({ confirm: true }) });
    await refresh();
  } catch (error) { showMessage(error.message); }
  finally { elements['reset-statistics-button'].disabled = false; }
});

elements['reset-upstream-statistics'].addEventListener('click', async () => {
  if (!await confirmAction('Reset upstream traffic', 'Reset traffic totals for ALL upstream tunnels? This clears accumulated traffic in the panel and cannot be undone here. Tunnel configurations, connections and handshake times are preserved. Active tunnels immediately start accumulating new traffic. Continue?', 'Reset')) return;
  elements['reset-upstream-statistics'].disabled = true;
  try { await request('/api/routing/upstreams/statistics/reset', { method: 'POST', body: JSON.stringify({ confirm: true }) }); await refresh(); }
  catch (error) { showMessage(error.message); }
  finally { elements['reset-upstream-statistics'].disabled = false; }
});

elements['upstreams-refresh'].addEventListener('click', async () => {
  elements['upstreams-refresh'].disabled = true;
  try { await refresh(); }
  finally { elements['upstreams-refresh'].disabled = false; }
});

let qrTimer = null;
let qrRequest = 0;
function stopQrAnimation() {
  clearInterval(qrTimer);
  qrTimer = null;
  qrRequest++;
  elements['qr-vpn-image'].removeAttribute('src');
  elements['qr-vpn-image'].hidden = true;
}
let qrClient = null;
async function selectQrMode(amnezia) {
  stopQrAnimation();
  elements['qr-conf-panel'].hidden = amnezia;
  elements['qr-amnezia-panel'].hidden = !amnezia;
  elements['qr-image'].removeAttribute('src');
  if (!qrClient) return;
  if (!amnezia) {
    elements['qr-image'].src = `/api/wireguard/client/${qrClient.id}/qrcode.svg`;
    return;
  }
  const requestId = qrRequest;
  text(elements['qr-vpn-status'], 'Loading QR codes…');
  try {
    const { frames } = await request(`/api/wireguard/client/${qrClient.id}/qrcode.amnezia`);
    if (requestId !== qrRequest || !(elements['qr-dialog'].open || (elements['config-dialog'].open && !exportQr.hidden))) return;
    let index = 0;
    const display = () => {
      elements['qr-vpn-image'].src = frames[index];
      elements['qr-vpn-image'].hidden = false;
      text(elements['qr-vpn-status'], 'QR {current} of {total}', { current: index + 1, total: frames.length });
      index = (index + 1) % frames.length;
    };
    display();
    if (frames.length > 1) qrTimer = setInterval(display, 1000);
  } catch (error) {
    if (requestId === qrRequest) text(elements['qr-vpn-status'], error.message);
  }
}
function openClientQr(client) {
  qrClient = client;
  text(elements['qr-title'], 'QR code: {name}', { name: client.name });
  elements['qr-dialog'].showModal();
  selectQrMode(lastData?.guiSettings?.qrFormat === 'amnezia');
}
elements['qr-dialog'].addEventListener('close', stopQrAnimation);
elements['close-qr-button'].addEventListener('click', () => elements['qr-dialog'].close());
elements['qr-dialog'].addEventListener('close', () => { elements['qr-image'].removeAttribute('src'); });
elements['create-form'].addEventListener('submit', async (event) => {
  event.preventDefault();
  text(elements['create-error'], '');
  const submit = elements['create-form'].querySelector('[type="submit"]');
  submit.disabled = true;
  try {
    await request('/api/wireguard/client', { method: 'POST', body: JSON.stringify({ name: elements['client-name'].value, protocol: elements['client-protocol'].value, ...clientModeBody(elements['client-route'].value),
      useRoutingPolicies: !document.getElementById('client-route-policies').disabled && document.getElementById('client-route-policies').value === 'yes' }) });
    elements['client-name'].value = '';
    elements['create-panel'].close();
    await refresh();
  } catch (error) { text(elements['create-error'], error.message); }
  finally { submit.disabled = false; }
});

function suggestedUpstreamName() {
  const upstreams = lastData?.routing.upstreams || [];
  const taken = new Set(upstreams.map(({ name }) => name.toLowerCase()));
  for (let index = upstreams.length + 2; ; index++) {
    const name = index <= 26 ? 'Server ' + String.fromCharCode(64 + index) : 'Server ' + index;
    if (!taken.has(name.toLowerCase())) return name;
  }
}

elements['new-upstream-button'].addEventListener('click', () => {
  if (!importPriority.value) importPriority.value = suggestedImportPriority();
  syncImportPriority();
  elements['upstream-name'].placeholder = suggestedUpstreamName();
  text(elements['upstream-error'], '');
  elements['upstream-create-panel'].showModal();
  elements['upstream-name'].focus();
});
elements['cancel-upstream-button'].addEventListener('click', () => {
  elements['upstream-create-panel'].close();
  text(elements['upstream-error'], '');
});
elements['upstream-create-panel'].addEventListener('close', () => text(elements['upstream-error'], ''));
elements['policy-create-panel'].addEventListener('close', resetPolicyEditor);
const importPriority = document.querySelector('#import-priority');
const importFailover = document.querySelector('#import-failover');
function suggestedImportPriority() {
  const priorities = (lastData?.routing.upstreams || []).map(tunnel => tunnel.failoverPriority ?? 0);
  return Math.min(10000, Math.max(0, ...priorities) + 10);
}
function syncImportPriority() {
  document.querySelector('#import-priority-field').classList.toggle('import-priority-disabled', !importFailover.checked);
  importPriority.disabled = !importFailover.checked;
  importPriority.required = importFailover.checked;
}
function readImportPriority() {
  const match = elements['upstream-config'].value.match(/^\s*#\s*FailoverPriority\s*=\s*(\d+)\s*$/im);
  importPriority.value = match?.[1] || suggestedImportPriority();
  importFailover.checked = Boolean(match);
  syncImportPriority();
}
importFailover.addEventListener('change', syncImportPriority);
elements['upstream-config'].addEventListener('input', readImportPriority);
elements['upstream-form'].addEventListener('reset', () => queueMicrotask(syncImportPriority));
const importFile = elements['upstream-file'];
const importFileName = document.querySelector('#upstream-file-name');
document.querySelector('#upstream-file-pick').addEventListener('click', () => importFile.click());
elements['upstream-form'].addEventListener('reset', () => { importFileName.textContent = ''; });
importFile.addEventListener('change', async () => {
  const file = importFile.files[0];
  importFileName.textContent = '';
  if (!file) return;
  try {
    const config = await file.text();
    if (importFile.files[0] !== file) return;
    elements['upstream-config'].value = config;
    importFileName.textContent = file.name;
    readImportPriority();
    text(elements['upstream-error'], '');
  } catch (error) {
    if (importFile.files[0] === file) text(elements['upstream-error'], error.message);
  }
});
elements['upstream-form'].addEventListener('submit', async (event) => {
  event.preventDefault();
  text(elements['upstream-error'], '');
  const submit = elements['upstream-form'].querySelector('[type="submit"]'); submit.disabled = true;
  try {
    await request('/api/routing/upstreams', {
      method: 'POST',
      body: JSON.stringify({ name: elements['upstream-name'].value.trim() || elements['upstream-name'].placeholder || suggestedUpstreamName(), config: elements['upstream-config'].value,
        failoverPriority: importFailover.checked ? Number(importPriority.value) : null,
        ...(elements['upstream-listen-port'].value ? { listenPort: Number(elements['upstream-listen-port'].value) } : {}) }),
    });
    elements['upstream-form'].reset();
    elements['upstream-create-panel'].close();
    await refresh();
  } catch (error) { text(elements['upstream-error'], error.message); }
  finally { submit.disabled = false; }
});

function updateClientRulesWarning() {
  const policies = document.getElementById('rename-route-policies');
  const warning = document.getElementById('rename-rules-warning');
  const applies = policies.value === 'yes';
  warning.hidden = !originalClientEdit || policies.disabled || applies === originalClientEdit.useRoutingPolicies;
}

for (const [select, hint] of [['client-route', 'client-route-hint'], ['rename-route', 'rename-route-hint']]) {
  elements[select].addEventListener('change', () => {
    updateClientModeHint(elements[select], elements[hint]);
    if (select === 'rename-route') updateClientRulesWarning();
  });
  const policies = document.getElementById(select + '-policies');
  policies.addEventListener('change', () => {
    policies.dataset.preferred = policies.value;
    updateClientModeHint(elements[select], elements[hint]);
    if (select === 'rename-route') updateClientRulesWarning();
  });
}

const diagnosticsDialog = document.getElementById('route-diagnostics');
const diagnosticsExpand = document.getElementById('route-diagnostics-expand');
function setDiagnosticsExpanded(expanded) {
  diagnosticsDialog.classList.toggle('diagnostics-expanded', expanded);
  diagnosticsExpand.setAttribute('aria-pressed', String(expanded));
  text(diagnosticsExpand, expanded ? 'Restore size' : 'Expand');
}
diagnosticsExpand.addEventListener('click', () =>
  setDiagnosticsExpanded(diagnosticsExpand.getAttribute('aria-pressed') !== 'true'));
diagnosticsDialog.addEventListener('close', () => setDiagnosticsExpanded(false));
const diagnosticsStatus = document.getElementById('route-diagnostics-status');
const diagnosticsStart = document.getElementById('route-diagnostics-start');
const diagnosticsStop = document.getElementById('route-diagnostics-stop');
let diagnosticsClient;
let diagnosticsTimer;
let diagnosticsPending = false;

const diagnosticsSearch = document.getElementById('route-diagnostics-search');
const diagnosticsBody = document.getElementById('route-diagnostics-rows');
const diagnosticsDomainOnly = document.getElementById('route-diagnostics-domain-only');
const diagnosticsExit = document.getElementById('route-diagnostics-exit');
const diagnosticsExport = document.getElementById('route-diagnostics-export');
const diagnosticsPause = document.getElementById('route-diagnostics-pause');
let diagnosticsRows = [];
let diagnosticsSnapshot = null;

function diagnosticsDisplayedRows() {
  return diagnosticsSnapshot ?? diagnosticsRows;
}

function setDiagnosticsPaused(paused) {
  diagnosticsSnapshot = paused ? diagnosticsRows : null;
  diagnosticsPause.setAttribute('aria-pressed', String(paused));
  diagnosticsPause.classList.toggle('primary', paused);
  diagnosticsPause.classList.toggle('secondary', !paused);
  text(diagnosticsPause, paused ? 'Resume display' : 'Pause display');
  updateDiagnosticsExitOptions();
  renderDiagnosticsRows();
}

diagnosticsPause.addEventListener('click', () => setDiagnosticsPaused(diagnosticsSnapshot === null));

diagnosticsExport.addEventListener('click', () => {
  if (!diagnosticsRows.length) return;
  const exportedAt = new Date().toISOString();
  const clientName = lastData?.clients.find(client => client.id === diagnosticsClient)?.name || null;
  const entries = diagnosticsRows.map(row => ({
    time: new Date(row.time).toISOString(),
    domain: row.domain ?? null,
    ip: row.ip,
    port: Number(row.port),
    output: row.output,
    tunnel: row.tunnel ?? null,
    actualExit: diagnosticsExitLabel(row.output, row.tunnel),
    reasonCode: row.reason ?? null,
    reason: diagnosticsReasonLabel(row),
    policy: row.policy ?? null,
  }));
  const payload = { schemaVersion: 1, exportedAt, clientName, entries };
  const url = URL.createObjectURL(new Blob([JSON.stringify(payload, null, 2) + '\n'], { type: 'application/json' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = 'route-diagnostics-' + exportedAt.replace(/[:.]/g, '-') + '.json';
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
});

function diagnosticsExitLabel(output, tunnel) {
  return output === 'direct' ? directRouteLabel()
    : tunnel || t(output === 'blocked' ? 'Blocked' : 'Unknown');
}

function updateDiagnosticsExitOptions() {
  const selected = diagnosticsExit.value;
  const names = new Set([
    ...(lastData?.routing.upstreams || []).map(tunnel => tunnel.name),
    ...diagnosticsDisplayedRows().map(row => row.tunnel).filter(Boolean)
  ]);
  const options = [
    new Option(t('All exits'), ''),
    ...['direct', 'blocked', 'unknown'].map(output => new Option(diagnosticsExitLabel(output), output)),
    ...[...names].map(name => new Option(name, 'tunnel:' + name))
  ];
  diagnosticsExit.replaceChildren(...options);
  if (options.some(option => option.value === selected)) diagnosticsExit.value = selected;
}

function diagnosticsReasonLabel(row) {
  const reasons = ['Reason not recorded', 'Client blocked', 'Pinned tunnel', 'Direct client mode',
    'System direct route', 'Automatic failover', 'Fixed route'];
  return row.policy ? t('Rule: {name}', { name: row.policy }) : t(reasons[row.reason] || reasons[0]);
}

function renderDiagnosticsRows() {
  const query = diagnosticsSearch.value.trim().toLocaleLowerCase(I18N.locale);
  const exit = diagnosticsExit.value;
  const domainOnly = diagnosticsDomainOnly.checked;
  const loaded = diagnosticsDisplayedRows();
  const rows = [...loaded].reverse().flatMap(row => {
    if (domainOnly && !row.domain) return [];
    const key = row.output === 'tunnel' ? 'tunnel:' + row.tunnel : row.output;
    if (exit && key !== exit) return [];
    const time = new Date(row.time).toLocaleTimeString(I18N.locale);
    const destination = row.ip + ':' + row.port;
    const route = diagnosticsExitLabel(row.output, row.tunnel);
    const reason = diagnosticsReasonLabel(row);
    if (![time, destination, row.domain || '', route, reason].some(value => value.toLocaleLowerCase(I18N.locale).includes(query))) return [];
    const tr = document.createElement('tr');
    const target = cell('Domain', row.domain || '—');
    if (row.domain && /^[a-z0-9-]+(?:\.[a-z0-9-]+)+$/i.test(row.domain)) {
      const link = document.createElement('a');
      link.href = 'https://' + row.domain + '/';
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.textContent = row.domain;
      target.replaceChildren(link);
    }
    tr.append(cell('Time', time), cell('IP:port', destination), target, cell('Actual exit', route), cell('Reason', reason));
    return [tr];
  });
  const filtered = Boolean(query || exit || domainOnly);
  const named = loaded.filter(row => row.domain).length;
  document.getElementById('route-diagnostics-count').textContent =
    t('Loaded {total} · with domain {named} · without domain {unnamed}', { total: loaded.length, named, unnamed: loaded.length - named })
    + (filtered ? t(' · Matches {matches}', { matches: rows.length }) : '');
  if (filtered && !rows.length) {
    const row = document.createElement('tr');
    const message = cell('', t('No matching connections'));
    message.colSpan = 5;
    row.append(message);
    rows.push(row);
  }
  diagnosticsBody.replaceChildren(...rows);
}

diagnosticsSearch.addEventListener('input', renderDiagnosticsRows);
diagnosticsDomainOnly.addEventListener('change', renderDiagnosticsRows);
diagnosticsExit.addEventListener('change', renderDiagnosticsRows);

async function refreshDiagnostics(method = 'GET') {
  if (diagnosticsPending) {
    if (method !== 'GET' && diagnosticsDialog.open) setTimeout(() => refreshDiagnostics(method), 150);
    return;
  }
  diagnosticsPending = true;
  try {
    const data = await request(`/api/wireguard/client/${diagnosticsClient}/route-diagnostics`, { method });
    const expiry = new Date(data.expires).toLocaleTimeString(I18N.locale);
    text(diagnosticsStatus, data.error ? 'Could not read connection data.'
      : data.active ? 'Recording until {time}' : data.expires ? 'Results available until {time}' : '', { time: expiry });
    diagnosticsStart.disabled = data.active;
    diagnosticsStop.disabled = !data.active;
    diagnosticsRows = data.rows;
    diagnosticsExport.disabled = diagnosticsRows.length === 0;
    if (diagnosticsSnapshot === null || method === 'PATCH' || method === 'POST' || !data.expires) {
      if (diagnosticsSnapshot !== null) diagnosticsSnapshot = diagnosticsRows;
      updateDiagnosticsExitOptions();
      renderDiagnosticsRows();
    }
  } catch (error) {
    text(diagnosticsStatus, error.message);
  } finally {
    diagnosticsPending = false;
  }
}

document.getElementById('rename-diagnostics').addEventListener('click', () => {
  diagnosticsClient = renamingClientId;
  diagnosticsSearch.value = '';
  diagnosticsDomainOnly.checked = false;
  diagnosticsExit.value = '';
  diagnosticsRows = [];
  diagnosticsExport.disabled = true;
  setDiagnosticsPaused(false);
  diagnosticsDialog.showModal();
  refreshDiagnostics();
  diagnosticsTimer = setInterval(refreshDiagnostics, 2000);
});
diagnosticsDialog.addEventListener('close', () => {
  clearInterval(diagnosticsTimer);
  diagnosticsRows = [];
  diagnosticsSnapshot = null;
  diagnosticsBody.replaceChildren();
});
diagnosticsStart.addEventListener('click', () => refreshDiagnostics('POST'));
document.getElementById('route-diagnostics-clear').addEventListener('click', () => refreshDiagnostics('PATCH'));
diagnosticsStop.addEventListener('click', () => refreshDiagnostics('DELETE'));

document.getElementById('rename-connection').addEventListener('click', () => {
  const client = lastData?.clients.find(item => item.id === renamingClientId);
  if (client) openPeerConnection(client);
});
elements['close-rename'].addEventListener('click', () => elements['rename-dialog'].close());
elements['rename-dialog'].addEventListener('close', () => { renamingClientId = null; });
elements['rename-form'].addEventListener('submit', async (event) => {
  event.preventDefault();
  if (!renamingClientId || elements['rename-save'].disabled) return;
  const name = elements['rename-name'].value.trim();
  const addressOctet = document.querySelector('#rename-address-octet').valueAsNumber;
  const route = elements['rename-route'].value;
  const payload = {};
  if (name !== originalClientEdit.name) payload.name = name;
  if (addressOctet !== originalClientEdit.addressOctet) payload.addressOctet = addressOctet;
  if (route !== originalClientEdit.route) Object.assign(payload, clientModeBody(route));
  const useRoutingPolicies = route.startsWith('upstream:') && document.getElementById('rename-route-policies').value === 'yes';
  if (useRoutingPolicies !== originalClientEdit.useRoutingPolicies) payload.useRoutingPolicies = useRoutingPolicies;
  const access = document.getElementById('rename-panel-access').checked;
  if (access !== originalClientEdit.panelAccess) payload.panelAccess = access;
  const dnsFilter = document.getElementById('rename-dns-filter').value;
  if (!document.getElementById('rename-dns-field').hidden && dnsFilter !== originalClientEdit.dnsFilter) payload.dnsFilter = dnsFilter;
  const locksCurrent = payload.panelAccess === false && lastData?.status.panelClientId === renamingClientId;
  if (!Object.keys(payload).length) {
    elements['rename-dialog'].close();
    return;
  }
  elements['rename-save'].disabled = true;
  text(elements['rename-error'], '');
  try {
    if (locksCurrent && !await confirmAction('Revoke panel access',
      'This VPN profile is used to open the panel. Saving will close access through this profile. Use the SSH tunnel to sign in again.',
      'Revoke panel access')) return;
    await request(`/api/wireguard/client/${renamingClientId}`, { method: 'PUT', body: JSON.stringify(payload) });
    elements['rename-dialog'].close();
    if (locksCurrent) {
      clearInterval(refreshTimer);
      showMessage('Panel access revoked. Sign in through the SSH tunnel.');
    } else await refresh();
  } catch (error) { text(elements['rename-error'], error.message); }
  finally { elements['rename-save'].disabled = false; }
});

elements['config-copy'].addEventListener('click', async () => {
  const value = elements['config-text'].value;
  if (!value || elements['config-copy'].hidden) return;
  text(elements['config-error'], '');
  try {
    let copied = false;
    if (navigator.clipboard?.writeText) {
      try { await navigator.clipboard.writeText(value); copied = true; } catch (_) { /* HTTP/browser fallback below. */ }
    }
    if (!copied) {
      const input = document.createElement('textarea');
      input.value = value; input.className = 'clipboard-helper';
      elements['config-dialog'].append(input);
      try { input.focus(); input.select(); copied = document.execCommand('copy'); }
      finally { input.remove(); elements['config-copy'].focus(); }
    }
    if (!copied) throw new Error('copy failed');
    if (elements['config-dialog'].open) text(elements['config-copy'], 'Copied');
  } catch (_) { text(elements['config-error'], 'Could not copy. Select and copy the text manually.'); }
});

elements['close-config-button'].addEventListener('click', () => elements['config-dialog'].close());
elements['config-dialog'].addEventListener('close', () => {
  if (exportClient) {
    exportClient = null;
    exportMode.hidden = true;
    elements['config-dialog'].classList.remove('export-dialog');
    exportQr.hidden = true;
    stopQrAnimation();
    elements['qr-image'].removeAttribute('src');
    elements['qr-dialog'].append(qrContent);
  }
  configViewController?.abort();
  configViewController = null;
  elements['config-vpn-text'].textContent = '';
  elements['config-vpn-text'].hidden = true;
  elements['config-copy'].hidden = true;
  text(elements['config-copy'], 'Copy');
  elements['config-download'].hidden = true;
  elements['config-download'].removeAttribute('href');
  elements['config-text'].value = '';
  elements['config-text'].hidden = true;
  elements['config-loading'].hidden = true;
  text(elements['config-error'], '');
});

elements['close-peer-connection'].addEventListener('click', () => elements['peer-connection-dialog'].close());
elements['peer-connection-enabled'].addEventListener('change', updatePeerConnectionFields);
elements['peer-connection-dialog'].addEventListener('close', () => { editingPeerId = null; });
elements['peer-connection-form'].addEventListener('submit', async (event) => {
  event.preventDefault();
  text(elements['peer-connection-error'], '');
  try {
    const reverseInitiation = elements['peer-connection-enabled'].checked ? {
      endpoint: elements['peer-connection-endpoint'].value.trim(),
      persistentKeepalive: Number(elements['peer-connection-keepalive'].value),
    } : null;
    await request(`/api/wireguard/client/${editingPeerId}/connection`, { method: 'PUT', body: JSON.stringify({ reverseInitiation }) });
    elements['peer-connection-dialog'].close();
    await refresh();
  } catch (error) { text(elements['peer-connection-error'], error.message); }
});

elements['new-policy-button'].addEventListener('click', () => openPolicyEditor());
elements['cancel-policy-button'].addEventListener('click', () => {
  elements['policy-create-panel'].close();
  resetPolicyEditor();
});
elements['policy-form'].addEventListener('submit', async (event) => {
  event.preventDefault();
  text(elements['policy-error'], '');
  const submit = elements['policy-form'].querySelector('[type="submit"]'); submit.disabled = true;
  try {
    await request(editingPolicyId ? `/api/routing/policies/${editingPolicyId}` : '/api/routing/policies', {
      method: editingPolicyId ? 'PUT' : 'POST',
      body: JSON.stringify({
        name: elements['policy-name'].value,
        priority: Number(elements['policy-priority'].value),
        route: routeFromValue(elements['policy-route'].value),
        domains: listValues(elements['policy-domains'].value),
        networks: listValues(elements['policy-networks'].value),
        countries: [...policyGeo],
      }),
    });
    elements['policy-create-panel'].close();
    resetPolicyEditor();
    await refresh();
  } catch (error) { text(elements['policy-error'], error.message); }
  finally { submit.disabled = false; }
});

const routeControl = id => document.getElementById(id);
let routeMode = 'fixed';
let routeSaving = false;
function routeFact(id, label, value, tone = '') {
  const strong = document.createElement('strong');
  strong.className = tone;
  strong.textContent = value;
  routeControl(id).replaceChildren(t(label, { name: '' }), strong);
}
function renderRouteMode(routing) {
  const saved = routing.failover.config.enabled ? 'automatic' : 'fixed';
  routeMode = saved;
  for (const mode of ['fixed', 'automatic']) {
    const button = routeControl('mode-' + mode);
    button.classList.toggle('primary', mode === routeMode);
    button.classList.toggle('secondary', mode !== routeMode);
    button.setAttribute('aria-pressed', String(mode === routeMode));
    button.disabled = routeSaving;
  }
  routeControl('route-fixed').hidden = routeMode !== 'fixed';
  routeControl('route-automatic').hidden = routeMode !== 'automatic';
  elements['default-route'].disabled = routeMode !== 'fixed' || routeSaving;
  routeControl('save-fixed-route').disabled = routeSaving || !defaultRouteDirty;
  routeControl('route-draft').hidden = !defaultRouteDirty;
  const eligible = routing.upstreams.filter(u => u.enabled && u.failoverPriority != null).sort((a,b) => a.failoverPriority-b.failoverPriority);
  const preferred = eligible[0];
  routeFact('route-preferred', 'Preferred: {name}', preferred?.name || '—');
  const effective = routing.effectiveDefaultRoute;
  const current = effective?.type === 'upstream' && routing.upstreams.find(u => u.id === effective.upstreamId);
  const showBackup = saved === 'automatic' && preferred && current && current.id !== preferred.id &&
    ['unavailable', 'unhealthy'].includes(routing.failover.health[preferred.id]?.status);
  routeControl('route-in-use').hidden = !showBackup;
  if (showBackup) {
    const unavailable = document.createElement('span');
    unavailable.className = 'upstream-failover-off';
    unavailable.textContent = ' — ' + (I18N.language === 'ru' ? t('Preferred tunnel unavailable') : 'unavailable');
    routeControl('route-preferred').append(unavailable);
    routeFact('route-in-use', 'In use: {name}', current.name, 'upstream-failover-on');
  }
  const duplicates = eligible.some((u, i) => i > 0 && u.failoverPriority === eligible[i - 1].failoverPriority);
  routeControl('route-duplicate').hidden = !duplicates;
  const autoReturn = routing.failover.config.autoFailback;
  routeFact('route-return', 'Automatic return: {name}', (I18N.language === 'ru' ? t(autoReturn ? 'Auto-return enabled' : 'Auto-return disabled') : autoReturn ? 'Enabled' : 'Disabled'), autoReturn ? 'upstream-failover-on' : 'upstream-failover-off');
  routeControl('fixed-priority-note').hidden = saved !== 'fixed';
  routeControl('upstream-rows').closest('table').classList.toggle('fixed-route-table', saved === 'fixed');

}
async function saveRouteMode(mode, route) {
  if (routeSaving || !lastData) return;
  routeSaving = true;
  renderRouteMode(lastData.routing);
  text(elements['default-route-error'], '');
  try {
    await request('/api/routing/mode', {
      method: 'PUT', body: JSON.stringify({ mode, route }),
    });
    defaultRouteDirty = false;
    await refresh();
  } catch (error) { text(elements['default-route-error'], error.message); }
  finally {
    routeSaving = false;
    renderRouteMode(lastData.routing);
  }
}
for (const mode of ['fixed','automatic']) routeControl('mode-'+mode).addEventListener('click', async () => {
  if (!lastData || mode === routeMode || routeSaving) return;
  const fixed = mode === 'fixed';
  if (!fixed && lastData.routing.upstreams.filter(tunnel => tunnel.enabled && tunnel.failoverPriority != null).length < 2) {
    text(elements['default-route-error'], 'Enable at least two tunnels with priorities');
    return;
  }
  if (await confirmAction('Change operating mode', fixed
    ? 'Switch to the saved fixed route? Automatic failover will stop. Active connections may need to reconnect.'
    : 'Enable automatic failover? The default route will be selected by tunnel priority and availability. Active connections may need to reconnect.',
  'Change mode')) await saveRouteMode(mode, lastData.routing.defaultRoute);
});
elements['default-route'].addEventListener('change', () => {
  defaultRouteDirty = elements['default-route'].value !== routeValue(lastData.routing.defaultRoute);
  renderRouteMode(lastData.routing);
});
routeControl('open-failover').addEventListener('click', () => elements['failover-settings'].showModal());
routeControl('close-failover').addEventListener('click', () => elements['failover-settings'].close());
elements['default-route-form'].addEventListener('submit', (event) => {
  event.preventDefault();
  if (routeMode === 'fixed' && defaultRouteDirty) saveRouteMode('fixed', routeFromValue(elements['default-route'].value));
});

const settingsDirty = { server: false, dns: false, qr: false, webPort: false, adGuard: false };
let dnsDraft = [];
let dnsTestResults = null;
let dnsTesting = false;
let dnsCheckedOnOpen = false;
function testDnsOnFirstOpen() {
  if (dnsCheckedOnOpen || !dnsDraft.length || elements['settings-page'].hidden || elements['dns-test'].disabled) return;
  dnsCheckedOnOpen = true;
  elements['dns-test'].click();
}
function renderDnsTestResults() {
  for (const row of elements['dns-settings-rows'].children) {
    const address = row.querySelector('input').value.trim();
    const result = dnsTestResults?.find(result => result.address === address);
    const status = row.querySelector('.dns-check-status');
    status.textContent = dnsTesting ? t('Testing…') : result ? (result.success ? t('{ms} ms', { ms: result.milliseconds }) : t('No response')) : '—';
    status.classList.toggle('form-error', result?.success === false && !dnsTesting);
  }
}
function validDnsAddress(address) {
  const parts = address.split('.');
  return parts.length === 4 && parts.every(part => /^(0|[1-9][0-9]{0,2})$/.test(part) && Number(part) <= 255) && !/^(0|127|22[4-9]|2[3-5][0-9])\./.test(address);
}
function validateDnsDraft() {
  const counts = new Map(); dnsDraft.forEach(address => counts.set(address, (counts.get(address) || 0) + 1));
  let valid = dnsDraft.length > 0;
  const selfAddresses = Object.values(lastData?.status.addresses || {}).map(address => address.split('/')[0]);
  [...elements['dns-settings-rows'].querySelectorAll('input')].forEach((input, index) => {
    const address = dnsDraft[index];
    const error = !validDnsAddress(address) ? 'Enter a valid IPv4 address (four numbers from 0 to 255).' : counts.get(address) > 1 ? 'DNS addresses must be unique.' : selfAddresses.includes(address) ? 'DNS server cannot point to this VPN DNS proxy' : '';
    input.setCustomValidity(error ? t(error) : ''); input.setAttribute('aria-invalid', String(Boolean(error))); input.title = error ? t(error) : '';
    if (error) valid = false;
  });
  elements['dns-settings-form'].querySelector('[type="submit"]').disabled = !valid;
  elements['dns-test'].disabled = !valid || dnsTesting;
  return valid;
}
window.addEventListener('awg-language-change', () => { renderDnsDraft(); renderDnsTestResults(); updateAdGuardFields(); });
function renderDnsDraft() {
  const rows = elements['dns-settings-rows']; rows.replaceChildren();
  dnsDraft.forEach((address, index) => {
    const row = document.createElement('tr');
    const priority = document.createElement('td'); priority.textContent = `${index + 1} — ${t(index === 0 ? 'Primary' : 'Backup')}`;
    const addressCell = document.createElement('td');
    const input = document.createElement('input'); input.value = address; input.required = true; input.spellcheck = false; input.inputMode = 'decimal'; input.autocomplete = 'off'; input.maxLength = 15; input.placeholder = '0.0.0.0'; input.pattern = '(?:[0-9]{1,3}\\.){3}[0-9]{1,3}'; input.setAttribute('aria-label', t('IPv4 address'));
    input.addEventListener('beforeinput', event => {
      if (event.inputType !== 'insertText' || !event.data || event.data.length > 1) return;
      event.preventDefault();
      if (!/^[0-9.]$/.test(event.data)) return;
      const start = input.selectionStart, end = input.selectionEnd;
      const prefix = input.value.slice(0, start), suffix = input.value.slice(end);
      if (event.data === '.' && prefix.endsWith('.')) return;
      const candidate = prefix + event.data + suffix;
      const parts = candidate.split('.');
      if (parts.length > 4 || parts.some(part => part && (!/^[0-9]{1,3}$/.test(part) || Number(part) > 255 || (part.length > 1 && part.startsWith('0'))))) return;
      if (event.data === '.' && (!prefix || prefix.endsWith('.'))) return;
      input.setRangeText(event.data, start, end, 'end');
      const caret = input.selectionStart, left = input.value.slice(0, caret), right = input.value.slice(caret);
      const current = left.split('.').pop();
      if (event.data !== '.' && left.split('.').length < 4 && (current.length === 3 || Number(current) > 25 || current === '0')) {
        if (right.startsWith('.')) input.setSelectionRange(caret + 1, caret + 1);
        else if (!right) input.setRangeText('.', caret, caret, 'end');
      }
      input.dispatchEvent(new Event('input', { bubbles: true }));
    });
    input.addEventListener('input', () => { dnsDraft[index] = input.value.trim(); settingsDirty.dns = true; validateDnsDraft(); renderDnsTestResults(); }); addressCell.append(input);
    const actions = document.createElement('td'); const group = document.createElement('div'); group.className = 'row-actions';
    for (const [label, offset] of [['Move up', -1], ['Move down', 1]]) {
      const control = button(label, 'secondary', () => { const target = index + offset; [dnsDraft[index], dnsDraft[target]] = [dnsDraft[target], dnsDraft[index]]; settingsDirty.dns = true; renderDnsDraft(); });
      control.disabled = index + offset < 0 || index + offset >= dnsDraft.length; group.append(control);
    }
    const remove = button('Remove', 'danger', () => { dnsDraft.splice(index, 1); settingsDirty.dns = true; renderDnsDraft(); }); remove.disabled = dnsDraft.length === 1; group.append(remove); actions.append(group);
    const status = document.createElement('td'); status.className = 'dns-check-status numeric';
    row.append(priority, addressCell, status, actions); rows.append(row);
  });
  elements['dns-add'].disabled = dnsDraft.length >= 8;
  validateDnsDraft(); renderDnsTestResults();
}
const settingsControl = name => document.getElementById('settings-' + name);
const adGuardEnabledControl = settingsControl('adguard-enabled');
const adGuardToggle = document.getElementById('adguard-integration-toggle');
const adGuardModeControl = settingsControl('adguard-mode');
const adGuardCheckButton = document.getElementById('adguard-check-again');
const adGuardLocalOption = adGuardModeControl.querySelector('option[value="local"]');
let adGuardAvailable;
let adGuardCheckedAt = 0;
let adGuardChecking = false;

async function checkLocalAdGuard() {
  if (adGuardChecking) return;
  adGuardChecking = true;
  updateAdGuardFields();
  try {
    const result = await request('/api/settings/adguard/check', { method: 'POST' });
    adGuardAvailable = result.available === true;
  } catch (_) {
    adGuardAvailable = false;
  } finally {
    adGuardCheckedAt = Date.now();
    adGuardChecking = false;
    updateAdGuardFields();
    renderOverviewDns();
  }
}
adGuardCheckButton.addEventListener('click', checkLocalAdGuard);

const defaultDnsControl = settingsControl('adguard-client-default');
let adGuardSaving = false;
const savedAdGuard = () => lastData?.guiSettings?.adGuard ?? {
  enabled: Boolean(lastData?.status.adGuardLocalAvailable), mode: 'local',
  defaultForClients: false, localPort: 3000, externalHost: '', externalPort: null,
};
const adGuardMessage = document.getElementById('adguard-settings-message');

async function saveAdGuard(changes, integrationChange = false, confirmDns = false) {
  if (adGuardSaving || !lastData || !Object.keys(changes).length) return;
  adGuardSaving = true;
  adGuardToggle.disabled = true;
  defaultDnsControl.disabled = true;
  try {
    const saved = savedAdGuard();
    const config = { ...saved, ...changes };
    if (config.enabled && config.mode === 'local' && config.localPort !== saved.localPort &&
      !await confirmAction('Change AdGuard Home web port', 'The AdGuard Home link over VPN will use port {port}.', 'Save', { port: config.localPort })) return;
    const affected = lastData.clients.filter(client => client.enabled &&
      Boolean(config.enabled && config.mode === 'local' &&
        (client.dnsFilter === 'adguard' || (config.defaultForClients && client.dnsFilter === 'default'))) !== client.dnsFilterActive);
    if (integrationChange || confirmDns || affected.length) {
      const title = integrationChange ? (config.enabled ? 'Enable AdGuard Home?' : 'Disable AdGuard Home?') : 'Change DNS filtering';
      const count = affected.length;
      const few = count % 10 >= 2 && count % 10 <= 4 && (count % 100 < 12 || count % 100 > 14);
      let message = 'No VPN profiles will change DNS mode.';
      if (count === 1) message = 'The change affects one VPN profile: {names}.';
      else if (count) message = few ? 'The change affects {count} VPN profiles: {names}.' : 'VPN profiles affected ({count}): {names}.';
      const accept = integrationChange ? (config.enabled ? 'Enable' : 'Disable') : 'Save';
      if (!await confirmAction(title, message, accept, { count: affected.length, names: affected.map(client => client.name).join(', ') })) return;
    }
    const updated = await request('/api/settings', { method: 'PUT', body: JSON.stringify({ adGuard: changes }) });
    lastData.guiSettings = updated;
    settingsDirty.adGuard = false;
    text(adGuardMessage, '');
    await refresh();
  } catch (error) {
    text(adGuardMessage, error.message);
  } finally {
    adGuardSaving = false;
    adGuardToggle.disabled = false;
    defaultDnsControl.disabled = false;
    adGuardEnabledControl.checked = savedAdGuard().enabled;
    updateAdGuardFields();
  }
}

adGuardToggle.addEventListener('click', () => {
  const saved = savedAdGuard();
  saveAdGuard({ enabled: !saved.enabled }, true);
});
function updateAdGuardFields() {
  const enabled = adGuardEnabledControl.checked;
  adGuardToggle.classList.toggle('primary', enabled);
  adGuardToggle.classList.toggle('secondary', !enabled);
  adGuardToggle.setAttribute('aria-pressed', String(enabled));
  text(adGuardToggle, enabled ? 'Disable AdGuard Home' : 'Use AdGuard Home');
  const savedLocal = savedAdGuard().mode === 'local' &&
    (Boolean(lastData?.guiSettings?.adGuard) || Boolean(lastData?.status.adGuardLocalAvailable));
  const available = adGuardAvailable === true;
  adGuardLocalOption.disabled = !available && !savedLocal;
  adGuardLocalOption.hidden = adGuardLocalOption.disabled;
  if (adGuardLocalOption.disabled && adGuardModeControl.value === 'local') adGuardModeControl.value = 'external';
  const local = adGuardModeControl.value === 'local';
  settingsControl('adguard-options').hidden = !enabled;
  document.getElementById('adguard-client-default-field').hidden = !enabled || !local;
  document.querySelector('.dns-config-grid').classList.toggle('has-adguard', enabled);
  const availability = document.getElementById('adguard-dns-availability');
  availability.hidden = !local && !adGuardChecking;
  availability.classList.toggle('failed', !available && !adGuardChecking);
  availability.classList.toggle('warning', adGuardChecking);
  text(document.getElementById('adguard-dns-availability-label'), adGuardChecking ? 'Checking AdGuard Home…' : available ? 'Available' : 'Unavailable');
  adGuardCheckButton.hidden = available;
  adGuardCheckButton.disabled = adGuardChecking;
  document.getElementById('adguard-external-note').hidden = local;
  settingsControl('adguard-local').hidden = !local;
  settingsControl('adguard-external').hidden = local;
  for (const [name, visible] of [['adguard-local-port', local], ['adguard-host', !local], ['adguard-external-port', !local]]) {
    settingsControl(name).disabled = !enabled || !visible;
  }
  settingsControl('adguard-host').required = enabled && !local;
  settingsControl('adguard-local-port').required = enabled && local;
}

for (const [id, key, read] of [
  ['web-port-settings-form', 'webPort', () => ({ panelWebPort: settingsControl('panel-port').valueAsNumber })],
  ['adguard-settings-form', 'adGuard', () => ({ adGuard: {
    mode: adGuardModeControl.value,
    defaultForClients: defaultDnsControl.value === 'adguard',
    localPort: adGuardModeControl.value === 'local' ? settingsControl('adguard-local-port').valueAsNumber : savedAdGuard().localPort,
    externalHost: settingsControl('adguard-host').value.trim(),
    externalPort: settingsControl('adguard-external-port').valueAsNumber || null,
  } })],
]) {
  const form = document.getElementById(id);
  const message = form.querySelector('[role="status"]');
  const markDirty = event => {
    if (event.target === adGuardEnabledControl) return;
    settingsDirty[key] = true;
    updateAdGuardFields();
  };
  form.addEventListener('input', markDirty);
  form.addEventListener('change', markDirty);
  form.addEventListener('submit', async event => {
    event.preventDefault();
    const button = form.querySelector('[type="submit"]');
    button.disabled = true;
    try {
      const body = read();
      if (key === 'webPort') {
        if (!lastData?.status.panelPortApplyEnabled) {
          text(message, 'Automatic port changes are unavailable');
          return;
        }
        const port = body.panelWebPort;
        if (port === lastData.status.panelWebPortActive) return;
        const url = new URL(location.href);
        url.port = String(port);
        if (!await confirmAction('Change web panel port',
          'Applying the new port recreates the VPN container and briefly interrupts VPN connections. Then open the panel at {url}. If using an SSH tunnel, update its port forwarding.',
          'Apply new port', { url: url.href, portLink: url.href })) return;
        await request('/api/settings/panel-port', { method: 'POST', body: JSON.stringify({ port, confirm: true }) });
        renderPortLink(message, t('Port change queued. Open {url} after the VPN reconnects.', { url: url.href }), url.href);
        return;
      }
      const saved = savedAdGuard();
      const changes = Object.fromEntries(Object.entries(body.adGuard).filter(([field, value]) => value !== saved[field]));
      await saveAdGuard(changes, false, Object.hasOwn(changes, 'defaultForClients'));
    } catch (error) {
      text(message, error.message);
    } finally { button.disabled = false; }
  });
}

function renderGuiSettings(value) {
  if (!value) return;
  const status = lastData?.status;
  const activePort = status?.panelWebPortActive || 51821;
  if (!settingsDirty.webPort) settingsControl('panel-port').value = activePort;
  if (!settingsDirty.adGuard) {
    const config = value.adGuard;
    adGuardEnabledControl.checked = config?.enabled ?? Boolean(status?.adGuardLocalAvailable);
    defaultDnsControl.value = config?.defaultForClients ? 'adguard' : 'standard';
    adGuardModeControl.value = config?.mode || 'local';
    settingsControl('adguard-local-port').value = config?.localPort || 3000;
    settingsControl('adguard-host').value = config?.externalHost || '';
    settingsControl('adguard-external-port').value = config?.externalPort || '';
    updateAdGuardFields();
  }
  if (!settingsDirty.server) {
    elements['settings-server-name'].value = value.serverName;
    elements['settings-panel-name'].value = value.panelName || '';
  }
  if (!settingsDirty.qr) elements['settings-qr-format'].value = value.qrFormat;
  if (!settingsDirty.dns && document.activeElement?.closest('#dns-settings-form') === null) {
    dnsDraft = [...value.dnsUpstreams]; renderDnsDraft();
  }
  testDnsOnFirstOpen();
}
for (const [form, key] of [['server-settings-form','server'], ['dns-settings-form','dns'], ['qr-settings-form','qr']]) {
  elements[form].addEventListener('input', () => { settingsDirty[key] = true; });
  elements[form].addEventListener('change', () => { settingsDirty[key] = true; });
  elements[form].addEventListener('submit', async event => {
    event.preventDefault();
    if (key === 'dns' && !validateDnsDraft()) return;
    const message = elements[`${key === 'server' ? 'server' : key}-settings-message`];
    const body = key === 'server' ? { serverName: elements['settings-server-name'].value, panelName: elements['settings-panel-name'].value } : key === 'dns' ? { dnsUpstreams: dnsDraft } : { qrFormat: elements['settings-qr-format'].value };
    const submit = elements[form].querySelector('[type="submit"]'); submit.disabled = true;
    try {
      await request('/api/settings', { method: 'PUT', body: JSON.stringify(body) });
      settingsDirty[key] = false; text(message, 'Settings saved.'); await refresh();
    } catch(error) { text(message, error.message); }
    finally { submit.disabled = false; if (key === 'dns') validateDnsDraft(); }
  });
}
elements['dns-add'].addEventListener('click', () => { if (dnsDraft.length < 8) { dnsDraft.push(''); settingsDirty.dns = true; renderDnsDraft(); elements['dns-settings-rows'].lastElementChild.querySelector('input').focus(); } });
elements['dns-test'].addEventListener('click', async () => {
  if (dnsTesting || !validateDnsDraft()) return;
  dnsTestResults = null; dnsTesting = true; renderDnsTestResults(); elements['dns-test'].disabled = true; text(elements['dns-settings-message'], '');
  try {
    const { results } = await request('/api/settings/dns/test', { method: 'POST', body: JSON.stringify({ servers: dnsDraft }) });
    dnsTestResults = results; renderDnsTestResults();
  } catch(error) { text(elements['dns-settings-message'], error.message); }
  finally { dnsTesting = false; renderDnsTestResults(); validateDnsDraft(); }
});
elements['failover-form'].addEventListener('input', () => { failoverFormDirty = true; });
elements['failover-form'].addEventListener('change', () => { failoverFormDirty = true; });
elements['failover-form'].addEventListener('submit', async (event) => {
  event.preventDefault();
  text(elements['failover-error'], '');
  try {
    await request('/api/routing/failover', {
      method: 'PUT', body: JSON.stringify({
        intervalSeconds: Number(elements['failover-interval'].value),
        timeoutSeconds: Number(elements['failover-timeout'].value),
        failureThreshold: Number(elements['failover-failures'].value),
        recoveryThreshold: Number(elements['failover-recovery'].value),
        autoFailback: elements['failover-auto-return'].checked,
        targets: elements['failover-targets'].value.split('\n').map((item) => item.trim()).filter(Boolean),
      }),
    });
    failoverFormDirty = false;
    elements['failover-settings'].close();
    showMessage('Settings saved.');
    await refresh();
  } catch (error) { text(elements['failover-error'], error.message); }
});
elements['failover-return'].addEventListener('click', async () => {
  try { await request('/api/routing/failover/preferred', { method: 'POST' }); await refresh(); }
  catch (error) { showMessage(error.message); }
});

request('/api/session')
  .then((session) => session.authenticated ? showApp() : showLogin())
  .catch(() => showLogin());

document.querySelector('#about-awg-check').addEventListener('click', async (event) => {
  const button = event.currentTarget;
  const result = document.querySelector('#about-awg-result');
  button.disabled = true;
  result.hidden = false;
  result.classList.remove('upstream-failover-on');
  text(result, 'Checking for updates…');
  try {
    const info = await request('/api/about/amneziawg-update');
    result.classList.toggle('upstream-failover-on', info.updateAvailable === true);
    text(result, info.updateAvailable ? 'Update available: {version}' : 'AmneziaWG is up to date.', { version: info.latest });
  } catch (_) {
    text(result, 'Unable to check AmneziaWG updates');
  } finally { button.disabled = false; }
});

const geoEl = name => document.getElementById('geoip-' + name);
const geoText = (ru, en) => I18N.language === 'ru' ? ru : en;
let geoData, geoBusy = false, geoScheduleDirty = false;
let geoManualAction = null;
let geoStatusInFlight = false, geoPollErrorShown = false;
const geoSnackStack = document.createElement('div');
geoSnackStack.className = 'geoip-snackbar-stack';
document.body.append(geoSnackStack);
function geoCurrentMessage(scope) {
  if (scope === 'ru') return geoText('База России (RU) уже актуальна','Russia (RU) database is already up to date');
  if (scope === 'all') return geoText('База всех стран уже актуальна','All-country database is already up to date');
  return geoText('База уже актуальна','Database is already up to date');
}
function showGeoSnack(message) {
  const snack = document.createElement('div');
  snack.className = 'geoip-snackbar';
  const text = document.createElement('span');
  text.setAttribute('role','status');
  const close = document.createElement('button');
  close.type = 'button';
  close.className = 'button secondary compact';
  close.textContent = '×';
  close.setAttribute('aria-label', geoText('Закрыть сообщение','Dismiss notification'));
  const timer = setTimeout(() => snack.remove(), 10000);
  close.addEventListener('click', () => { clearTimeout(timer); snack.remove(); });
  snack.append(text, close);
  geoSnackStack.append(snack);
  text.textContent = message;
}
function geoFreshness(scope) {
  const local = Date.parse(geoData?.installed?.[scope]);
  const source = Date.parse(geoData?.source?.[scope]?.date);
  if (!Number.isFinite(local) || !Number.isFinite(source)) return null;
  return source > local ? 'update' : 'current';
}
function geoFreshnessBadge(value) {
  return value === 'update' ? stateBadge(geoText('Есть обновление','Update available'), 'warning')
    : stateBadge(geoText('Актуальна','Up to date'), 'running');
}
function overviewGeoCodes(routing) {
  return routing.policiesEnabled === false ? [] : [...new Set(routing.policies
    .filter(policy => policy.enabled).flatMap(policy => policy.countries || []))].sort();
}
function overviewGeoLabel(routing) {
  const codes = overviewGeoCodes(routing);
  return 'GeoIP' + (codes.length ? ' · ' + codes.map(code =>
    code === 'RU' ? geoText('Россия (RU)','Russia (RU)') : code).join(', ') : '');
}
function overviewGeoStatus(routing) {
  const codes = overviewGeoCodes(routing);
  if (!codes.length) return stateBadge(geoText('Не используется','Not used'), 'disabled');
  const results = [...new Set(codes.map(code => code === 'RU' ? 'ru' : 'all'))].map(geoFreshness);
  return geoData?.applyResult === 'error'
    ? stateBadge(geoText('База не применена','Database not applied'), 'warning')
    : results.includes('update') ? geoFreshnessBadge('update')
    : results.every(value => value === 'current') ? geoFreshnessBadge('current')
    : stateBadge(geoText('Нет данных','No data'), 'disabled');
}

function geoLabels() {
  const values = {
    'settings-note': ['IPv4-база стран для правил маршрутизации.', 'IPv4 country database for routing policies.'],
    'auto-label': ['Автообновление', 'Automatic updates'], 'scope-label': ['Что скачивать', 'Download'],
    'day-label': ['День недели', 'Day of week'], 'time-label': ['Время (МСК)', 'Time (Moscow)'],
    save: ['Применить', 'Apply'], 'col-scope': ['Набор', 'Set'], 'col-installed': ['Установлена', 'Installed'],
    'col-source': ['У IPdeny', 'At IPdeny'], 'col-action': ['Действие', 'Action'],
  };
  Object.entries(values).forEach(([id, pair]) => { geoEl(id).textContent = geoText(...pair); });
  const selected = id => geoEl(id).value;
  const scope = selected('scope'), day = selected('day');
  geoEl('scope').replaceChildren(new Option(geoText('Только Россия (RU)', 'Russia only (RU)'), 'ru'),
    new Option(geoText('Все страны', 'All countries'), 'all'));
  const monday = Date.UTC(2026, 0, 5);
  const fmt = new Intl.DateTimeFormat(I18N.locale, { weekday:'long', timeZone:'UTC' });
  geoEl('day').replaceChildren(...Array.from({length:7}, (_, i) => new Option(fmt.format(monday+i*86400000),i)));
  if (scope) geoEl('scope').value = scope;
  if (day) geoEl('day').value = day;
}
function renderGeo() {
  const data = geoData || {};
  const date = value => value ? new Date(value).toLocaleString(I18N.locale,
    {dateStyle:'short',timeStyle:'short',timeZone:'Europe/Moscow'}) + ' ' + geoText('МСК','MSK') : '—';
  const busy = geoBusy || data.result === 'pending';
  geoEl('refresh').textContent = busy ? geoText('Выполняется…','Working…') : geoText('Проверить обновления','Check for updates');
  geoEl('refresh').disabled = busy;
  const notices = {
    check_error: geoText('Не удалось проверить один или оба файла.','Could not check one or both files.'),
    error: geoText('Не удалось обновить базу. Действующие диапазоны сохранены.','Update failed. Active ranges were retained.'),
    apply_error: geoText('База скачана, но не применена.','Database downloaded but not applied.'),
  };
  const checkedAt = data.checkedAt || (data.result === 'checked' ? data.attempt : null);
  geoEl('status').textContent = checkedAt ? geoText('Проверено ', 'Checked ') + date(checkedAt)
    : geoText('Успешных проверок ещё не было', 'No successful checks yet');
  if (notices[data.result]) {
    const notice = document.createElement('div');
    notice.className = ['error','check_error','apply_error'].includes(data.result) ? 'geoip-warning' : 'secondary-value';
    notice.textContent = notices[data.result];
    geoEl('status').append(notice);
  }
  geoEl('sources').replaceChildren(...['ru','all'].map(scope => {
    const info = data.source?.[scope];
    const row = document.createElement('tr');
    const title = document.createElement('th'); title.scope = 'row';
    title.textContent = scope === 'ru' ? geoText('Россия (RU)','Russia (RU)') : geoText('Все страны','All countries');
    if (scope === 'all' && Number.isInteger(data.zones)) {
      const count = document.createElement('span');
      count.className = 'secondary-value';
      const form = new Intl.PluralRules(I18N.locale).select(data.zones);
      count.textContent = ' · ' + data.zones + ' ' + geoText(({one:'зона',few:'зоны'})[form] || 'зон', data.zones === 1 ? 'zone' : 'zones');
      title.append(count);
    }
    row.append(title);
    const installed = row.insertCell();
    installed.textContent = date(data.installed?.[scope]);
    const freshness = geoFreshness(scope);
    if (freshness) {
      installed.classList.add('geoip-installed');
      installed.append(' ', geoData?.applyResult === 'error' && freshness === 'current'
        ? stateBadge(geoText('Не применена','Not applied'), 'warning') : geoFreshnessBadge(freshness));
    }
    const size = Number.isFinite(info?.size) ? Math.round(info.size / 1024) + ' ' + geoText('КиБ','KiB') : '';
    row.insertCell().textContent = info?.error ? geoText('Проверка не удалась','Check failed')
      : [info?.date && date(info.date), size].filter(Boolean).join(' · ') || '—';
    const button = document.createElement('button'); button.type = 'button'; button.className = 'button secondary compact';
    button.dataset.geoAction = scope;
    button.textContent = scope === 'ru' ? geoText('Обновить RU','Update RU') : geoText('Обновить все','Update all');
    button.disabled = busy;
    row.insertCell().append(button); return row;
  }));
  geoEl('retry').replaceChildren();
  if (data.applyResult === 'error' && !busy) {
    const button = document.createElement('button'); button.type = 'button'; button.className = 'button secondary compact';
    button.dataset.geoAction = 'apply'; button.textContent = geoText('Повторить применение','Retry applying');
    geoEl('retry').append(button);
  }
  const schedule = data.schedule;
  geoEl('summary').textContent = !schedule ? '' : !schedule.enabled
    ? geoText('Автообновление выключено','Automatic updates off')
    : geoText('Автообновление: ','Automatic updates: ') + (schedule.scope === 'ru'
      ? geoText('только Россия','Russia only') : geoText('все страны','all countries')) + ' · '
      + new Intl.DateTimeFormat(I18N.locale,{weekday:'short',timeZone:'UTC'}).format(Date.UTC(2026,0,5 + schedule.day))
      + ', ' + schedule.time + ' ' + geoText('МСК','MSK');
  geoEl('edit').disabled = !schedule;
  geoEl('edit').textContent = geoEl('schedule').hidden ? geoText('Настроить','Configure') : geoText('Свернуть','Collapse');
  if (data.schedule && !geoScheduleDirty) {
    const {enabled,scope,day,time} = data.schedule;
    geoEl('auto').checked = enabled; geoEl('scope').value = scope; geoEl('day').value = day; geoEl('time').value = time;
  }
  geoEl('auto-fields').disabled = !geoEl('auto').checked;
}
async function showGeoStatus() {
  if (geoStatusInFlight || geoBusy) return;
  geoStatusInFlight = true;
  try {
    geoData = await request('/api/settings/geoip', {cache:'no-store', signal:AbortSignal.timeout(8000)});
    geoPollErrorShown = false;
    renderGeo();
    if (lastData) renderOverviewRules(lastData.routing);
    if (geoManualAction && !geoBusy && geoData.result !== 'pending') {
      const action = geoManualAction;
      geoManualAction = null;
      const messages = {
        unchanged: geoCurrentMessage(action),
        unverified: geoText('Не удалось проверить актуальность базы','Could not verify database freshness'),
        apply_error: geoText('База скачана, но не применена','Database downloaded but not applied'),
        error: geoText('Не удалось обновить базу','Could not update the database'),
        check_error: geoText('Не удалось проверить один или оба файла','Could not check one or both files'),
        checked: geoText('Проверка завершена','Check completed'),
        ok: action === 'apply' ? geoText('База применена','Database applied') : geoText('База обновлена','Database updated'),
      };
      if (messages[geoData.result]) showGeoSnack(messages[geoData.result]);
    }
  }
  catch (error) {
    if (geoManualAction && !geoPollErrorShown) {
      geoPollErrorShown = true;
      showGeoSnack(geoText('Не удалось получить результат. Повторяем проверку статуса.',
        'Could not get the result. Retrying status check.'));
    } else if (!geoManualAction) geoEl('status').textContent = error.message;
  } finally { geoStatusInFlight = false; }
}
geoEl('settings').addEventListener('click', async event => {
  const action = event.target.closest('button[data-geo-action]')?.dataset.geoAction;
  if (!action || geoBusy || geoData?.result === 'pending') return;
  if (['ru','all'].includes(action) && geoFreshness(action) === 'current' && geoData?.applyResult !== 'error') {
    showGeoSnack(geoCurrentMessage(action));
    return;
  }
  geoBusy = true; renderGeo();
  try {
    await request('/api/settings/geoip', {method:'POST',body:JSON.stringify({action}),signal:AbortSignal.timeout(8000)});
    geoManualAction = action;
    geoData = {...geoData,result:'pending'};
  } catch (error) { geoBusy = false; renderGeo(); showGeoSnack(error.message); return; }
  geoBusy = false; renderGeo(); await showGeoStatus();
});
function toggleGeoSchedule(open) {
  geoEl('schedule').hidden = !open;
  geoEl('edit').setAttribute('aria-expanded', String(open));
  renderGeo();
}
geoEl('edit').addEventListener('click', () => toggleGeoSchedule(geoEl('schedule').hidden));
geoEl('schedule').addEventListener('input', () => {
  geoScheduleDirty = true; geoEl('auto-fields').disabled = !geoEl('auto').checked;
});
geoEl('schedule').addEventListener('submit', async event => {
  event.preventDefault();
  const button = geoEl('save'); button.disabled = true;
  try {
    const schedule = {enabled:geoEl('auto').checked,scope:geoEl('scope').value,
      day:Number(geoEl('day').value),time:geoEl('time').value};
    const saved = await request('/api/settings/geoip', {method:'PUT',body:JSON.stringify(schedule)});
    geoData = {...geoData,schedule:saved.schedule};
    geoScheduleDirty = false;
    toggleGeoSchedule(false);
    geoEl('schedule-message').textContent = geoText('Расписание сохранено.','Schedule saved.');
    await showGeoStatus();
  } catch (error) { geoEl('schedule-message').textContent = error.message; }
  finally { button.disabled = false; }
});
geoLabels(); renderGeo();
new IntersectionObserver(entries => {
  if (entries.some(entry => entry.isIntersecting)) showGeoStatus();
}).observe(geoEl('settings'));
setInterval(() => {
  if (geoManualAction || (geoData?.result === 'pending' && geoEl('settings').getClientRects().length)) showGeoStatus();
}, 3000);
window.addEventListener('awg-language-change', () => { geoLabels(); renderGeo(); });

const previewEl = suffix => document.getElementById('route-preview-' + suffix);
const previewLabels = { open: ['Проверить маршрут','Check route'], title: ['Проверка маршрута','Route preview'],
  'host-label': ['Домен или IP','Domain or IP'], 'client-label': ['Профиль клиента','Client profile'],
  close: ['Закрыть','Close'], submit: ['Проверить','Check'],
  note: ['Расчёт для нового соединения. Фактический выход можно посмотреть в диагностике.', 'Estimate for a new connection. Use diagnostics to see actual egress.'] };
const previewText = (ru,en) => I18N.language === 'ru' ? ru : en;
function setPreviewLabels() {
  for (const [key,label] of Object.entries(previewLabels)) previewEl(key).textContent = previewText(...label);
}
setPreviewLabels();
window.addEventListener('awg-language-change',setPreviewLabels);
previewEl('open').onclick = () => {
  previewEl('client').replaceChildren(...(lastData?.clients || []).map(c => new Option(c.name,c.id)));
  previewEl('result').replaceChildren();
  previewEl('dialog').showModal();
  previewEl('host').focus();
};
previewEl('close').onclick = () => previewEl('dialog').close();
previewEl('form').onsubmit = async event => {
  event.preventDefault();
  const result = previewEl('result');
  previewEl('submit').disabled = true;
  try {
    const data = await request('/api/routing/preview', {method:'POST',body:JSON.stringify({host:previewEl('host').value,clientId:previewEl('client').value})});
    if (!data.rows.length) { result.textContent = previewText('DNS не вернул IPv4-адресов','DNS returned no IPv4 addresses'); return; }
    const table = document.createElement('table');
    const header = table.createTHead().insertRow();
    for (const label of ['IPv4',previewText('Правило или причина','Rule or reason'),previewText('Ожидаемый выход','Expected egress')]) {
      const th=document.createElement('th'); th.textContent=label; header.append(th);
    }
    const body = table.createTBody();
    for (const row of data.rows) {
      const tr = body.insertRow();
      const reason = { 'Profile disabled':'Профиль выключен','Direct profile':'Прямой маршрут профиля','Pinned tunnel unavailable':'Туннель профиля недоступен','System destination':'Системный адрес','Routing policies disabled':'Правила выключены','Profile bypasses policies':'Профиль игнорирует правила','Pinned tunnel':'Туннель профиля','Default route':'Маршрут по умолчанию','Tunnel unavailable':'Туннель недоступен' };
      const why = row.reason ? previewText(reason[row.reason] || row.reason,row.reason) : '';
      const rule = row.policy ? row.policy + ' · ' + row.priority + ' · ' + row.matches.map(m => previewText(({Domain:'Домен','IPv4 network':'IPv4-сеть'})[m] || m,m)).join(', ') : '';
      for (const value of [row.address,[rule,why].filter(Boolean).join(' · '),routeLabel(row.route,lastData?.routing?.upstreams || [])]) tr.insertCell().textContent=value;
    }
    result.replaceChildren(table);
  } catch (error) { result.textContent = previewText(({'Enter a domain or IPv4 address':'Введите домен или IPv4-адрес','This profile resolves DNS inside its tunnel. Enter an IPv4 address instead.':'Профиль использует DNS внутри туннеля. Для проверки введите IPv4-адрес.'})[error.message] || error.message,error.message); }
  finally { previewEl('submit').disabled = false; }
};
