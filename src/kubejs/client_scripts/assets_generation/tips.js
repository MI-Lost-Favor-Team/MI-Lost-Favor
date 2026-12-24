const MILF_TIP_TITLES = {
    tip: { color: "#9ea5d6", ru: "Совет", en: "Tip" },
    warning: { color: "#e06c75", ru: "Осторожно", en: "Careful" },
    hotkey: { color: "#e5c07b", ru: "Горячая клавиша", en: "Hotkey" },
    whisper: { color: "#b48ead", ru: "Шёпот", en: "A whisper" }
}

const MILF_TIPS = [
    {
        id: "radial_menu", kind: "hotkey",
        ru: "Нажмите <keyword>R</keyword> - в радиальном меню собраны почти все важные горячие клавиши пака.",
        en: "Press <keyword>R</keyword> - the radial menu holds almost every important hotkey in the pack."
    },
    {
        id: "emi_recipes", kind: "tip",
        ru: "Рецепты здесь сильно переделаны. Не верьте вики - смотрите в <keyword>EMI</keyword>.",
        en: "Recipes here are heavily changed. Don't trust the wiki - check <keyword>EMI</keyword>."
    },
    {
        id: "ore_samples", kind: "tip",
        ru: "Руда лежит жилами. Ищите <nature>образцы руды</nature> на поверхности - жила где-то прямо под ними.",
        en: "Ore comes in veins. Look for <nature>ore samples</nature> on the surface - the vein is somewhere below."
    },
    {
        id: "hidden_world", kind: "whisper",
        ru: "Мир многое <glitch frequency=0.6 shiftChance=0.05>скрывает от вас</glitch>: руду, предметы, рецепты в EMI. С каждым шагом вперёд проступает всё больше.",
        en: "The world <glitch frequency=0.6 shiftChance=0.05>hides a lot from you</glitch>: ores, items, recipes in EMI. With every step forward, more comes into view."
    },
    {
        id: "ore_height", kind: "tip",
        ru: "Наведите на руду в <keyword>EMI</keyword> - там видно, на какой высоте она генерируется.",
        en: "Hover over an ore in <keyword>EMI</keyword> to see at what height it generates."
    },
    {
        id: "stone_nose", kind: "tip",
        ru: "Каменный нос ничего не учуял? Значит, залежей рядом просто нет. Ищите <nature>образцы руды</nature> или отойдите подальше.",
        en: "The stone nose smelled nothing? Then there's simply no ore nearby. Look for <nature>ore samples</nature> or move further away."
    },
    {
        id: "wrench", kind: "warning",
        ru: "Машину, сломанную гаечным ключом, не вернуть. Снимайте машины <warning>киркой</warning>.",
        en: "A machine broken with a wrench is gone for good. Use a <warning>pickaxe</warning> to pick machines up."
    },
    {
        id: "locked_chests", kind: "tip",
        ru: "Сундуки с добычей заперты. Чем чище пройдёте мини-игру <keyword>Clavis</keyword>, тем богаче лут - почти вдвое при идеальном взломе.",
        en: "Loot chests are locked. The better you do in the <keyword>Clavis</keyword> minigame, the richer the loot - almost double for a perfect pick."
    },
    {
        id: "nutrition", kind: "tip",
        ru: "Тир питания определяет <warning>самая слабая</warning> из пяти групп еды. Одна заброшенная группа тянет вниз всё.",
        en: "Your nutrition tier is set by the <warning>weakest</warning> of the five food groups. One neglected group drags everything down."
    },
    {
        id: "nutrition_dimensions", kind: "tip", advancements: ["minecraft:story/enter_the_nether", "minecraft:story/enter_the_end"],
        ru: "В <flame>Аду</flame> и <soul>Энде</soul> питательные вещества тратятся быстрее. Берите в дорогу разную еду.",
        en: "Nutrients drain faster in the <flame>Nether</flame> and the <soul>End</soul>. Pack a varied lunch."
    },
    {
        id: "quest_shapes", kind: "tip",
        ru: "<keyword>Шестерёнка</keyword> на квесте - основной, его нужно пройти. <positive>Сердечко</positive> - очень полезный. Остальные формы - просто украшение.",
        en: "A <keyword>gear</keyword> quest is a main one - you need it. A <positive>heart</positive> is very useful. Other shapes are just decoration."
    },
    {
        id: "boss_checklist", kind: "hotkey",
        ru: "Все боссы пака с дропом и условиями появления - в <keyword>списке боссов</keyword>, он открывается из радиального меню на <keyword>R</keyword>.",
        en: "Every boss in the pack, with drops and spawn conditions, is in the <keyword>Boss Checklist</keyword> - open it from the radial menu on <keyword>R</keyword>."
    },
    {
        id: "trash_slot", kind: "hotkey",
        ru: "<keyword>T</keyword> открывает слот мусора. А <keyword>Ё</keyword> над предметом сразу выкидывает его туда и заносит в чёрный список.",
        en: "<keyword>T</keyword> opens the trash slot. <keyword>`</keyword> over an item throws it straight in and blacklists it."
    },
    {
        id: "findme", kind: "hotkey",
        ru: "<keyword>Y</keyword> на предмете в инвентаре или EMI подсвечивает такие же в ближайших сундуках.",
        en: "<keyword>Y</keyword> on an item in your inventory or EMI highlights matching items in nearby chests."
    },
    {
        id: "pings", kind: "hotkey",
        ru: "<keyword>Средняя кнопка мыши</keyword> ставит пинг, его видят все в измерении. Зажмите - откроется колесо пингов.",
        en: "<keyword>Middle mouse</keyword> places a ping everyone in the dimension can see. Hold it for the ping wheel."
    },
    {
        id: "small_hotkeys", kind: "hotkey",
        ru: "<keyword>L</keyword> - показать предмет в чате. <keyword>P</keyword> - положить предмет на блок. <keyword>G</keyword> - приблизить вид. <keyword>C</keyword> - ползти.",
        en: "<keyword>L</keyword> - show an item in chat. <keyword>P</keyword> - place an item on a block. <keyword>G</keyword> - zoom. <keyword>C</keyword> - crawl."
    },
    {
        id: "atlas", kind: "tip",
        ru: "Карта работает, только пока <keyword>Атлас</keyword> лежит в инвентаре. Без него новая местность не записывается.",
        en: "The map only works while the <keyword>Atlas</keyword> is in your inventory. Without it, new terrain isn't recorded."
    },
    {
        id: "atlas_block_markers", kind: "hotkey",
        ru: "<keyword>ПКМ</keyword> пустой рукой по <blood>спавнеру</blood>, <magic>цветущему аметисту, цитрину, топазу, лунокамню</magic> или <nature>образцу руды</nature> отмечает его на карте <keyword>Атласа</keyword>. На метке спавнера будет видно, какого моба он призывает. <keyword>Shift + ПКМ</keyword> <warning>убирает</warning> метку.",
        en: "<keyword>RMB</keyword> with an empty hand on a <blood>spawner</blood>, <magic>budding amethyst, citrine, topaz, moonstone</magic> or an <nature>ore sample</nature> marks it on the <keyword>Atlas</keyword> map. A spawner's marker shows which mob it summons. <keyword>Shift + RMB</keyword> <warning>removes</warning> the marker."
    },
    {
        id: "atlas_node_markers", kind: "tip",
        ru: "Изученный <keyword>таумометром</keyword> <magic>узел ауры</magic> <wave amplitude=0.5 frequency=0.3>сам ложится на карту</wave> <keyword>Атласа</keyword>, вместе с типом и аспектами. Метка потерялась? Наденьте <property>очки откровения</property> и нажмите по узлу <keyword>ПКМ</keyword>.",
        en: "An <magic>aura node</magic> studied with a <keyword>thaumometer</keyword> <wave amplitude=0.5 frequency=0.3>maps itself</wave> on the <keyword>Atlas</keyword>, type and aspects included. Lost the marker? Put on <property>Goggles of Revealing</property> and <keyword>RMB</keyword> the node."
    },
    {
        id: "little_joys", kind: "tip",
        ru: "Заметили на земле метку-крестик? Это <nature>место для раскопок</nature> - разройте его, там спрятан небольшой клад. А если при сборе урожая вокруг вдруг <wiggle amplitude=0.5 frequency=1.0 phase=1.0>рассыпалась добыча</wiggle> - успейте подобрать всё, пока не вышло время.",
        en: "See a cross mark on the ground? That's a <nature>dig spot</nature> - dig it up for a small treasure. And if your harvest suddenly <wiggle amplitude=0.5 frequency=1.0 phase=1.0>scatters loot</wiggle> all around, grab every drop before time runs out."
    },
    {
        id: "chunk_loaders", kind: "tip",
        ru: "Один игрок держит загруженными до <keyword>9 чанков</keyword> на все свои загрузчики. Не заходили на сервер 7 дней - они выключатся.",
        en: "One player can keep up to <keyword>9 chunks</keyword> loaded across all their loaders. Stay offline for 7 days and they shut off."
    },
    {
        id: "champions", kind: "warning",
        ru: "Цветные искры вокруг моба - это <warning>чемпион</warning>. Посмотрите на него: вверху появятся ранг и способности. Прочитайте их до драки.",
        en: "Colored sparks around a mob mean a <warning>champion</warning>. Look at it to see its rank and abilities at the top. Read them before the fight."
    },
    {
        id: "champions_frontier", kind: "tip", advancements: ["apotheosis:progression/frontier"],
        ru: "Чемпионы с 4-го ранга иногда оставляют <magic>артефакт</magic>, а в карманах у них водится орихалк.",
        en: "Champions of rank 4 and up sometimes drop an <magic>artifact</magic>, and their pockets often hold orichalcum."
    },
    {
        id: "nutrition_streak", kind: "tip",
        ru: "Держите высокий тир питания несколько дней подряд - получите <positive>бонусный эффект</positive>. Он живёт, пока вы держите диету, и пропадает после смерти.",
        en: "Keep a high nutrition tier for several days in a row to earn a <positive>bonus effect</positive>. It lasts while you keep the diet and is lost on death."
    },
    {
        id: "wrench_preview", kind: "tip",
        ru: "Возьмите <keyword>гаечный ключ</keyword> и поставьте главный блок мультиблока - игра покажет, как достроить остальное.",
        en: "Hold a <keyword>wrench</keyword> and place a multiblock's main block - the game shows how to build the rest."
    },
    {
        id: "armor_swap", kind: "hotkey",
        ru: "<keyword>ПКМ</keyword> по броне в руке надевает её сразу, с заменой. <keyword>Shift + ПКМ</keyword> по стойке для брони меняет весь комплект.",
        en: "<keyword>RMB</keyword> with armor in hand swaps it on instantly. <keyword>Shift + RMB</keyword> on an armor stand swaps the whole set."
    },
    {
        id: "easy_harvest", kind: "hotkey",
        ru: "<keyword>ПКМ</keyword> по созревшей культуре собирает урожай и сразу сажает её заново.",
        en: "<keyword>RMB</keyword> on a fully grown crop harvests it and replants it right away."
    },
    {
        id: "item_locks", kind: "hotkey",
        ru: "Зажмите <keyword>C</keyword> и кликните по слоту в инвентаре - он заблокируется, и предмет не сдвинется случайно. <keyword>B</keyword> - обойти блокировку.",
        en: "Hold <keyword>C</keyword> and click an inventory slot to lock it so the item never moves by accident. <keyword>B</keyword> bypasses the lock."
    },
    {
        id: "trade_cycling", kind: "tip",
        ru: "Сделки жителя, с которым ещё не торговали, можно <keyword>сменить</keyword> прямо в окне торговли. Если кнопки нет - жмите <keyword>C</keyword>.",
        en: "A villager you haven't traded with yet can have their offers <keyword>rerolled</keyword> right in the trade screen. No button? Press <keyword>C</keyword>."
    },
    {
        id: "once_per_game", kind: "whisper",
        ru: "Некоторые реликвии мир дарит <magic>лишь однажды</magic>: каждый игрок находит их только раз за всю игру. Берегите их.",
        en: "Some relics the world grants <magic>only once</magic>: each player finds them a single time per playthrough. Take care of them."
    },
    {
        id: "discord", kind: "tip",
        ru: "Нашли баг или есть идея? Заходите в наш <keyword>Discord</keyword> - кнопка есть в главном меню.",
        en: "Found a bug or have an idea? Join our <keyword>Discord</keyword> - there's a button in the main menu."
    },
    {
        id: "bridging", kind: "hotkey",
        ru: "Блоки можно ставить в проём перед собой, над или под блоком, даже не видя его грани. Режим включается в радиальном меню на <keyword>R</keyword>.",
        en: "You can place blocks into a gap in front of, above or below a block, even without seeing its face. Toggle it in the radial menu on <keyword>R</keyword>."
    },
    {
        id: "horses", kind: "tip",
        ru: "Оседланная лошадь умеет <aqua>плавать</aqua> - жмите прыжок в воде. А ещё лошади помещаются в лодки.",
        en: "A saddled horse can <aqua>swim</aqua> - press jump in water. Horses also fit into boats."
    },
    {
        id: "animal_cages", kind: "tip",
        ru: "Разводите животных в <nature>клетках</nature>, а не толпой в загоне. Результат тот же, а сервер не тормозит.",
        en: "Breed animals in <nature>cages</nature> instead of a crowded pen. Same result, and the server stays smooth."
    },
    {
        id: "bounty_board", kind: "tip",
        ru: "В деревнях висят <keyword>доски заданий</keyword>: принести предмет или убить мобов за награду. Выполнили - ПКМ по доске, и награда ваша.",
        en: "Villages have <keyword>bounty boards</keyword>: bring an item or slay some mobs for a reward. Done? RMB the board to claim it."
    },
    {
        id: "decrees", kind: "whisper",
        ru: "<named>Указы</named> решают, какие задания появятся на доске. Повесьте до трёх - и новые задания смешают цели и награды из всех.",
        en: "<named>Decrees</named> decide which bounties show up on a board. Hang up to three, and new bounties mix goals and rewards from all of them."
    },
    {
        id: "something_changed", kind: "whisper",
        ru: "Увидели надпись <wiggle amplitude=0.5 frequency=1.0 phase=1.0>\"Вы чувствуете, что что-то изменилось...\"</wiggle>? Значит, мир открыл вам что-то новое. Осмотритесь.",
        en: "Saw the message <wiggle amplitude=0.5 frequency=1.0 phase=1.0>\"You feel like something has changed...\"</wiggle>? The world has opened something new to you. Look around."
    },
    {
        id: "radial_rewards", kind: "hotkey",
        ru: "Радиальное меню на <keyword>R</keyword> растёт вместе с вами: некоторые квесты дарят новые кнопки - кошелёк, сумку безделушек, выбор уровня мира и другие.",
        en: "The radial menu on <keyword>R</keyword> grows with you: some quests reward new buttons - money pouch, trinket pouch, world tier select and more."
    },
    {
        id: "world_tiers", kind: "tip",
        ru: "Чем выше <magic>уровень мира</magic>, тем сильнее чемпионы, но и добыча богаче: больше снаряжения с аффиксами, артефактов и орихалка.",
        en: "The higher the <magic>world tier</magic>, the tougher the champions - and the richer the loot: more affixed gear, artifacts and orichalcum."
    },
    {
        id: "special_slots", kind: "tip",
        ru: "У вас есть особые слоты безделушек: для <keyword>рюкзака</keyword>, <keyword>пояса инструментов</keyword>, <keyword>Атласа</keyword> и <flame>фонаря</flame>. Атлас там держит карты открытыми, а фонарь повиснет на поясе.",
        en: "You have special trinket slots: for a <keyword>backpack</keyword>, a <keyword>tool belt</keyword>, the <keyword>Atlas</keyword> and a <flame>lantern</flame>. The Atlas keeps your maps open there, and the lantern hangs from your belt."
    },
    {
        id: "source_nutrition", kind: "tip",
        ru: "<magic>Исток</magic> в тир питания не входит. Это отдельный бонус: еда, богатая Истоком, расширяет запас маны.",
        en: "<magic>Source</magic> doesn't count toward your nutrition tier. It's a separate bonus: Source-rich food expands your mana pool."
    },
    {
        id: "fishing_tournament", kind: "tip",
        ru: "Скучно рыбачить одному? Поставьте <aqua>турнирный стенд</aqua>: задайте правила и взнос, а победитель заберёт весь банк.",
        en: "Bored of fishing alone? Set up a <aqua>tournament stand</aqua>: pick the rules and the entry fee, and the winner takes the whole pot."
    },
    {
        id: "money_pouch", kind: "tip",
        ru: "Наденьте <keyword>кошелёк</keyword> в слот безделушек, и монеты из сундуков с добычей <wave amplitude=0.5 frequency=0.3>сами в него посыплются</wave>, едва вы откроете сундук. А монеты из инвентаря отправляются туда по <keyword>ПКМ</keyword>.",
        en: "Wear a <keyword>money pouch</keyword> in a trinket slot, and coins from loot chests <wave amplitude=0.5 frequency=0.3>pour right into it</wave> the moment you open one. Coins in your inventory go in with <keyword>RMB</keyword>."
    },
    {
        id: "glass_shard", kind: "warning",
        ru: "<keyword>Осколок стекла</keyword> съедобен. Ни одна из пяти групп питания его не признаёт, зато хрустит он <blood>бесподобно</blood>.",
        en: "A <keyword>Glass Shard</keyword> is edible. None of the five food groups will claim it, but the crunch is <blood>exquisite</blood>."
    },
    {
        id: "cauldron_dump", kind: "tip",
        ru: "Не ломайте <keyword>Ведьминский котёл</keyword>, чтобы сменить жидкость: слева от её шкалы прячется кнопка <keyword>Dump</keyword>, она <aqua>выльет всё</aqua>.",
        en: "Don't break your <keyword>Mixing Cauldron</keyword> to change the fluid: a <keyword>Dump</keyword> button hides left of the gauge and <aqua>drains it all</aqua>."
    },
]

const milfTipText = (entry, field) => entry[field] || (field === "en" ? entry.ru : null)

const milfTipKind = tip => MILF_TIP_TITLES[tip.kind] ? tip.kind : "tip"

const MILF_TIP_READING = { charsPerSecond: 13, thinkMs: 3000, minMs: 9000 }

const milfTipPlainLength = text => text ? String(text).replace(/<[^>]+>/g, "").length : 0

const milfTipCycle = tip => {
    if (tip.cycle) return tip.cycle
    let chars = Math.max(milfTipPlainLength(tip.ru), milfTipPlainLength(tip.en))
    let ms = MILF_TIP_READING.thinkMs + chars / MILF_TIP_READING.charsPerSecond * 1000
    return Math.max(MILF_TIP_READING.minMs, Math.ceil(ms / 1000) * 1000)
}

ClientEvents.generateAssets("after_mods", event => {
    MILF_TIPS.filter(tip => tip.id && milfTipText(tip, "en")).forEach(tip => {
        let json = {
            type: "tipsmod:simple",
            title: { translate: `tip.milf.title.${milfTipKind(tip)}`, color: MILF_TIP_TITLES[milfTipKind(tip)].color },
            text: { translate: `tip.milf.${tip.id}` },
            cycle_time: milfTipCycle(tip)
        }
        if (tip.advancements) json.conditions = { advancements: { any_of: tip.advancements } }
        event.json(`milf:tips/${tip.id}`, json)
    })
})

const addMilfTipsLang = (lang, field) => {
    ClientEvents.lang(lang, event => {
        Object.entries(MILF_TIP_TITLES)
            .filter(([kind, title]) => milfTipText(title, field))
            .forEach(([kind, title]) => event.add(`tip.milf.title.${kind}`, milfTipText(title, field)))
        MILF_TIPS
            .filter(tip => tip.id && milfTipText(tip, field))
            .forEach(tip => event.add(`tip.milf.${tip.id}`, milfTipText(tip, field)))
    })
}

addMilfTipsLang("ru_ru", "ru")
addMilfTipsLang("en_us", "en")
