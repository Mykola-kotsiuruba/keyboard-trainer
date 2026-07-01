const TEST_SECONDS = 60;
const HOLD_AFTER_WORD_MS = 2000;

const LANGUAGE_LABELS = {
  uk: "українська розкладка",
  en: "english layout",
  ru: "русская раскладка",
};

const TEXTS = {
  uk: [
    "ранкове місто прокидається повільно, трамвай дзвенить біля зупинки, а перші перехожі несуть каву і теплі розмови крізь свіже повітря. у таку мить легко зібрати думки, відкрити ноутбук і спокійно почати день з кількох уважних рядків.",
    "коли довго слухаєш дощ, кожна крапля здається окремою нотою у великій мелодії міста. за вікном темніє бруківка, у кімнаті світиться лампа, а пальці поступово звикають рухатися без зайвої напруги.",
    "швидкий друк приходить не за один вечір, а через багато коротких тренувань, у яких важлива не поспішність, а точність. якщо тримати рівний ритм і дивитися на наступну букву, складні слова стають знайомими.",
    "у бібліотеці пахне папером, деревом і кавою з маленького автомата біля входу. хтось шукає старий атлас, хтось тихо занотовує цитати, а за столом біля вікна народжується план нового дослідження.",
    "після занять команда зібралася в парку, щоб обговорити майбутній проєкт і розподілити завдання. один учасник відповідав за дизайн, другий перевіряв дані, а третій уважно записував усі ідеї в спільний документ.",
    "мандрівник записував у блокнот назви сіл, річок, старих мостів і маленьких станцій, де поїзд зупинявся лише на хвилину. кожен запис повертав у пам'ять запах трави, пил дороги і голоси людей на базарі.",
    "на кухні кипів чайник, а на столі чекали яблука, свіжа випічка і чашки з синіми візерунками. за вікном повільно падав сніг, тому вечір здавався створеним для довгої розмови і спокійного читання.",
    "зима принесла прозоре повітря, яскраві зорі і скрип снігу під ногами. діти будували фортецю біля двору, дорослі поспішали додому з пакунками, а місто світилося теплими вікнами у холодній темряві.",
    "учитель пояснив складну задачу простими словами, показав кілька прикладів і дав класу час подумати самостійно. коли відповідь нарешті знайшлася, стало зрозуміло, що терпіння часто важливіше за швидкість.",
    "кожен новий рядок допомагає тренувати увагу, точність і впевненість у власних рухах. спершу пальці губляться, потім знаходять знайомі клавіші, а згодом текст починає з'являтися майже без зупинок.",
    "у майстерні тихо працював принтер, поруч лежали деталі майбутнього макета, рулетка, олівці і кілька аркушів з кресленнями. майстер перевіряв розміри, бо навіть маленька помилка могла змінити всю конструкцію.",
    "вечірнє небо над річкою змінювало колір від рожевого до синього, а вода повільно несла відображення ліхтарів. люди зупинялися на мосту на кілька секунд, щоб подивитися вниз і відчути спокій міста.",
    "друзі домовилися зустрітися біля кінотеатру рівно о сьомій годині, але прийшли трохи раніше. вони встигли обрати місця, купити квитки і згадати смішні історії з минулих канікул.",
    "затишна кавова крамниця на розі зберігала тепло навіть у холодний день. бариста пам'ятав улюблені напої постійних гостей, а на підвіконні лежали книжки, які можна було взяти на вечір.",
    "спортсмен щодня повторював вправи, поки рухи не ставали легкими і природними. він знав, що перемога складається не лише з таланту, а з маленьких рішень прокинутися раніше і не пропустити тренування.",
    "у горах стежка петляла між смереками, проходила повз кам'яні виступи і вела до чистого озера. після довгого підйому вода здавалася дзеркалом, у якому небо лежало зовсім близько.",
    "композитор довго шукав мелодію, що пасувала до літнього ранку, запаху липи і легкого шуму трамваїв. коли перші акорди нарешті склалися, кімната ніби стала ширшою і світлішою.",
    "на екрані відкрився новий код, і команда одразу почала його перевіряти. вони шукали не тільки очевидні помилки, а й місця, де майбутньому розробнику буде важко зрозуміти логіку.",
    "читач гортав сторінки уважно, бо в кожному розділі була підказка до головної таємниці. іноді він повертався назад, порівнював деталі і радів, коли непомітна фраза раптом ставала важливою.",
    "хмари над полем пливли низько, а вітер рухав зелені хвилі трави до самого горизонту. дорога між селами була порожня, тільки велосипедист у жовтій куртці повільно наближався до мосту.",
  ],
  en: [
    "morning light moved across the desk while the city slowly found its busy rhythm. the first messages arrived, a train passed beyond the window, and the quiet room became a good place to practice careful typing with steady hands.",
    "careful typing grows faster when every finger learns a reliable path across the keyboard. at first the movement feels deliberate, but after several focused minutes each letter begins to appear without a long pause.",
    "the notebook stayed open beside a warm cup of coffee, a quiet lamp, and a small list of goals for the day. every completed line made the page feel more organized, and the work ahead seemed easier to begin.",
    "after practice the team reviewed the plan, marked the next small goal, and agreed to test the result before lunch. nobody tried to do everything at once, so the project moved forward with calm and useful progress.",
    "clear code is easier to test, easier to read, and easier to improve when the next idea arrives. a good developer writes for the person who will return to the file weeks later and wonder why a choice was made.",
    "the train arrived on time, carrying students, artists, office workers, and travelers with heavy bags. people stepped onto the platform in a rush, yet the station still held a strange feeling of order and routine.",
    "a good keyboard feels calm when the hands remember where each letter lives. the screen fills with words, the shoulders relax, and the typist can focus on meaning instead of searching for the next key.",
    "summer rain tapped the window while the screen filled with new ideas for an article. outside, umbrellas moved like small dark boats, and inside, every sentence became clearer after one more careful revision.",
    "the library kept its silence, but every shelf seemed full of movement and hidden voices. readers crossed the room with stacks of books, and the old wooden tables held maps, notes, and half finished essays.",
    "focus is built from tiny choices repeated with patience and care during ordinary days. turning off one distraction, finishing one paragraph, and returning to the task can change the pace of an entire morning.",
    "the designer changed one color, adjusted the spacing, and the whole page became easier to scan. nothing dramatic happened, yet the interface suddenly felt more honest, balanced, and ready for real users.",
    "fresh bread waited on the table as music played softly in the kitchen after sunset. everyone arrived slowly, taking off coats, telling small stories, and adding their voices to the warmth of the room.",
    "the map showed a narrow road between green hills, quiet farms, and villages with bright roofs. the route looked simple on paper, but every turn promised a new view and a different reason to stop.",
    "practice turns a difficult sentence into a familiar pattern of motion when the typist returns to it many times. the goal is not to fight the keyboard, but to build a rhythm that feels natural and steady.",
    "the meeting ended early, so everyone had time to finish one more task before leaving. small victories like that make a busy day feel lighter, especially when the final checklist becomes shorter than expected.",
    "bright signs reflected on wet pavement near the station after sunset, and passing cars stretched the colors into long lines. the city looked louder than it sounded, wrapped in rain and evening light.",
    "a simple habit can save many minutes when the day becomes crowded with decisions. preparing the workspace, naming files clearly, and writing short notes makes future work less confusing and much faster.",
    "the editor highlighted each mistake before the article went online, then read the final version aloud. awkward phrases disappeared, strong details stayed, and the story became easier to trust.",
    "steady hands typed the final message, checked the attachment, and saved the project before noon. the work was not perfect, but it was clear, useful, and ready for the next round of feedback.",
    "the workshop opened at nine, with tools arranged neatly along the wall and sketches pinned above the bench. by the afternoon, a pile of separate pieces had become something solid enough to test.",
  ],
  ru: [
    "утренний город просыпался медленно, окна отражали мягкий свет, а первые автобусы уже собирали пассажиров на остановках. в такой тишине особенно легко открыть ноутбук и начать тренировку с ровного спокойного ритма.",
    "быстрый набор приходит тогда, когда пальцы запоминают верный путь и перестают искать каждую букву отдельно. сначала движение кажется медленным, но через несколько минут строка за строкой появляется увереннее.",
    "на столе лежала тетрадь, рядом стояла чашка чая, горела лампа и тихо работал старый вентилятор. за окном темнело, но в комнате оставалось достаточно света, чтобы закончить важные заметки.",
    "после урока группа обсудила задачу, сравнила несколько решений и выбрала самый понятный способ объяснения. каждый участник добавил свою мысль, поэтому общий план получился точнее и спокойнее.",
    "чистый код проще читать, проверять и постепенно улучшать, если в нем нет лишней спешки. хороший разработчик думает не только о сегодняшней задаче, но и о человеке, который откроет файл позже.",
    "поезд прибыл вовремя, и пассажиры быстро вышли на широкую платформу с мокрыми чемоданами и сонными лицами. диктор объявил следующий рейс, а над путями уже поднимался холодный утренний пар.",
    "хорошая клавиатура помогает рукам двигаться уверенно и без лишней спешки. когда пальцы помнят расположение букв, внимание освобождается для смысла текста, а не для постоянного поиска клавиш.",
    "летний дождь стучал по стеклу, пока на экране появлялись новые строки будущей статьи. за окном прохожие раскрывали зонты, а в комнате каждое предложение становилось яснее после правки.",
    "в библиотеке было тихо, но каждая полка хранила множество историй, голосов и забытых пометок на полях. читатели переходили от стола к столу, выбирая книги для доклада, письма или долгой дороги.",
    "внимание растет из маленьких привычек, повторяемых с терпением в самые обычные дни. убрать лишний шум, закончить один абзац и вернуться к задаче иногда важнее, чем ждать идеального настроения.",
    "дизайнер сменил один цвет, поправил расстояние между блоками, и страница сразу стала спокойнее для глаз. ничего громкого не произошло, но интерфейс начал выглядеть честнее и удобнее.",
    "свежий хлеб ждал на столе, а из кухни доносилась тихая музыка после длинного рабочего дня. люди входили по одному, снимали куртки, рассказывали новости и наполняли комнату теплом.",
    "карта показывала узкую дорогу между зелеными холмами, небольшими деревнями и полями с высокой травой. на бумаге путь казался коротким, но каждый поворот обещал новый вид и причину остановиться.",
    "тренировка превращает сложную фразу в знакомое движение пальцев, если возвращаться к ней снова и снова. цель не в том, чтобы бороться с клавиатурой, а в том, чтобы найти устойчивый темп.",
    "собрание закончилось рано, и у команды осталось время на важную задачу перед концом дня. такие маленькие победы делают расписание легче, особенно когда список дел наконец становится короче.",
    "яркие вывески отражались на мокром асфальте возле вечерней станции, а машины растягивали цветные линии по дороге. город казался шумным даже в те минуты, когда вокруг было почти тихо.",
    "простая привычка экономит минуты, когда день становится слишком плотным и полным решений. подготовить рабочее место, назвать файлы понятно и оставить короткую заметку значит помочь себе завтра.",
    "редактор отметил каждую ошибку до того, как статья появилась на сайте, а затем прочитал финальный текст вслух. лишние фразы исчезли, сильные детали остались, и история стала убедительнее.",
    "спокойные руки набрали последнее сообщение, проверили вложение и сохранили проект до полудня. работа еще могла стать лучше, но теперь она была понятной, полезной и готовой к обсуждению.",
    "мастерская открылась в девять, инструменты лежали ровно вдоль стены, а эскизы были прикреплены над верстаком. к вечеру отдельные детали собрались в прочную вещь, которую уже можно было испытать.",
  ],
};

const TEXT_EXTENSIONS = {
  uk: [
    "поруч у дворі двірник змітав листя, продавчиня розкладала свіжу випічку, а школярі повторювали слова перед контрольною. цей довший уривок змушує тримати темп, уважно стежити за пробілами і не втрачати ритм навіть тоді, коли речення розгортається повільно.",
    "на підвіконні лежала відкрита книжка, у якій хтось залишив квиток на старий концерт і коротку записку олівцем. текст тече далі кількома хвилями, тому важливо не поспішати, а впевнено переходити від однієї букви до наступної.",
    "з часом руки починають працювати майже самостійно, але уважність усе одно залишається головною частиною вправи. довгі абзаци корисні тим, що вони перевіряють витривалість, не дають розслабитися після першого речення і допомагають помічати власні слабкі місця.",
    "біля стелажа з енциклопедіями стояв хлопець із навушниками, він порівнював карти і шукав назву маленького острова. коли текст стає довшим, очі мають бігти трохи попереду пальців, а помилки краще виправляти одразу, поки рядок не загубився.",
    "поступово розмова перейшла від загальних ідей до конкретного списку справ, термінів і відповідальних людей. довга фраза вимагає витримки, бо потрібно пам'ятати не лише наступну літеру, а й загальний напрямок усього уривка.",
    "увечері він повернувся до нотаток і зрозумів, що короткі слова на сторінці зберегли набагато більше, ніж звичайні фотографії. що довше триває набір, то краще видно, чи вистачає стабільності, чи пальці починають поспішати без потреби.",
    "маленький годинник на стіні відраховував хвилини, а за дверима хтось тихо сміявся і струшував сніг із черевиків. такий текст схожий на довгу доріжку: він не складний окремими словами, але потребує рівного дихання і терпіння.",
    "біля ковзанки продавали гарячий шоколад, і пара здіймалася над паперовими стаканчиками майже як дим над дахами. у довгому уривку важливо не втрачати перші помилки з уваги, бо саме вони найбільше псують точність наприкінці хвилини.",
    "один учень запропонував інший шлях розв'язання, і клас побачив, що правильна відповідь може мати кілька доріг. тренування з довшими реченнями допомагає не зупинятися після коми, впевнено читати наперед і повертатися назад лише тоді, коли це потрібно.",
    "цей абзац навмисно тягнеться далі, додаючи нові образи, знайомі слова і довші переходи між думками. він перевіряє не рекордну швидкість у перші секунди, а здатність залишатися точним до самого завершення хвилини.",
    "на полиці стояли коробки з дрібними гвинтами, кольоровими проводами і прозорими контейнерами для інструментів. довший текст змушує не просто натискати клавіші, а постійно звіряти очима набране з оригіналом, особливо після складних сполучень.",
    "набережною йшли люди з велосипедами, хтось фотографував захід сонця, а рибалки терпляче складали снасті біля берега. коли рядок довго не закінчується, добре видно, чи користувач тримає увагу на наступному символі, чи починає вгадувати.",
    "перед входом вони сперечалися, який фільм був кращим минулого року, але сміялися так голосно, що забули про холод. довгі тексти дають більше шансів для помилок, тому тренажер має вимагати повернення назад і чесного виправлення кожної літери.",
    "на стіні висіло меню, написане крейдою, а біля каси стояла банка з монетами для місцевого притулку. у такому темпі важливо, щоб очі не стрибали надто далеко вперед, бо тоді пальці часто натискають сусідні клавіші.",
    "його тренер повторював, що справжня майстерність помітна не в найкращій спробі, а в стабільності після втоми. тому довший уривок навчає тримати однаковий темп, виправляти помилки без паніки і продовжувати роботу рівно.",
    "над озером кружляв легкий туман, і здавалось, що навіть голоси туристів стали м'якшими та повільнішими. текст не поспішає завершуватися, тож користувач має уважно вести курсор крізь кожне слово, кому і крапку.",
    "на столі біля піаніно лежали аркуші з виправленнями, кілька олівців і чашка давно охололого чаю. довгий набір схожий на репетицію: помітні не тільки красиві моменти, а й ті місця, де ритм раптом збивається.",
    "після першого перегляду вони знайшли кілька неточних назв, зайві повтори і одну умову, яка могла зламати результат. довший текст змушує перевіряти себе уважніше, бо навіть одна неправильна літера має бути стерта перед продовженням.",
    "у кінці розділу герой нарешті зрозумів, що найважливіша підказка була захована в першому листі. такий уривок корисний для тренування пам'яті очей, адже потрібно довго тримати зв'язок між прочитаним і набраним.",
    "за полем починалася лісосмуга, де дорога ставала вужчою, а повітря пахло вологою землею після дощу. довгий текст дає відчуття справжньої дистанції: не можна проскочити його випадково, треба пройти уважно від початку до кінця.",
  ],
  en: [
    "near the corner, a bakery opened its door, a driver checked the morning schedule, and a student reviewed notes before class. the longer passage asks the typist to keep a measured pace, watch every space, and stay accurate after the easy beginning has passed.",
    "a small calendar on the wall showed several deadlines, but the room still felt calm because every task had a place. longer practice is useful because it turns quick bursts of speed into a steady rhythm that can survive a full minute of attention.",
    "the list looked simple at first, yet every item carried a small decision about time, energy, and priority. when a paragraph grows wider, the typist has to read ahead without guessing, correct mistakes honestly, and return to the sentence with focus.",
    "someone pinned a sketch above the desk, added two notes in blue ink, and left a reminder to test the final version. this kind of text is not meant to be rushed; it rewards patience, clean movement, and a quiet confidence with the keyboard.",
    "by the end of the review, the team had fewer questions and a clearer path for the next release. a longer paragraph makes every mistake more visible because the final score depends on many small choices repeated with care.",
    "outside the window, people crossed the street under bright signs while the station clock moved toward nine. the exercise continues past the first comfortable sentence, so the hands must stay relaxed and the eyes must keep guiding them.",
    "the best sessions feel almost musical, with short pauses, soft corrections, and a return to the same steady beat. if one wrong letter appears, the typist should go back, repair it, and only then allow the next character to join the line.",
    "a notebook full of drafts sat beside the keyboard, showing how many versions a clear idea may need. extended text trains endurance as much as speed, because attention has to remain awake even when the sentence feels familiar.",
    "at the next table, a reader compared two maps and copied a list of places into a travel journal. a long passage gives the mind room to wander, so the interface should gently pull it back to the exact key that must be pressed.",
    "small choices collect into a larger result: one correct letter, one fixed mistake, one careful return to the task. the paragraph keeps unfolding so the typist can practice control instead of relying on a short burst of luck.",
    "the page became easier to use after tiny adjustments to contrast, spacing, and the order of controls. long text works the same way: every detail seems small, but together they decide whether the final result feels smooth or messy.",
    "after dinner, the room filled with ordinary sounds: plates moving, chairs shifting, and someone laughing at a story from years ago. the typing exercise stretches those details into a longer road, asking for calm pressure rather than hurry.",
    "the driver stopped near a field of sunflowers, checked the map again, and chose the slower road through the valley. this longer sentence makes the user follow direction carefully, because skipping one sign can send the whole rhythm away.",
    "a difficult line becomes easier after it has been corrected several times with patience. the point is not to hide errors, but to meet them, remove them, and continue only when the typed text matches the target again.",
    "the early finish gave everyone a few quiet minutes to clean up notes and send the final update. longer practice turns those minutes into a useful test of stamina, because speed without accuracy quickly loses its value.",
    "rain gathered in shallow pools near the curb, reflecting red lights, green signals, and the movement of passing shoes. the text keeps moving like the street, and the typist has to stay with it without letting one wrong key slide by.",
    "clear file names, short notes, and a prepared workspace make future work less confusing than it might have been. longer typing practice builds the same habit of order, one verified character at a time.",
    "the final article sounded stronger after several awkward phrases were removed and the important details were allowed to breathe. a long training text should do the same thing: slow the user enough to notice accuracy, not just raw speed.",
    "the message looked ready, but the attachment still needed one last check before the project could move forward. this passage continues beyond the obvious stopping point, giving the typist another chance to stay careful under time pressure.",
    "by evening, the separate parts on the bench formed a solid prototype that could finally be tested. long practice feels similar, because many small keystrokes gather into one result that shows both speed and discipline.",
  ],
  ru: [
    "возле угла открылась булочная, водитель проверял расписание, а школьник повторял записи перед контрольной. длинный отрывок заставляет держать ровный темп, следить за каждым пробелом и не терять точность после легкого начала.",
    "на стене висел маленький календарь с несколькими сроками, но в комнате было спокойно, потому что каждая задача имела свое место. такая тренировка полезна тем, что превращает короткий рывок скорости в устойчивый ритм на всю минуту.",
    "список дел сначала казался простым, но за каждым пунктом скрывалось маленькое решение о времени, силах и внимании. когда абзац становится длиннее, нужно читать немного вперед, не угадывать символы и честно исправлять ошибки.",
    "кто-то прикрепил над столом эскиз, добавил две заметки синими чернилами и оставил напоминание проверить финальную версию. такой текст не стоит брать поспешно; он награждает терпение, чистое движение и спокойную уверенность.",
    "к концу обсуждения у команды стало меньше вопросов и появился более понятный путь к следующему выпуску. длинный абзац делает каждую ошибку заметнее, потому что итог зависит от множества маленьких действий, повторенных внимательно.",
    "за окном люди переходили улицу под яркими вывесками, а часы на станции медленно приближались к девяти. упражнение продолжается после первой удобной фразы, поэтому руки должны оставаться расслабленными, а глаза вести их дальше.",
    "лучшие тренировки почти похожи на музыку: короткие паузы, мягкие исправления и возвращение к ровному темпу. если появилась неправильная буква, нужно вернуться назад, убрать ее и только потом пропускать следующий символ в строку.",
    "рядом с клавиатурой лежала тетрадь с черновиками, показывая, сколько версий иногда нужно ясной мысли. длинный текст тренирует не только скорость, но и выносливость внимания, которое не должно засыпать на знакомых словах.",
    "за соседним столом читатель сравнивал две карты и переносил список мест в дорожный дневник. длинный отрывок дает мыслям шанс отвлечься, поэтому интерфейс должен возвращать пользователя к точной клавише, которую нужно нажать.",
    "маленькие решения складываются в большой результат: одна верная буква, одна исправленная ошибка, одно спокойное возвращение к задаче. абзац продолжает разворачиваться, чтобы тренировать контроль, а не случайный быстрый старт.",
    "страница стала удобнее после небольших изменений контраста, расстояний и порядка элементов управления. с длинным текстом происходит то же самое: каждая деталь мала, но вместе они решают, будет ли итог аккуратным.",
    "после ужина комната наполнилась обычными звуками: двигались тарелки, скрипели стулья, кто-то смеялся над давней историей. упражнение растягивает эти детали в длинную дорогу и просит спокойного нажима вместо спешки.",
    "водитель остановился у поля подсолнухов, еще раз проверил карту и выбрал медленную дорогу через долину. такое предложение заставляет внимательно следовать направлению, потому что один пропущенный знак сбивает весь ритм.",
    "сложная строка становится легче после нескольких терпеливых исправлений. смысл не в том, чтобы скрывать ошибки, а в том, чтобы встретить их, удалить и продолжить только тогда, когда набранный текст снова совпадает с образцом.",
    "ранний конец собрания дал всем несколько спокойных минут, чтобы привести заметки в порядок и отправить финальное сообщение. длинная тренировка превращает эти минуты в проверку выносливости, потому что скорость без точности быстро теряет цену.",
    "дождь собирался в неглубоких лужах у бордюра, отражая красные огни, зеленые сигналы и движение прохожих. текст продолжает двигаться как улица, и печатающий должен оставаться с ним, не пропуская ни одной неверной клавиши.",
    "понятные имена файлов, короткие заметки и подготовленное рабочее место делают будущую работу менее запутанной. длинная практика набора строит такую же привычку порядка, один проверенный символ за другим.",
    "финальная статья зазвучала сильнее после того, как несколько неловких фраз исчезли, а важные детали получили место. длинный тренировочный текст должен делать то же самое: замедлять достаточно, чтобы замечать точность.",
    "сообщение выглядело готовым, но вложение все еще требовало последней проверки перед отправкой проекта. этот отрывок продолжается дальше ожидаемой точки, давая еще один шанс сохранить внимательность под давлением времени.",
    "к вечеру отдельные детали на верстаке сложились в прочный прототип, который наконец можно было проверить. длинная практика похожа на это, потому что множество маленьких нажатий собирается в один результат, показывающий скорость и дисциплину.",
  ],
};

function sentenceCase(text) {
  let shouldCapitalize = true;

  return [...text]
    .map((character) => {
      if (/\p{L}/u.test(character)) {
        if (shouldCapitalize) {
          shouldCapitalize = false;
          return character.toLocaleUpperCase();
        }

        return character;
      }

      if (/[.!?]/.test(character)) {
        shouldCapitalize = true;
      }

      return character;
    })
    .join("");
}

for (const language of Object.keys(TEXT_EXTENSIONS)) {
  TEXTS[language] = TEXTS[language].map(
    (text, index) => sentenceCase(`${text} ${TEXT_EXTENSIONS[language][index]}`),
  );
}

const LAYOUTS = {
  uk: [
    [
      key("'"),
      key("1"),
      key("2"),
      key("3"),
      key("4"),
      key("5"),
      key("6"),
      key("7"),
      key("8"),
      key("9"),
      key("0"),
      key("-"),
      key("="),
      special("Backspace", "Backspace", "wide"),
    ],
    [
      special("Tab", "Tab", "wide"),
      key("й"),
      key("ц"),
      key("у"),
      key("к"),
      key("е"),
      key("н"),
      key("г"),
      key("ш"),
      key("щ"),
      key("з"),
      key("х"),
      key("ї"),
    ],
    [
      special("Caps", "CapsLock", "wide"),
      key("ф"),
      key("і"),
      key("в"),
      key("а"),
      key("п"),
      key("р"),
      key("о"),
      key("л"),
      key("д"),
      key("ж"),
      key("є"),
      special("Enter", "Enter", "wide"),
    ],
    [
      special("Shift", "Shift", "wide"),
      key("я"),
      key("ч"),
      key("с"),
      key("м"),
      key("и"),
      key("т"),
      key("ь"),
      key("б"),
      key("ю"),
      key("."),
      special("Shift", "Shift", "wide"),
    ],
    [
      special("Ctrl", "Control", "wide"),
      special("Alt", "Alt", "wide"),
      special("Пробіл", " ", "extra-wide"),
      special("Alt", "Alt", "wide"),
      special("Ctrl", "Control", "wide"),
    ],
  ],
  en: [
    [
      key("`"),
      key("1"),
      key("2"),
      key("3"),
      key("4"),
      key("5"),
      key("6"),
      key("7"),
      key("8"),
      key("9"),
      key("0"),
      key("-"),
      key("="),
      special("Backspace", "Backspace", "wide"),
    ],
    [
      special("Tab", "Tab", "wide"),
      key("q"),
      key("w"),
      key("e"),
      key("r"),
      key("t"),
      key("y"),
      key("u"),
      key("i"),
      key("o"),
      key("p"),
      key("["),
      key("]"),
    ],
    [
      special("Caps", "CapsLock", "wide"),
      key("a"),
      key("s"),
      key("d"),
      key("f"),
      key("g"),
      key("h"),
      key("j"),
      key("k"),
      key("l"),
      key(";"),
      key("'"),
      special("Enter", "Enter", "wide"),
    ],
    [
      special("Shift", "Shift", "wide"),
      key("z"),
      key("x"),
      key("c"),
      key("v"),
      key("b"),
      key("n"),
      key("m"),
      key(","),
      key("."),
      key("/"),
      special("Shift", "Shift", "wide"),
    ],
    [
      special("Ctrl", "Control", "wide"),
      special("Alt", "Alt", "wide"),
      special("Space", " ", "extra-wide"),
      special("Alt", "Alt", "wide"),
      special("Ctrl", "Control", "wide"),
    ],
  ],
  ru: [
    [
      key("ё"),
      key("1"),
      key("2"),
      key("3"),
      key("4"),
      key("5"),
      key("6"),
      key("7"),
      key("8"),
      key("9"),
      key("0"),
      key("-"),
      key("="),
      special("Backspace", "Backspace", "wide"),
    ],
    [
      special("Tab", "Tab", "wide"),
      key("й"),
      key("ц"),
      key("у"),
      key("к"),
      key("е"),
      key("н"),
      key("г"),
      key("ш"),
      key("щ"),
      key("з"),
      key("х"),
      key("ъ"),
    ],
    [
      special("Caps", "CapsLock", "wide"),
      key("ф"),
      key("ы"),
      key("в"),
      key("а"),
      key("п"),
      key("р"),
      key("о"),
      key("л"),
      key("д"),
      key("ж"),
      key("э"),
      special("Enter", "Enter", "wide"),
    ],
    [
      special("Shift", "Shift", "wide"),
      key("я"),
      key("ч"),
      key("с"),
      key("м"),
      key("и"),
      key("т"),
      key("ь"),
      key("б"),
      key("ю"),
      key("."),
      special("Shift", "Shift", "wide"),
    ],
    [
      special("Ctrl", "Control", "wide"),
      special("Alt", "Alt", "wide"),
      special("Пробел", " ", "extra-wide"),
      special("Alt", "Alt", "wide"),
      special("Ctrl", "Control", "wide"),
    ],
  ],
};

const state = {
  language: "uk",
  textIndex: 0,
  target: "",
  typed: "",
  mistakes: 0,
  keyAttempts: 0,
  correctAttempts: 0,
  started: false,
  finished: false,
  startTime: 0,
  timerId: null,
  pressedTimer: null,
  errorMonitorId: null,
  holdReleaseTimerId: null,
  errorHold: false,
  heldWordEndIndex: -1,
};

const els = {
  languageSelect: document.querySelector("#languageSelect"),
  textSelect: document.querySelector("#textSelect"),
  startBtn: document.querySelector("#startBtn"),
  restartBtn: document.querySelector("#restartBtn"),
  randomBtn: document.querySelector("#randomBtn"),
  sessionStatus: document.querySelector("#sessionStatus"),
  runnerTrack: document.querySelector("#runnerTrack"),
  runnerText: document.querySelector("#runnerText"),
  progressFill: document.querySelector("#progressFill"),
  promptText: document.querySelector("#promptText"),
  pressedKey: document.querySelector("#pressedKey"),
  nextKey: document.querySelector("#nextKey"),
  timeLabel: document.querySelector("#timeLabel"),
  timerFace: document.querySelector("#timerFace"),
  timeLeft: document.querySelector("#timeLeft"),
  speedValue: document.querySelector("#speedValue"),
  accuracyValue: document.querySelector("#accuracyValue"),
  errorsValue: document.querySelector("#errorsValue"),
  progressValue: document.querySelector("#progressValue"),
  resultPanel: document.querySelector("#resultPanel"),
  resultTitle: document.querySelector("#resultTitle"),
  resultText: document.querySelector("#resultText"),
  finishOverlay: document.querySelector("#finishOverlay"),
  overlaySpeed: document.querySelector("#overlaySpeed"),
  overlayDetails: document.querySelector("#overlayDetails"),
  overlayRestartBtn: document.querySelector("#overlayRestartBtn"),
  keyboard: document.querySelector("#keyboard"),
  layoutName: document.querySelector("#layoutName"),
};

let keyRegistry = new Map();

function key(label) {
  return { label, value: label, size: "" };
}

function special(label, value, size) {
  return { label, value, size };
}

function init() {
  populateTextOptions();
  pickText(0);
  renderKeyboard();
  bindEvents();
  resetTest();
}

function bindEvents() {
  els.languageSelect.addEventListener("change", () => {
    state.language = els.languageSelect.value;
    state.textIndex = 0;
    document.documentElement.lang = state.language;
    populateTextOptions();
    pickText(0);
    renderKeyboard();
  });

  els.textSelect.addEventListener("change", () => {
    pickText(Number(els.textSelect.value));
  });

  els.startBtn.addEventListener("click", startTest);
  els.restartBtn.addEventListener("click", resetTest);
  els.randomBtn.addEventListener("click", chooseRandomText);
  els.overlayRestartBtn.addEventListener("click", resetTest);

  document.addEventListener("keydown", handleKeydown);

  els.keyboard.addEventListener("pointerdown", (event) => {
    const keyButton = event.target.closest(".key");
    if (!keyButton) return;

    const rawKey = keyButton.dataset.rawKey;
    flashPressedKey(rawKey);
    handleInputKey(rawKey);
  });
}

function populateTextOptions() {
  els.textSelect.innerHTML = "";

  TEXTS[state.language].forEach((_, index) => {
    const option = document.createElement("option");
    option.value = String(index);
    option.textContent = `Текст ${index + 1}`;
    els.textSelect.append(option);
  });
}

function pickText(index) {
  state.textIndex = index;
  state.target = TEXTS[state.language][index];
  els.textSelect.value = String(index);
  resetTest();
}

function chooseRandomText() {
  const texts = TEXTS[state.language];
  let nextIndex = Math.floor(Math.random() * texts.length);

  if (texts.length > 1 && nextIndex === state.textIndex) {
    nextIndex = (nextIndex + 1) % texts.length;
  }

  pickText(nextIndex);
}

function resetTest() {
  clearInterval(state.timerId);
  stopErrorPauseMonitor();
  state.typed = "";
  state.mistakes = 0;
  state.keyAttempts = 0;
  state.correctAttempts = 0;
  state.started = false;
  state.finished = false;
  state.startTime = 0;

  els.runnerTrack.classList.remove("is-running", "is-paused", "needs-correction");
  els.sessionStatus.textContent = "готово";
  els.sessionStatus.className = "status-pill";
  els.resultPanel.hidden = true;
  els.finishOverlay.hidden = true;
  els.pressedKey.textContent = "немає";
  els.startBtn.disabled = false;

  renderPrompt();
  updateStats();
  updateNextKey();
}

function startTest() {
  if (state.started || state.finished) return;

  state.started = true;
  state.startTime = performance.now();
  els.startBtn.disabled = true;
  els.sessionStatus.textContent = "набір";
  els.sessionStatus.className = "status-pill is-running";
  els.runnerTrack.classList.remove("is-running", "is-paused");
  void els.runnerTrack.offsetWidth;
  els.runnerTrack.classList.add("is-running");
  updateStats();
  startErrorPauseMonitor();

  state.timerId = setInterval(tick, 150);
}

function tick() {
  if (!state.started || state.finished) return;

  const elapsed = (performance.now() - state.startTime) / 1000;

  if (elapsed >= TEST_SECONDS) {
    finishTest("time");
    return;
  }

  updateStats();
}

function handleKeydown(event) {
  flashPressedKey(event.key);

  if (!state.started || state.finished) {
    if (event.key === "Enter" && !state.started) {
      event.preventDefault();
      startTest();
    }
    return;
  }

  if (event.ctrlKey || event.metaKey) return;

  if (["Tab", "Enter", " "].includes(event.key) || event.key.length === 1) {
    event.preventDefault();
  }

  handleInputKey(event.key);
}

function handleInputKey(rawKey) {
  if (!state.started || state.finished) return;

  if (rawKey === "Backspace") {
    state.typed = state.typed.slice(0, -1);
    renderPrompt();
    updateStats();
    updateNextKey();
    updateSessionStatus();
    return;
  }

  if (["Shift", "Control", "Alt", "Meta", "CapsLock", "Tab", "Enter"].includes(rawKey)) {
    return;
  }

  if (rawKey.length !== 1 || state.typed.length >= state.target.length) return;
  if (hasBlockingError()) {
    flashBlockingError();
    return;
  }

  const position = state.typed.length;
  const expectedCharacter = state.target[position];
  state.keyAttempts += 1;
  state.typed += rawKey;

  if (rawKey === expectedCharacter) {
    state.correctAttempts += 1;
  } else {
    state.mistakes += 1;
  }

  renderPrompt();
  updateStats();
  updateNextKey();
  updateSessionStatus();

  if (state.typed.length >= state.target.length && !hasBlockingError()) {
    finishTest("complete");
  }
}

function finishTest(reason) {
  clearInterval(state.timerId);
  stopErrorPauseMonitor();
  state.finished = true;
  state.started = false;
  els.startBtn.disabled = false;
  els.runnerTrack.classList.add("is-paused");
  els.sessionStatus.textContent = reason === "time" ? "час вийшов" : "завершено";
  els.sessionStatus.className = "status-pill is-finished";

  const metrics = getMetrics();
  els.resultPanel.hidden = false;
  els.resultTitle.textContent = reason === "time" ? "Час вийшов" : "Текст завершено";
  els.resultText.textContent = `${metrics.lettersPerMinute} букв/хв, точність ${metrics.accuracy}%, помилок ${state.mistakes}.`;

  if (reason === "time") {
    els.overlaySpeed.textContent = String(metrics.lettersPerMinute);
    els.overlayDetails.textContent = `Точність ${metrics.accuracy}%, помилок ${state.mistakes}, набрано ${metrics.correctLetters} правильних букв.`;
    els.finishOverlay.hidden = false;
  }

  updateStats();
}

function renderPrompt() {
  renderRunnerText();

  if (!els.promptText) return;

  const fragment = document.createDocumentFragment();
  const firstErrorIndex = getFirstErrorIndex();

  [...state.target].forEach((character, index) => {
    const span = document.createElement("span");
    span.textContent = character;

    if (character === " ") {
      span.classList.add("space-char");
      span.textContent = "\u00a0";
    }

    if (index < state.typed.length) {
      span.classList.add(state.typed[index] === character ? "correct" : "wrong");
    }

    if (index === firstErrorIndex) {
      span.classList.add("needs-fix");
    }

    if (index === state.typed.length && !state.finished && firstErrorIndex === -1) {
      span.classList.add("current");
    }

    fragment.append(span);
  });

  els.promptText.replaceChildren(fragment);
}

function renderRunnerText() {
  const fragment = document.createDocumentFragment();
  const firstErrorIndex = getFirstErrorIndex();

  [...state.target].forEach((character, index) => {
    const span = document.createElement("span");
    span.textContent = character === " " ? "\u00a0" : character;
    span.dataset.index = String(index);

    if (character === " ") {
      span.classList.add("space-char");
    }

    if (index < state.typed.length) {
      span.classList.add(state.typed[index] === character ? "correct" : "wrong");
    }

    if (index === firstErrorIndex) {
      span.classList.add("needs-fix");
    }

    if (index === state.typed.length && !state.finished && firstErrorIndex === -1) {
      span.classList.add("current");
    }

    fragment.append(span);
  });

  els.runnerText.replaceChildren(fragment);
}

function renderKeyboard() {
  keyRegistry = new Map();
  els.keyboard.innerHTML = "";
  els.layoutName.textContent = LANGUAGE_LABELS[state.language];

  LAYOUTS[state.language].forEach((row) => {
    const rowElement = document.createElement("div");
    rowElement.className = "keyboard-row";

    row.forEach((item) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = `key ${item.size}`.trim();
      button.textContent = item.label;
      button.dataset.rawKey = item.value;
      button.setAttribute("aria-label", formatKey(item.value));

      const normalized = normalizeKey(item.value);
      const registered = keyRegistry.get(normalized) || [];
      registered.push(button);
      keyRegistry.set(normalized, registered);

      rowElement.append(button);
    });

    els.keyboard.append(rowElement);
  });

  updateNextKey();
}

function flashPressedKey(rawKey) {
  const label = formatKey(rawKey);
  els.pressedKey.textContent = label;

  document
    .querySelectorAll(".key.is-pressed")
    .forEach((keyElement) => keyElement.classList.remove("is-pressed"));

  const matches = keyRegistry.get(normalizeKey(rawKey));
  if (matches) {
    matches.forEach((keyElement) => keyElement.classList.add("is-pressed"));
  }

  clearTimeout(state.pressedTimer);
  state.pressedTimer = setTimeout(() => {
    document
      .querySelectorAll(".key.is-pressed")
      .forEach((keyElement) => keyElement.classList.remove("is-pressed"));
  }, 170);
}

function updateNextKey() {
  document
    .querySelectorAll(".key.is-next")
    .forEach((keyElement) => keyElement.classList.remove("is-next"));

  if (hasBlockingError()) {
    els.nextKey.textContent = "Backspace";
    const backspaceKeys = keyRegistry.get(normalizeKey("Backspace"));
    if (backspaceKeys) {
      backspaceKeys.forEach((keyElement) => keyElement.classList.add("is-next"));
    }
    return;
  }

  const nextCharacter = state.target[state.typed.length];

  if (!nextCharacter) {
    els.nextKey.textContent = "немає";
    return;
  }

  els.nextKey.textContent = formatKey(nextCharacter);
  const matches = keyRegistry.get(normalizeKey(nextCharacter));
  if (matches) {
    matches.forEach((keyElement) => keyElement.classList.add("is-next"));
  }
}

function updateStats() {
  const metrics = getMetrics();

  els.timeLeft.textContent = String(metrics.remaining);
  els.timeLabel.textContent = `${metrics.remaining} сек`;
  els.speedValue.textContent = `${metrics.lettersPerMinute} букв/хв`;
  els.accuracyValue.textContent = `${metrics.accuracy}%`;
  els.errorsValue.textContent = String(state.mistakes);
  els.progressValue.textContent = `${state.typed.length}/${state.target.length}`;
  els.progressFill.style.width = `${metrics.progress}%`;
  els.timerFace.style.setProperty("--time-progress", `${metrics.timeProgress}%`);
}

function getMetrics() {
  const now = performance.now();
  const elapsed = state.startTime ? Math.min(TEST_SECONDS, (now - state.startTime) / 1000) : 0;
  const remaining = state.finished
    ? Math.max(0, TEST_SECONDS - Math.floor(elapsed))
    : Math.max(0, TEST_SECONDS - Math.floor(elapsed));
  const correctLetters = countCorrectLetters();
  const typedLength = state.typed.length;
  const accuracy =
    state.keyAttempts === 0
      ? 100
      : Math.round((state.correctAttempts / state.keyAttempts) * 100);
  const minutes = Math.max(elapsed / 60, 1 / 60);
  const lettersPerMinute = Math.round(correctLetters / minutes);
  const progress = state.target.length === 0 ? 0 : (typedLength / state.target.length) * 100;
  const timeProgress = Math.min(100, (elapsed / TEST_SECONDS) * 100);

  return {
    remaining,
    accuracy,
    lettersPerMinute,
    correctLetters,
    progress: Math.min(100, progress),
    timeProgress,
  };
}

function getFirstErrorIndex() {
  for (let index = 0; index < state.typed.length; index += 1) {
    if (state.typed[index] !== state.target[index]) {
      return index;
    }
  }

  return -1;
}

function hasBlockingError() {
  return getFirstErrorIndex() !== -1;
}

function updateSessionStatus() {
  if (!state.started || state.finished) return;

  if (hasBlockingError()) {
    clearHoldReleaseTimer();
    els.sessionStatus.textContent = "виправте помилку";
    els.sessionStatus.className = "status-pill is-error";
    startErrorPauseMonitor();
    return;
  }

  if (state.errorHold) {
    if (isHeldWordCompleted()) {
      scheduleHoldRelease();
      return;
    }

    clearHoldReleaseTimer();
    els.sessionStatus.textContent = "допишіть слово";
    els.sessionStatus.className = "status-pill is-error";
    pauseRunnerForError(true);
    return;
  }

  els.sessionStatus.textContent = "набір";
  els.sessionStatus.className = "status-pill is-running";
  startErrorPauseMonitor();
}

function pauseRunnerForError(shouldPause) {
  if (!state.started || state.finished) return;

  els.runnerTrack.classList.toggle("is-paused", shouldPause);
}

function startErrorPauseMonitor() {
  if (!state.started || state.finished) return;

  if (state.errorHold) {
    pauseRunnerForError(true);
    return;
  }

  if (state.errorMonitorId) return;

  const watchErrorPosition = () => {
    state.errorMonitorId = null;

    if (!state.started || state.finished) {
      return;
    }

    if (state.errorHold) {
      pauseRunnerForError(true);
      return;
    }

    const holdRange = getPendingBoundaryHoldRange();
    if (holdRange) {
      state.errorHold = true;
      state.heldWordEndIndex = holdRange.endIndex;
      pauseRunnerForError(true);
      updateSessionStatus();
      return;
    }

    state.errorMonitorId = requestAnimationFrame(watchErrorPosition);
  };

  state.errorMonitorId = requestAnimationFrame(watchErrorPosition);
}

function stopErrorPauseMonitor() {
  if (state.errorMonitorId) {
    cancelAnimationFrame(state.errorMonitorId);
    state.errorMonitorId = null;
  }

  clearHoldReleaseTimer();
  state.errorHold = false;
  state.heldWordEndIndex = -1;
  pauseRunnerForError(false);
}

function clearHoldReleaseTimer() {
  if (!state.holdReleaseTimerId) return;

  clearTimeout(state.holdReleaseTimerId);
  state.holdReleaseTimerId = null;
}

function scheduleHoldRelease() {
  if (state.holdReleaseTimerId) return;

  els.sessionStatus.textContent = "запас 2 сек";
  els.sessionStatus.className = "status-pill is-running";
  pauseRunnerForError(true);

  state.holdReleaseTimerId = setTimeout(() => {
    state.holdReleaseTimerId = null;

    if (!state.started || state.finished || hasBlockingError() || !isHeldWordCompleted()) {
      updateSessionStatus();
      return;
    }

    state.errorHold = false;
    state.heldWordEndIndex = -1;
    els.sessionStatus.textContent = "набір";
    els.sessionStatus.className = "status-pill is-running";
    pauseRunnerForError(false);
    startErrorPauseMonitor();
  }, HOLD_AFTER_WORD_MS);
}

function isHeldWordCompleted() {
  if (!state.errorHold || state.heldWordEndIndex < 0) return true;
  if (state.typed.length < state.heldWordEndIndex) return false;

  for (let index = 0; index < state.heldWordEndIndex; index += 1) {
    if (state.typed[index] !== state.target[index]) {
      return false;
    }
  }

  return true;
}

function getWordEndIndex(index) {
  if (index < 0) return state.typed.length;

  if (!isWordCharacter(state.target[index])) {
    return index + 1;
  }

  let end = index + 1;
  while (end < state.target.length && isWordCharacter(state.target[end])) {
    end += 1;
  }

  return end;
}

function getWordStartIndex(index) {
  if (index < 0) return 0;

  if (!isWordCharacter(state.target[index])) {
    return index;
  }

  let start = index;
  while (start > 0 && isWordCharacter(state.target[start - 1])) {
    start -= 1;
  }

  return start;
}

function getWordRange(index) {
  return {
    startIndex: getWordStartIndex(index),
    endIndex: getWordEndIndex(index),
  };
}

function getPendingBoundaryHoldRange() {
  const errorIndex = getFirstErrorIndex();

  if (errorIndex !== -1) {
    const range = getWordRange(errorIndex);
    return isRunnerIndexAtBoundary(range.startIndex) ? range : null;
  }

  const pendingRange = getCurrentPendingWordRange();
  if (!pendingRange) return null;

  return isRunnerIndexAtBoundary(pendingRange.startIndex) ? pendingRange : null;
}

function getCurrentPendingWordRange() {
  let index = state.typed.length;

  while (index < state.target.length && !isWordCharacter(state.target[index])) {
    index += 1;
  }

  if (index >= state.target.length) return null;

  const range = getWordRange(index);
  return state.typed.length < range.endIndex ? range : null;
}

function isWordCharacter(character) {
  return /\p{L}|['’ʼ-]/u.test(character);
}

function isRunnerIndexAtBoundary(index) {
  const element = els.runnerText.querySelector(`[data-index="${index}"]`);
  if (!element) return false;

  const errorBox = element.getBoundingClientRect();
  const trackBox = els.runnerTrack.getBoundingClientRect();

  return errorBox.left <= trackBox.left + 18;
}

function flashBlockingError() {
  const correctionTarget = els.promptText || els.runnerTrack;

  correctionTarget.classList.remove("needs-correction");
  void correctionTarget.offsetWidth;
  correctionTarget.classList.add("needs-correction");

  setTimeout(() => {
    correctionTarget.classList.remove("needs-correction");
  }, 210);
}

function countCorrectLetters() {
  let correctLetters = 0;

  for (let index = 0; index < state.typed.length; index += 1) {
    if (state.typed[index] === state.target[index] && isLetter(state.target[index])) {
      correctLetters += 1;
    }
  }

  return correctLetters;
}

function isLetter(character) {
  return /\p{L}/u.test(character);
}

function normalizeKey(rawKey) {
  if (rawKey === " " || rawKey === "Spacebar") return "space";
  return String(rawKey).toLowerCase();
}

function formatKey(rawKey) {
  if (rawKey === " " || rawKey === "Spacebar") return "Пробіл";

  const labels = {
    Backspace: "Backspace",
    CapsLock: "Caps",
    Control: "Ctrl",
    Escape: "Esc",
    Meta: "Meta",
    Shift: "Shift",
    Tab: "Tab",
    Enter: "Enter",
    Alt: "Alt",
  };

  return labels[rawKey] || String(rawKey);
}

init();
