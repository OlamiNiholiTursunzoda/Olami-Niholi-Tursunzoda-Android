OLAMI NIHOLI TURSUNZODA — ANDROID BUILD v2 DESIGN

Ушбу пакетда илованинг янги бош экран дизайни, янги логотип/иконка, иссиқхона баннери ва аввалги ишлайдиган бўлимлар сақланган.

ЯНГИ ДИЗАЙН:
- Янги Olami Niholi Tursunzoda логотипи ва иконкаси
- Яшил иссиқхона баннери
- 3 устунли расмли асосий бўлимлар
- Янгиланган статистика карточкалари ва пастки навигация
- Аввалги майдон, кўчатхона, каталог, агробозор, AI чат ва бошқарув кодлари сақланган

APK ҲАЛИ ЙИҒИЛМАГАН. Бу GitHub Actions орқали APK йиғиш учун манба пакет. Захира нусхаси энди localStorage даги барча илова маълумотларини (PIN дан ташқари) экспорт қилади ва JSON файлдан тиклай олади.

ЎРНАТИШ/ЯНГИЛАШ:
1. ZIP ни очинг. Ичидаги барча файлларни GitHub даги olami-niholi-tursunzoda репозиториясининг асосий қисмига юкланг, эски app папкаси ва workflow файлини алмаштиринг.
2. GitHub → Actions → Build Android APK → Run workflow.
3. Build тугагач Artifacts дан Olami-Niholi-Tursunzoda-debug-APK ни юкланг.
4. APK ZIP ичида бўлади; телефонга ўрнатинг.

ЭСКИ APK ЎРНИГА ЯНГИСИНИ ЎРНАТИШДАН ОЛДИН МАЪЛУМОТЛАРНИ ЭКСПОРТ ҚИЛИБ ҚЎЙИНГ.

Эслатма: бу дизайн ва маҳаллий захира нусхаси янгиланиши. Supabase/SMS/WhatsApp, умумий онлайн бозор ва фото-ташхис сервери ҳали тўлиқ уланмаган. PIN фақат шу қурилмадаги маҳаллий қулф бўлиб, серверли аутентификация эмас. APK GitHub Actions да муваффақиятли йиғилгандан кейингина тайёр ҳисобланади.


ЯНГИ ИНТЕГРАЦИЯ ҚИСМИ (v2.2)
- AI чат OLAMI_API_BASE орқали Render серверига сўров юборади.
- Фото ташхис /api/diagnose endpoint орқали расмни AI моделига юборади.
- Сервер модели OPENAI_MODEL муҳит ўзгарувчиси орқали бошқарилади; стандарт: gpt-6-luna.
- Сервер учун .env.example намунаси қўшилди. ҲАҚИҚИЙ OPENAI_API_KEY ни фақАТ Render Environment Variables да сақланг; ZIP ёки GitHub кодига ёзманг.

ҲАЛИ ТАШҚИ СОЗЛАШ КЕРАК: Supabase URL ва publishable key ни иловага улаш, SMS провайдерини созлаш, RLS/auth ни синаш, Render серверини янгилаб deploy қилиш ва GitHub Actions орқали APK йиғиш. SMS провайдери ва Supabase ҳисобидан рухсатсиз фойдаланиб бўлмайди.


ЯНГИ СЕРВЕР ПАКЕТИ (v2.4)
Render да Root Directory ни server-deploy қилинг; Build Command: npm install; Start Command: npm start.
Environment Variables: OPENAI_API_KEY (махфий) ва ихтиёрий OPENAI_MODEL=gpt-6-luna. API калитни ZIP/GitHub'га ёзманг.
Deploy тугагач /health да apiKeyConfigured=true эканини текширинг. Supabase, SMS OTP ва умумий маркетплейс ҳали алоҳида уланиши керак.


ОНЛАЙН АГРОБОЗОР v2.5:
- Supabase marketplace_listings жадвалига уланиш қўшилди.
- Нашр қилинган эълонлар барча фойдаланувчиларга кўринади.
- Эълон жойлаш ва ўчириш учун телефон SMS OTP орқали тасдиқланади.
- Supabase URL ва publishable key иловага киритилган.
- Supabase Dashboard → Authentication → Providers → Phone ёқилиши ва SMS провайдери созланиши шарт.
- marketplace_listings жадвалида қуйидаги устунлар ишлатилади: user_id, listing_type, title, description, category, quantity, unit, price, location, phone, image_url, status, created_at.
- RLS сиёсати: SELECT — published эълонлар ёки ўз эълонлари; INSERT/UPDATE/DELETE — authenticated ва user_id=auth.uid().
- Онлайн бозор интернет талаб қилади. Эски маҳаллий эълонлар алоҳида телефон хотирасида қолади.


v2.6 — ONLINE DATA, SALES AND REMINDERS:
1. Supabase SQL Editor да database/migrations/v2_6_cloud_sync.sql файлини ишга туширинг.
2. Authentication → Providers → Phone ва SMS провайдерини созланг.
3. APK қайта йиғилиши керак; ҳозирги APK автоматик янгиланмайди.
4. Кирилган аккаунт учун майдон, кўчат партиялари/текширувлари, молия ва эслатмалар user_app_data жадвалига синхронланади.
5. Савдо/харажат ва эслатмалар интерфейси қўшилди. Эслатмалар ҳозир илова очиқ бўлганда alert орқали чиқади; фон билдиришномалари учун Android notification plugin ва runtime permission ҳали керак.
6. Роллар профилида farmer default. Агроном/seller/admin ролларини фақат ишончли администратор SQL орқали бериш керак; клиент иловаси ролни ўзгартира олмайди.
7. Маълумотларни кўп қурилмада merge қилиш сиёсати ҳозирча cloud payload snapshot асосида; бир вақтда таҳрирлаш конфликтлари ва offline queue/retry тўлиқ ҳал қилинмаган.
8. SMS, онлайн база, AI ва APK амалий муҳитда тасдиқланмагунча ишлаши кафолатланмайди.
