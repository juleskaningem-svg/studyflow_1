# Отчёт ЛР № 5

**Тема:** Настройка агентных платформ, базовая структура проекта  
**Проект:** StudyFlow (учебный трекер дедлайнов)  
**Репозиторий:** https://github.com/juleskaningem-svg/studyflow_1

## 1. Цель
Настроить OpenCode + Ollama (qwen2.5-coder:7b), расширение VS Code, Continue; создать структуру проекта, AGENTS.md, opencode.json, команду /feature, субагента @code-reviewer, навык /api-design.

## 2. Выполнено
- Установлены Ollama 0.40.23 и OpenCode 2.6.1.
- Модель qwen2.5-coder:7b скачана (4.7 ГБ), сервер отвечает 200.
- Создана структура: backend/, frontend/, tests/, docs/, .opencode/, .continue/, scripts/, .github/.
- AGENTS.md: 5 разделов (команды, соглашения, стиль, формат, ограничения).
- opencode.json: model, small_model, instructions, permission с glob, command.
- .opencode/commands/feature.md, agents/code-reviewer.md, skills/api-design/SKILL.md.
- .continue/config.yaml и rules/python-style.md.
- 6+ осмысленных коммитов.

## 3. Проверки
- `opencode debug config` — модель `ollama/qwen2.5-coder:7b`.
- `opencode run "Ответь..."` — агент ответил.
- Проверка правил: агент создал psycopg2-файл (нарушение) → удалён, зафиксировано.
- `pytest -q` — 9 passed.

## 4. Выводы
Агентная среда настроена; правила проекта зафиксированы; команда /feature, субагент и навык созданы.