// Verb data from the application data
const verbData = {
  table1: {
    title: "💫 Table 1: Triple Match Verbs",
    subtitle: "All three forms are exactly the same!",
    color: "#FF69B4",
    verbs: [
      {
        emoji: "🎲",
        chinese: "打賭",
        present: "bet",
        past: "bet",
        past_participle: "bet",
        present_participle: "betting",
        example: "I bet you can't finish this puzzle!"
      },
      {
        emoji: "💰",
        chinese: "出價",
        present: "bid",
        past: "bid",
        past_participle: "bid",
        present_participle: "bidding",
        example: "She bid $100 for the painting."
      },
      {
        emoji: "📻",
        chinese: "廣播",
        present: "broadcast",
        past: "broadcast",
        past_participle: "broadcast",
        present_participle: "broadcasting",
        example: "They broadcast the news every hour."
      },
      {
        emoji: "💥",
        chinese: "爆炸",
        present: "burst",
        past: "burst",
        past_participle: "burst",
        present_participle: "bursting",
        example: "The balloon burst with a loud pop!"
      },
      {
        emoji: "🎯",
        chinese: "投擲",
        present: "cast",
        past: "cast",
        past_participle: "cast",
        present_participle: "casting",
        example: "The fisherman cast his line into the water."
      },
      {
        emoji: "💵",
        chinese: "花費",
        present: "cost",
        past: "cost",
        past_participle: "cost",
        present_participle: "costing",
        example: "This dress cost me $50."
      },
      {
        emoji: "✂️",
        chinese: "切",
        present: "cut",
        past: "cut",
        past_participle: "cut",
        present_participle: "cutting",
        example: "I cut the paper with scissors."
      },
      {
        emoji: "👊",
        chinese: "打擊",
        present: "hit",
        past: "hit",
        past_participle: "hit",
        present_participle: "hitting",
        example: "She hit the ball over the fence."
      },
      {
        emoji: "🤕",
        chinese: "傷害",
        present: "hurt",
        past: "hurt",
        past_participle: "hurt",
        present_participle: "hurting",
        example: "I hurt my knee when I fell."
      },
      {
        emoji: "🙋",
        chinese: "讓",
        present: "let",
        past: "let",
        past_participle: "let",
        present_participle: "letting",
        example: "Please let me help you!"
      },
      {
        emoji: "📦",
        chinese: "放",
        present: "put",
        past: "put",
        past_participle: "put",
        present_participle: "putting",
        example: "She put the book on the shelf."
      },
      {
        emoji: "🚪",
        chinese: "放棄",
        present: "quit",
        past: "quit",
        past_participle: "quit",
        present_participle: "quitting",
        example: "He quit his job last month."
      },
      {
        emoji: "📖",
        chinese: "閱讀",
        present: "read",
        past: "read",
        past_participle: "read",
        present_participle: "reading",
        example: "I read a wonderful book yesterday."
      },
      {
        emoji: "⚙️",
        chinese: "設置",
        present: "set",
        past: "set",
        past_participle: "set",
        present_participle: "setting",
        example: "We set the table for dinner."
      },
      {
        emoji: "🍂",
        chinese: "脫落",
        present: "shed",
        past: "shed",
        past_participle: "shed",
        present_participle: "shedding",
        example: "The tree shed its leaves in autumn."
      },
      {
        emoji: "🚪",
        chinese: "關閉",
        present: "shut",
        past: "shut",
        past_participle: "shut",
        present_participle: "shutting",
        example: "Please shut the door quietly."
      },
      {
        emoji: "✂️",
        chinese: "分裂",
        present: "split",
        past: "split",
        past_participle: "split",
        present_participle: "splitting",
        example: "We split the pizza into eight slices."
      },
      {
        emoji: "🌊",
        chinese: "傳播",
        present: "spread",
        past: "spread",
        past_participle: "spread",
        present_participle: "spreading",
        example: "She spread butter on the toast."
      }
    ]
  },
  table2: {
    title: "🌈 Table 2: Special Pattern",
    subtitle: "Present and Past Same, but Past Participle Different",
    color: "#9370DB",
    verbs: [
      {
        emoji: "🥁",
        chinese: "擊敗",
        present: "beat",
        past: "beat",
        past_participle: "beaten",
        present_participle: "beating",
        example: "We beat the other team 3-1."
      }
    ]
  },
  table3: {
    title: "🦋 Table 3: Butterfly Verbs",
    subtitle: "Present and Past Participle are twins!",
    color: "#87CEEB",
    verbs: [
      {
        emoji: "🦋",
        chinese: "成為",
        present: "become",
        past: "became",
        past_participle: "become",
        present_participle: "becoming",
        example: "She became a doctor last year."
      },
      {
        emoji: "👣",
        chinese: "來",
        present: "come",
        past: "came",
        past_participle: "come",
        present_participle: "coming",
        example: "They came to my party yesterday."
      },
      {
        emoji: "🏃",
        chinese: "跑",
        present: "run",
        past: "ran",
        past_participle: "run",
        present_participle: "running",
        example: "I ran five kilometers this morning."
      }
    ]
  },
  table4: {
    title: "💝 Table 4: Twin Ending Verbs",
    subtitle: "Past and Past Participle are best friends!",
    color: "#98FB98",
    verbs: [
      {
        emoji: "🏹",
        chinese: "彎曲",
        present: "bend",
        past: "bent",
        past_participle: "bent",
        present_participle: "bending",
        example: "She bent down to pick up the coin."
      },
      {
        emoji: "🩸",
        chinese: "流血",
        present: "bleed",
        past: "bled",
        past_participle: "bled",
        present_participle: "bleeding",
        example: "My finger bled when I cut it."
      },
      {
        emoji: "🐣",
        chinese: "繁殖",
        present: "breed",
        past: "bred",
        past_participle: "bred",
        present_participle: "breeding",
        example: "They bred rabbits on their farm."
      },
      {
        emoji: "🎁",
        chinese: "帶來",
        present: "bring",
        past: "brought",
        past_participle: "brought",
        present_participle: "bringing",
        example: "He brought flowers for his mother."
      },
      {
        emoji: "🏗️",
        chinese: "建造",
        present: "build",
        past: "built",
        past_participle: "built",
        present_participle: "building",
        example: "They built a treehouse in the backyard."
      },
      {
        emoji: "🛒",
        chinese: "買",
        present: "buy",
        past: "bought",
        past_participle: "bought",
        present_participle: "buying",
        example: "I bought a new dress yesterday."
      },
      {
        emoji: "🪤",
        chinese: "抓住",
        present: "catch",
        past: "caught",
        past_participle: "caught",
        present_participle: "catching",
        example: "She caught the ball with one hand."
      },
      {
        emoji: "🤗",
        chinese: "緊貼",
        present: "cling",
        past: "clung",
        past_participle: "clung",
        present_participle: "clinging",
        example: "The child clung to her mother."
      },
      {
        emoji: "🐛",
        chinese: "爬行",
        present: "creep",
        past: "crept",
        past_participle: "crept",
        present_participle: "creeping",
        example: "The cat crept quietly toward the mouse."
      },
      {
        emoji: "🃏",
        chinese: "處理",
        present: "deal",
        past: "dealt",
        past_participle: "dealt",
        present_participle: "dealing",
        example: "He dealt the cards for the game."
      },
      {
        emoji: "⛏️",
        chinese: "挖掘",
        present: "dig",
        past: "dug",
        past_participle: "dug",
        present_participle: "digging",
        example: "We dug a hole in the garden."
      },
      {
        emoji: "🍼",
        chinese: "餵",
        present: "feed",
        past: "fed",
        past_participle: "fed",
        present_participle: "feeding",
        example: "She fed the baby at 6 AM."
      },
      {
        emoji: "❤️",
        chinese: "感覺",
        present: "feel",
        past: "felt",
        past_participle: "felt",
        present_participle: "feeling",
        example: "I felt happy when I saw my friends."
      },
      {
        emoji: "🥊",
        chinese: "打架",
        present: "fight",
        past: "fought",
        past_participle: "fought",
        present_participle: "fighting",
        example: "The soldiers fought bravely in battle."
      },
      {
        emoji: "🔍",
        chinese: "找到",
        present: "find",
        past: "found",
        past_participle: "found",
        present_participle: "finding",
        example: "I found my lost keys under the sofa."
      },
      {
        emoji: "🏃💨",
        chinese: "逃離",
        present: "flee",
        past: "fled",
        past_participle: "fled",
        present_participle: "fleeing",
        example: "The villagers fled from the storm."
      },
      {
        emoji: "✅",
        chinese: "得到",
        present: "get",
        past: "got",
        past_participle: "got",
        present_participle: "getting",
        example: "She got a perfect score on the test."
      },
      {
        emoji: "⚙️",
        chinese: "研磨",
        present: "grind",
        past: "ground",
        past_participle: "ground",
        present_participle: "grinding",
        example: "They ground the coffee beans."
      },
      {
        emoji: "🖼️",
        chinese: "懸掛",
        present: "hang",
        past: "hung",
        past_participle: "hung",
        present_participle: "hanging",
        example: "We hung the picture on the wall."
      },
      {
        emoji: "🎁",
        chinese: "有",
        present: "have",
        past: "had",
        past_participle: "had",
        present_participle: "having",
        example: "I had a wonderful birthday party."
      },
      {
        emoji: "👂",
        chinese: "聽見",
        present: "hear",
        past: "heard",
        past_participle: "heard",
        present_participle: "hearing",
        example: "Did you hear that beautiful song?"
      },
      {
        emoji: "🤲",
        chinese: "拿著",
        present: "hold",
        past: "held",
        past_participle: "held",
        present_participle: "holding",
        example: "She held the baby gently."
      },
      {
        emoji: "🔐",
        chinese: "保持",
        present: "keep",
        past: "kept",
        past_participle: "kept",
        present_participle: "keeping",
        example: "I kept my promise to help you."
      },
      {
        emoji: "🙏",
        chinese: "跪",
        present: "kneel",
        past: "knelt",
        past_participle: "knelt",
        present_participle: "kneeling",
        example: "He knelt down to tie his shoelaces."
      },
      {
        emoji: "🥚",
        chinese: "放置",
        present: "lay",
        past: "laid",
        past_participle: "laid",
        present_participle: "laying",
        example: "The hen laid three eggs today."
      },
      {
        emoji: "🎯",
        chinese: "帶領",
        present: "lead",
        past: "led",
        past_participle: "led",
        present_participle: "leading",
        example: "She led the team to victory."
      },
      {
        emoji: "🚶",
        chinese: "離開",
        present: "leave",
        past: "left",
        past_participle: "left",
        present_participle: "leaving",
        example: "They left the party early."
      },
      {
        emoji: "💳",
        chinese: "借出",
        present: "lend",
        past: "lent",
        past_participle: "lent",
        present_participle: "lending",
        example: "Can you lend me your pencil?"
      },
      {
        emoji: "💡",
        chinese: "點亮",
        present: "light",
        past: "lit",
        past_participle: "lit",
        present_participle: "lighting",
        example: "She lit the candles on the cake."
      },
      {
        emoji: "😢",
        chinese: "失去",
        present: "lose",
        past: "lost",
        past_participle: "lost",
        present_participle: "losing",
        example: "I lost my favorite toy yesterday."
      },
      {
        emoji: "🛠️",
        chinese: "製作",
        present: "make",
        past: "made",
        past_participle: "made",
        present_participle: "making",
        example: "She made a beautiful cake."
      },
      {
        emoji: "💭",
        chinese: "意思是",
        present: "mean",
        past: "meant",
        past_participle: "meant",
        present_participle: "meaning",
        example: "I meant to call you yesterday."
      },
      {
        emoji: "🤝",
        chinese: "遇見",
        present: "meet",
        past: "met",
        past_participle: "met",
        present_participle: "meeting",
        example: "I met my best friend in kindergarten."
      },
      {
        emoji: "💰",
        chinese: "支付",
        present: "pay",
        past: "paid",
        past_participle: "paid",
        present_participle: "paying",
        example: "She paid for the groceries."
      },
      {
        emoji: "💬",
        chinese: "說",
        present: "say",
        past: "said",
        past_participle: "said",
        present_participle: "saying",
        example: "He said hello to everyone."
      },
      {
        emoji: "🔎",
        chinese: "尋找",
        present: "seek",
        past: "sought",
        past_participle: "sought",
        present_participle: "seeking",
        example: "They sought help from their teacher."
      },
      {
        emoji: "🏪",
        chinese: "賣",
        present: "sell",
        past: "sold",
        past_participle: "sold",
        present_participle: "selling",
        example: "She sold her old bicycle."
      },
      {
        emoji: "📮",
        chinese: "寄",
        present: "send",
        past: "sent",
        past_participle: "sent",
        present_participle: "sending",
        example: "I sent a letter to my grandmother."
      },
      {
        emoji: "✨",
        chinese: "發光",
        present: "shine",
        past: "shone",
        past_participle: "shone",
        present_participle: "shining",
        example: "The stars shone brightly last night."
      },
      {
        emoji: "🎯",
        chinese: "射擊",
        present: "shoot",
        past: "shot",
        past_participle: "shot",
        present_participle: "shooting",
        example: "He shot an arrow at the target."
      },
      {
        emoji: "🪑",
        chinese: "坐",
        present: "sit",
        past: "sat",
        past_participle: "sat",
        present_participle: "sitting",
        example: "We sat on the beach and watched the sunset."
      },
      {
        emoji: "😴",
        chinese: "睡覺",
        present: "sleep",
        past: "slept",
        past_participle: "slept",
        present_participle: "sleeping",
        example: "I slept for eight hours last night."
      },
      {
        emoji: "🛷",
        chinese: "滑行",
        present: "slide",
        past: "slid",
        past_participle: "slid",
        present_participle: "sliding",
        example: "The children slid down the snowy hill."
      },
      {
        emoji: "💸",
        chinese: "花費",
        present: "spend",
        past: "spent",
        past_participle: "spent",
        present_participle: "spending",
        example: "We spent the day at the park."
      },
      {
        emoji: "🌀",
        chinese: "旋轉",
        present: "spin",
        past: "spun",
        past_participle: "spun",
        present_participle: "spinning",
        example: "The dancer spun around gracefully."
      },
      {
        emoji: "🧍",
        chinese: "站立",
        present: "stand",
        past: "stood",
        past_participle: "stood",
        present_participle: "standing",
        example: "Everyone stood when the queen entered."
      },
      {
        emoji: "📌",
        chinese: "黏",
        present: "stick",
        past: "stuck",
        past_participle: "stuck",
        present_participle: "sticking",
        example: "The photo stuck to the wall."
      },
      {
        emoji: "🐝",
        chinese: "叮",
        present: "sting",
        past: "stung",
        past_participle: "stung",
        present_participle: "stinging",
        example: "A bee stung me on my arm."
      },
      {
        emoji: "⚡",
        chinese: "打擊",
        present: "strike",
        past: "struck",
        past_participle: "struck",
        present_participle: "striking",
        example: "Lightning struck the tree."
      },
      {
        emoji: "🧹",
        chinese: "掃",
        present: "sweep",
        past: "swept",
        past_participle: "swept",
        present_participle: "sweeping",
        example: "She swept the floor clean."
      },
      {
        emoji: "🎢",
        chinese: "擺盪",
        present: "swing",
        past: "swung",
        past_participle: "swung",
        present_participle: "swinging",
        example: "The monkey swung from tree to tree."
      },
      {
        emoji: "👨‍🏫",
        chinese: "教",
        present: "teach",
        past: "taught",
        past_participle: "taught",
        present_participle: "teaching",
        example: "Mrs. Smith taught us English."
      },
      {
        emoji: "🗣️",
        chinese: "告訴",
        present: "tell",
        past: "told",
        past_participle: "told",
        present_participle: "telling",
        example: "She told me a funny story."
      },
      {
        emoji: "🤔",
        chinese: "想",
        present: "think",
        past: "thought",
        past_participle: "thought",
        present_participle: "thinking",
        example: "I thought about you all day."
      },
      {
        emoji: "💡",
        chinese: "了解",
        present: "understand",
        past: "understood",
        past_participle: "understood",
        present_participle: "understanding",
        example: "She understood the math problem easily."
      },
      {
        emoji: "🏆",
        chinese: "贏",
        present: "win",
        past: "won",
        past_participle: "won",
        present_participle: "winning",
        example: "Our team won the championship!"
      },
      {
        emoji: "🌀",
        chinese: "纏繞",
        present: "wind",
        past: "wound",
        past_participle: "wound",
        present_participle: "winding",
        example: "She wound the string around the spool."
      }
    ]
  },
  table5: {
    title: "🌟 Table 5: Rainbow Verbs",
    subtitle: "All three forms are different - like a rainbow!",
    color: "linear-gradient(to right, #FF6B9D, #C44569, #A8E6CF, #FFD93D, #6BCB77)",
    verbs: [
      {
        emoji: "✨",
        chinese: "是",
        present: "be",
        past: "was/were",
        past_participle: "been",
        present_participle: "being",
        example: "She was very happy yesterday."
      },
      {
        emoji: "🐻",
        chinese: "承受",
        present: "bear",
        past: "bore",
        past_participle: "born",
        present_participle: "bearing",
        example: "She bore the pain bravely."
      },
      {
        emoji: "🎬",
        chinese: "開始",
        present: "begin",
        past: "began",
        past_participle: "begun",
        present_participle: "beginning",
        example: "The movie began at 7 PM."
      },
      {
        emoji: "🦷",
        chinese: "咬",
        present: "bite",
        past: "bit",
        past_participle: "bitten",
        present_participle: "biting",
        example: "The dog bit the mailman."
      },
      {
        emoji: "💨",
        chinese: "吹",
        present: "blow",
        past: "blew",
        past_participle: "blown",
        present_participle: "blowing",
        example: "The wind blew my hat away."
      },
      {
        emoji: "💔",
        chinese: "打破",
        present: "break",
        past: "broke",
        past_participle: "broken",
        present_participle: "breaking",
        example: "I broke my favorite cup."
      },
      {
        emoji: "✅",
        chinese: "選擇",
        present: "choose",
        past: "chose",
        past_participle: "chosen",
        present_participle: "choosing",
        example: "She chose the pink dress."
      },
      {
        emoji: "✔️",
        chinese: "做",
        present: "do",
        past: "did",
        past_participle: "done",
        present_participle: "doing",
        example: "I did my homework yesterday."
      },
      {
        emoji: "🎨",
        chinese: "畫",
        present: "draw",
        past: "drew",
        past_participle: "drawn",
        present_participle: "drawing",
        example: "She drew a beautiful picture."
      },
      {
        emoji: "🥤",
        chinese: "喝",
        present: "drink",
        past: "drank",
        past_participle: "drunk",
        present_participle: "drinking",
        example: "He drank all the juice."
      },
      {
        emoji: "🚗",
        chinese: "開車",
        present: "drive",
        past: "drove",
        past_participle: "driven",
        present_participle: "driving",
        example: "My dad drove us to school."
      },
      {
        emoji: "🍽️",
        chinese: "吃",
        present: "eat",
        past: "ate",
        past_participle: "eaten",
        present_participle: "eating",
        example: "We ate pizza for dinner."
      },
      {
        emoji: "🍂",
        chinese: "跌倒",
        present: "fall",
        past: "fell",
        past_participle: "fallen",
        present_participle: "falling",
        example: "The leaves fell from the tree."
      },
      {
        emoji: "✈️",
        chinese: "飛",
        present: "fly",
        past: "flew",
        past_participle: "flown",
        present_participle: "flying",
        example: "The bird flew high in the sky."
      },
      {
        emoji: "🚫",
        chinese: "禁止",
        present: "forbid",
        past: "forbade",
        past_participle: "forbidden",
        present_participle: "forbidding",
        example: "Her parents forbade her to go out late."
      },
      {
        emoji: "🤦",
        chinese: "忘記",
        present: "forget",
        past: "forgot",
        past_participle: "forgotten",
        present_participle: "forgetting",
        example: "I forgot to bring my lunch."
      },
      {
        emoji: "🙏",
        chinese: "原諒",
        present: "forgive",
        past: "forgave",
        past_participle: "forgiven",
        present_participle: "forgiving",
        example: "She forgave her friend's mistake."
      },
      {
        emoji: "❄️",
        chinese: "冷凍",
        present: "freeze",
        past: "froze",
        past_participle: "frozen",
        present_participle: "freezing",
        example: "The lake froze in winter."
      },
      {
        emoji: "🎁",
        chinese: "給",
        present: "give",
        past: "gave",
        past_participle: "given",
        present_participle: "giving",
        example: "She gave me a gift."
      },
      {
        emoji: "🚶",
        chinese: "去",
        present: "go",
        past: "went",
        past_participle: "gone",
        present_participle: "going",
        example: "We went to the park yesterday."
      },
      {
        emoji: "🌱",
        chinese: "成長",
        present: "grow",
        past: "grew",
        past_participle: "grown",
        present_participle: "growing",
        example: "The flowers grew beautifully."
      },
      {
        emoji: "🙈",
        chinese: "隱藏",
        present: "hide",
        past: "hid",
        past_participle: "hidden",
        present_participle: "hiding",
        example: "She hid the treasure in the garden."
      },
      {
        emoji: "🧠",
        chinese: "知道",
        present: "know",
        past: "knew",
        past_participle: "known",
        present_participle: "knowing",
        example: "I knew the answer to the question."
      },
      {
        emoji: "🛏️",
        chinese: "躺",
        present: "lie",
        past: "lay",
        past_participle: "lain",
        present_participle: "lying",
        example: "The cat lay on the sofa all day."
      },
      {
        emoji: "🚴",
        chinese: "騎",
        present: "ride",
        past: "rode",
        past_participle: "ridden",
        present_participle: "riding",
        example: "I rode my bike to school."
      },
      {
        emoji: "🔔",
        chinese: "響",
        present: "ring",
        past: "rang",
        past_participle: "rung",
        present_participle: "ringing",
        example: "The church bells rang loudly."
      },
      {
        emoji: "🌅",
        chinese: "升起",
        present: "rise",
        past: "rose",
        past_participle: "risen",
        present_participle: "rising",
        example: "The sun rose at 6 AM."
      },
      {
        emoji: "👁️",
        chinese: "看見",
        present: "see",
        past: "saw",
        past_participle: "seen",
        present_participle: "seeing",
        example: "I saw a rainbow yesterday."
      },
      {
        emoji: "🤝",
        chinese: "搖",
        present: "shake",
        past: "shook",
        past_participle: "shaken",
        present_participle: "shaking",
        example: "They shook hands when they met."
      },
      {
        emoji: "🎭",
        chinese: "展示",
        present: "show",
        past: "showed",
        past_participle: "shown",
        present_participle: "showing",
        example: "She showed me her new shoes."
      },
      {
        emoji: "📏",
        chinese: "縮小",
        present: "shrink",
        past: "shrank",
        past_participle: "shrunk",
        present_participle: "shrinking",
        example: "My sweater shrank in the wash."
      },
      {
        emoji: "🎤",
        chinese: "唱歌",
        present: "sing",
        past: "sang",
        past_participle: "sung",
        present_participle: "singing",
        example: "She sang a beautiful song."
      },
      {
        emoji: "⚓",
        chinese: "下沉",
        present: "sink",
        past: "sank",
        past_participle: "sunk",
        present_participle: "sinking",
        example: "The ship sank in the storm."
      },
      {
        emoji: "🗣️",
        chinese: "說話",
        present: "speak",
        past: "spoke",
        past_participle: "spoken",
        present_participle: "speaking",
        example: "He spoke three languages fluently."
      },
      {
        emoji: "🦹",
        chinese: "偷",
        present: "steal",
        past: "stole",
        past_participle: "stolen",
        present_participle: "stealing",
        example: "Someone stole my bicycle!"
      },
      {
        emoji: "🏊",
        chinese: "游泳",
        present: "swim",
        past: "swam",
        past_participle: "swum",
        present_participle: "swimming",
        example: "We swam in the ocean."
      },
      {
        emoji: "🤲",
        chinese: "拿",
        present: "take",
        past: "took",
        past_participle: "taken",
        present_participle: "taking",
        example: "She took the bus to work."
      },
      {
        emoji: "📄",
        chinese: "撕",
        present: "tear",
        past: "tore",
        past_participle: "torn",
        present_participle: "tearing",
        example: "He tore the paper into pieces."
      },
      {
        emoji: "🎯",
        chinese: "投擲",
        present: "throw",
        past: "threw",
        past_participle: "thrown",
        present_participle: "throwing",
        example: "She threw the ball to me."
      },
      {
        emoji: "⏰",
        chinese: "醒來",
        present: "wake",
        past: "woke",
        past_participle: "woken",
        present_participle: "waking",
        example: "I woke up early this morning."
      },
      {
        emoji: "👔",
        chinese: "穿",
        present: "wear",
        past: "wore",
        past_participle: "worn",
        present_participle: "wearing",
        example: "She wore a pretty dress to the party."
      },
      {
        emoji: "🧵",
        chinese: "編織",
        present: "weave",
        past: "wove",
        past_participle: "woven",
        present_participle: "weaving",
        example: "She wove a beautiful basket."
      },
      {
        emoji: "✍️",
        chinese: "寫",
        present: "write",
        past: "wrote",
        past_participle: "written",
        present_participle: "writing",
        example: "I wrote a letter to my friend."
      }
    ]
  }
};

// Global state for current modal data
let currentVerb = null;

// Check for TTS support on page load
function checkTTSSupport() {
  if (!('speechSynthesis' in window)) {
    console.warn('🚫 Text-to-Speech not supported in this browser');
    return false;
  }
  return true;
}

// TTS Configuration and State
let currentSpeech = null;
let ttsSupported = false;
let femaleVoice = null;

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
  console.log('🌟 Irregular Verbs Magic Book is loading...');
  
  // Initialize TTS
  initializeTTS();
  
  // Populate all tables
  populateTable('table1', verbData.table1);
  populateTable('table2', verbData.table2);
  populateTable('table3', verbData.table3);
  populateTable('table4', verbData.table4);
  populateTable('table5', verbData.table5);
  
  // Setup modal event listeners
  setupModalEvents();
  initQuiz();
  
  console.log('✨ Magic book is ready!');
});

// Function to populate a table with verb data
function populateTable(tableId, data) {
  const tableContent = document.getElementById(`${tableId}-content`);
  if (!tableContent) {
    console.warn(`Table ${tableId} not found`);
    return;
  }
  
  // Clear existing content
  tableContent.innerHTML = '';
  
  // Sort verbs alphabetically by present tense
  const sortedVerbs = data.verbs.sort((a, b) => a.present.localeCompare(b.present));
  
  // Create verb rows
  sortedVerbs.forEach((verb, index) => {
    const verbRow = createVerbRow(verb, index);
    tableContent.appendChild(verbRow);
  });
}

// Function to create a verb row element
function createVerbRow(verb, index) {
  const row = document.createElement('div');
  row.className = 'verb-row';
  row.style.animationDelay = `${index * 0.05}s`;
  
  // Add click event to open modal
  row.addEventListener('click', () => openModal(verb));
  
  // Create row content
  row.innerHTML = `
    <div class="verb-emoji">${verb.emoji}</div>
    <div class="verb-chinese">${verb.chinese}</div>
    <div class="verb-form">${verb.present}</div>
    <div class="verb-form">${verb.past}</div>
    <div class="verb-form">${verb.past_participle}</div>
    <div class="verb-form">${verb.present_participle}</div>
  `;
  
  return row;
}

// Function to open modal with verb details
function openModal(verb) {
  currentVerb = verb;
  const modal = document.getElementById('verb-modal');
  
  // Populate modal content
  document.getElementById('modal-emoji').textContent = verb.emoji;
  document.getElementById('modal-chinese').textContent = verb.chinese;
  document.getElementById('modal-present').textContent = verb.present;
  document.getElementById('modal-past').textContent = verb.past;
  document.getElementById('modal-past-participle').textContent = verb.past_participle;
  document.getElementById('modal-present-participle').textContent = verb.present_participle;
  document.getElementById('modal-example').textContent = verb.example;
  
  // Show modal with animation
  modal.classList.add('show');
  document.body.style.overflow = 'hidden'; // Prevent background scrolling
}

// Function to close modal
function closeModal() {
  // Stop any current speech
  if (currentSpeech) {
    speechSynthesis.cancel();
    currentSpeech = null;
  }
  
  // Reset button states
  document.querySelectorAll('.tts-btn.speaking').forEach(btn => {
    btn.classList.remove('speaking');
  });
  
  // Hide TTS warning if showing
  const warning = document.querySelector('.tts-warning.show');
  if (warning) {
    warning.classList.remove('show');
  }
  
  const modal = document.getElementById('verb-modal');
  modal.classList.remove('show');
  document.body.style.overflow = ''; // Restore scrolling
  currentVerb = null;
}

// Setup modal event listeners
function setupModalEvents() {
  const modal = document.getElementById('verb-modal');
  
  // Close modal when clicking outside content
  modal.addEventListener('click', function(e) {
    if (e.target === modal) {
      closeModal();
    }
  });
  
  // Close modal on Escape key
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && currentVerb) {
      closeModal();
    }
  });
  
  // Setup TTS button event listeners
  setupTTSListeners();
}

// Initialize Text-to-Speech functionality
function initializeTTS() {
  // Check if speechSynthesis is supported
  if ('speechSynthesis' in window) {
    ttsSupported = true;
    console.log('🔊 TTS is supported!');
    
    // Wait for voices to load
    speechSynthesis.addEventListener('voiceschanged', loadVoices);
    loadVoices(); // Call immediately in case voices are already loaded
  } else {
    ttsSupported = false;
    console.warn('🚫 TTS is not supported in this browser');
  }
}

// Load and select the best female voice
function loadVoices() {
  const voices = speechSynthesis.getVoices();
  
  // Try to find a female English voice
  femaleVoice = voices.find(voice => 
    voice.lang.startsWith('en') && 
    (voice.name.toLowerCase().includes('female') || 
     voice.name.toLowerCase().includes('samantha') ||
     voice.name.toLowerCase().includes('karen') ||
     voice.name.toLowerCase().includes('victoria') ||
     voice.name.toLowerCase().includes('susan'))
  );
  
  // Fallback to any English voice
  if (!femaleVoice) {
    femaleVoice = voices.find(voice => voice.lang.startsWith('en'));
  }
  
  // Final fallback to default voice
  if (!femaleVoice && voices.length > 0) {
    femaleVoice = voices[0];
  }
  
  if (femaleVoice) {
    console.log(`🎙️ Selected voice: ${femaleVoice.name}`);
  }
}

// Setup TTS button event listeners
function setupTTSListeners() {
  // Use event delegation to handle dynamically created buttons
  document.addEventListener('click', function(e) {
    if (e.target.classList.contains('tts-btn')) {
      e.preventDefault();
      e.stopPropagation();
      
      const textId = e.target.getAttribute('data-text-id');
      const textElement = document.getElementById(textId);
      
      if (textElement) {
        const textToSpeak = textElement.textContent.trim();
        speakText(textToSpeak, e.target);
      }
    }
  });
  
  // Handle keyboard navigation for TTS buttons
  document.addEventListener('keydown', function(e) {
    if (e.target.classList.contains('tts-btn') && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      e.target.click();
    }
  });
}

// Speak text using TTS
function speakText(text, button) {
  if (!ttsSupported) {
    showTTSWarning();
    animateButton(button, 'error');
    return;
  }
  
  // Stop any current speech
  if (currentSpeech) {
    speechSynthesis.cancel();
    // Reset all buttons
    document.querySelectorAll('.tts-btn.speaking').forEach(btn => {
      btn.classList.remove('speaking');
    });
  }
  
  try {
    // Create new speech synthesis utterance
    currentSpeech = new SpeechSynthesisUtterance(text);
    
    // Configure speech parameters
    currentSpeech.rate = 0.8; // Slightly slower for learning
    currentSpeech.pitch = 1.0;
    currentSpeech.volume = 1.0;
    
    // Use selected voice if available
    if (femaleVoice) {
      currentSpeech.voice = femaleVoice;
    }
    
    // Add visual feedback
    button.classList.add('speaking');
    
    // Event handlers
    currentSpeech.onstart = function() {
      console.log(`🔊 Speaking: "${text}"`);
    };
    
    currentSpeech.onend = function() {
      button.classList.remove('speaking');
      animateButton(button, 'success');
      currentSpeech = null;
    };
    
    currentSpeech.onerror = function(event) {
      console.error('🚫 TTS Error:', event.error);
      button.classList.remove('speaking');
      animateButton(button, 'error');
      currentSpeech = null;
      
      if (event.error === 'not-allowed') {
        showTTSWarning('Speech synthesis is not allowed. Please check your browser settings.');
      }
    };
    
    // Speak the text
    speechSynthesis.speak(currentSpeech);
    
  } catch (error) {
    console.error('🚫 TTS Error:', error);
    button.classList.remove('speaking');
    animateButton(button, 'error');
    showTTSWarning();
  }
}

// Animate button feedback
function animateButton(button, type) {
  // Remove existing animation classes
  button.classList.remove('error', 'success');
  
  // Add new animation class
  button.classList.add(type);
  
  // Remove animation class after animation completes
  setTimeout(() => {
    button.classList.remove(type);
  }, type === 'error' ? 500 : 400);
}

// Show TTS warning message
function showTTSWarning(customMessage = null) {
  // Create warning element if it doesn't exist
  let warning = document.querySelector('.tts-warning');
  if (!warning) {
    warning = document.createElement('div');
    warning.className = 'tts-warning';
    
    // Insert warning at the beginning of modal body
    const modalBody = document.querySelector('.modal-body');
    modalBody.insertBefore(warning, modalBody.firstChild);
  }
  
  // Set warning message
  const message = customMessage || 'Text-to-speech is not supported in your browser or is disabled. Please try using a modern browser like Chrome, Firefox, or Safari.';
  warning.innerHTML = `<strong>⚠️ Audio Unavailable:</strong> ${message}`;
  
  // Show warning with animation
  warning.classList.add('show');
  
  // Hide warning after 5 seconds
  setTimeout(() => {
    warning.classList.remove('show');
  }, 5000);
}

// Add some magical sparkle effects on page interactions
document.addEventListener('click', function(e) {
  if (e.target.closest('.verb-row')) {
    createSparkleEffect(e.pageX, e.pageY);
  }
});

// Create sparkle effect at given coordinates
function createSparkleEffect(x, y) {
  const sparkle = document.createElement('div');
  sparkle.innerHTML = '✨';
  sparkle.style.position = 'fixed';
  sparkle.style.left = x + 'px';
  sparkle.style.top = y + 'px';
  sparkle.style.fontSize = '20px';
  sparkle.style.pointerEvents = 'none';
  sparkle.style.zIndex = '9999';
  sparkle.style.animation = 'sparkle-float 1s ease-out forwards';
  
  document.body.appendChild(sparkle);
  
  // Remove sparkle after animation
  setTimeout(() => {
    if (sparkle.parentNode) {
      sparkle.parentNode.removeChild(sparkle);
    }
  }, 1000);
}

// Add sparkle float animation via CSS
const sparkleStyle = document.createElement('style');
sparkleStyle.textContent = `
  @keyframes sparkle-float {
    0% {
      opacity: 1;
      transform: translateY(0) scale(1) rotate(0deg);
    }
    100% {
      opacity: 0;
      transform: translateY(-50px) scale(0.5) rotate(180deg);
    }
  }
`;
document.head.appendChild(sparkleStyle);

// Add some console magic for fun
console.log(`
🌟✨🦋 Welcome to the Irregular Verbs Magic Book! ✨🦋🌟

This magical application contains:
• ${verbData.table1.verbs.length} Triple Match Verbs 💫
• ${verbData.table2.verbs.length} Special Pattern Verbs 🌈
• ${verbData.table3.verbs.length} Butterfly Verbs 🦋
• ${verbData.table4.verbs.length} Twin Ending Verbs 💝
• ${verbData.table5.verbs.length} Rainbow Verbs 🌟

Total: ${verbData.table1.verbs.length + verbData.table2.verbs.length + verbData.table3.verbs.length + verbData.table4.verbs.length + verbData.table5.verbs.length} magical verbs to learn!

🎙️ NEW: Text-to-Speech functionality! 🔊
Click on any verb to discover its magic!
Click the 🔊 buttons to hear pronunciations!

✨
`);

const QUIZ_TABLES = ['table1', 'table2', 'table3', 'table4', 'table5'];
const QUIZ_FIELDS = [
  { key: 'past', label: 'Past 過去式' },
  { key: 'past_participle', label: 'Past participle 過去分詞' },
  { key: 'present_participle', label: 'Present participle 現在分詞' }
];
const QUIZ_CHEER = [
  {
    min: 100,
    title: 'Perfect magic!',
    message: 'Every form is exactly right! 每一個形式都對了！',
    image: 'images/quiz-perfect.jpg',
    alt: 'A wizard bunny jumping with joy among sparkles'
  },
  {
    min: 80,
    title: 'Wonderful wizard!',
    message: 'Your magic is really growing! 你的魔法愈來愈強！',
    image: 'images/quiz-great.jpg',
    alt: 'A smiling wizard bunny holding a glowing spell book'
  },
  {
    min: 50,
    title: 'Good try!',
    message: 'A little more practice and these spells will stick. 再練一點，這些字就會記住。',
    image: 'images/quiz-practice.jpg',
    alt: 'A cheerful wizard bunny trying a small spark with a wand'
  },
  {
    min: 0,
    title: 'Brave start!',
    message: 'Every wizard learns one spell at a time. 魔法師都是一個字一個字學的。',
    image: 'images/quiz-sprout.jpg',
    alt: 'A gentle wizard bunny reading beside a tiny sprout'
  }
];

let quizSession = null;

function quizNormalize(value) {
  return String(value || '')
    .trim()
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .replace(/\s*\/\s*/g, '/')
    .replace(/[.。]+$/g, '');
}

function quizAccepted(stored) {
  const parts = String(stored).split('/').map(part => part.trim().toLowerCase()).filter(Boolean);
  const accepted = new Set(parts);
  if (parts.length > 1) {
    accepted.add(parts.join('/'));
    accepted.add(parts.join(' or '));
    accepted.add(parts.join(', '));
    accepted.add(parts.join(','));
    accepted.add(parts.slice().reverse().join('/'));
    accepted.add(parts.slice().reverse().join(' or '));
    accepted.add(parts.slice().reverse().join(', '));
  }
  return accepted;
}

function quizFormMatches(stored, given) {
  const normalized = quizNormalize(given);
  if (!normalized) return false;
  return quizAccepted(stored).has(normalized);
}

function quizLetterRank(letter) {
  const code = String(letter || '').trim().toUpperCase().charCodeAt(0);
  if (code < 65 || code > 90) return null;
  return code;
}

function quizBuildPool(options) {
  const tables = options.tables || [];
  let from = quizLetterRank(options.letterFrom);
  let to = quizLetterRank(options.letterTo);
  if (from == null) from = 65;
  if (to == null) to = 90;
  if (from > to) {
    const swap = from;
    from = to;
    to = swap;
  }

  const pool = [];
  tables.forEach(tableId => {
    const table = verbData[tableId];
    if (!table || !table.verbs) return;
    table.verbs.forEach(verb => {
      const letter = verb.present.trim().charAt(0).toUpperCase().charCodeAt(0);
      if (letter >= from && letter <= to) pool.push(verb);
    });
  });
  return pool;
}

function quizShuffle(list) {
  const copy = list.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const item = copy[i];
    copy[i] = copy[j];
    copy[j] = item;
  }
  return copy;
}

function quizTakeQuestions(pool, count) {
  const asked = Math.max(0, Math.floor(Number(count) || 0));
  return quizShuffle(pool).slice(0, Math.min(asked, pool.length));
}

function quizScoreVerb(verb, answers) {
  const fields = QUIZ_FIELDS.map(field => {
    const given = answers[field.key] || '';
    return {
      key: field.key,
      label: field.label,
      given: String(given).trim(),
      expected: verb[field.key],
      ok: quizFormMatches(verb[field.key], given)
    };
  });
  return {
    verb,
    fields,
    correctCount: fields.filter(field => field.ok).length,
    total: fields.length
  };
}

function quizCheer(percent) {
  return QUIZ_CHEER.find(band => percent >= band.min);
}

function quizReadSetup() {
  const tables = Array.from(document.querySelectorAll('#quiz-table-options input:checked'))
    .map(input => input.value);
  const rawCount = document.getElementById('quiz-count').value;
  const parsed = rawCount === '' ? 10 : Math.floor(Number(rawCount));
  return {
    tables,
    letterFrom: document.getElementById('quiz-letter-from').value,
    letterTo: document.getElementById('quiz-letter-to').value,
    count: Number.isFinite(parsed) ? parsed : 10
  };
}

function quizShowPanel(name) {
  document.getElementById('quiz-setup').hidden = name !== 'setup';
  document.getElementById('quiz-play').hidden = name !== 'play';
  document.getElementById('quiz-results').hidden = name !== 'results';
}

function quizSetMode(mode) {
  const study = mode === 'study';
  document.getElementById('study-view').hidden = !study;
  document.getElementById('quiz-view').hidden = study;
  document.getElementById('mode-study').classList.toggle('is-active', study);
  document.getElementById('mode-quiz').classList.toggle('is-active', !study);
  document.getElementById('mode-study').setAttribute('aria-pressed', String(study));
  document.getElementById('mode-quiz').setAttribute('aria-pressed', String(!study));
  if (study && document.getElementById('verb-modal').classList.contains('show')) {
    closeModal();
  }
}

function quizRefreshNote() {
  const setup = quizReadSetup();
  const note = document.getElementById('quiz-setup-note');
  if (setup.tables.length === 0) {
    note.textContent = 'Pick at least one table. 請至少選一個表格。';
    return;
  }
  if (setup.count < 1) {
    note.textContent = 'Pick at least 1 question. 題數最少是 1。';
    return;
  }
  const pool = quizBuildPool(setup);
  if (pool.length === 0) {
    note.textContent = 'No verbs in this range. 這個範圍沒有動詞。';
    return;
  }
  if (setup.count > pool.length) {
    note.textContent = `${pool.length} verbs in this range, so the quiz will use all ${pool.length}. 範圍內只有 ${pool.length} 個，測驗會用全部。`;
    return;
  }
  note.textContent = `${pool.length} verbs in this range. 範圍內有 ${pool.length} 個動詞。`;
}

function quizRenderQuestion() {
  const verb = quizSession.questions[quizSession.index];
  const last = quizSession.index === quizSession.questions.length - 1;
  document.getElementById('quiz-progress').textContent =
    `Question ${quizSession.index + 1} of ${quizSession.questions.length}`;
  document.getElementById('quiz-prompt-emoji').textContent = verb.emoji;
  document.getElementById('quiz-prompt-chinese').textContent = verb.chinese;
  document.getElementById('quiz-prompt-present').textContent = verb.present;
  document.getElementById('quiz-form').reset();
  document.getElementById('quiz-next').textContent = last ? 'Finish 完成' : 'Next 下一題';
  document.getElementById('quiz-past').focus();
}

function quizStart() {
  const setup = quizReadSetup();
  const note = document.getElementById('quiz-setup-note');
  if (setup.tables.length === 0) {
    note.textContent = 'Pick at least one table. 請至少選一個表格。';
    return;
  }
  if (setup.count < 1) {
    note.textContent = 'Pick at least 1 question. 題數最少是 1。';
    return;
  }
  const pool = quizBuildPool(setup);
  if (pool.length === 0) {
    note.textContent = 'No verbs in this range. Try a wider letter range. 這個範圍沒有動詞。';
    return;
  }
  quizSession = {
    setup,
    questions: quizTakeQuestions(pool, setup.count),
    index: 0,
    results: []
  };
  quizShowPanel('play');
  quizRenderQuestion();
}

function quizSubmit(event) {
  event.preventDefault();
  const verb = quizSession.questions[quizSession.index];
  quizSession.results.push(quizScoreVerb(verb, {
    past: document.getElementById('quiz-past').value,
    past_participle: document.getElementById('quiz-past-participle').value,
    present_participle: document.getElementById('quiz-present-participle').value
  }));
  quizSession.index += 1;
  if (quizSession.index >= quizSession.questions.length) {
    quizRenderResults();
    return;
  }
  quizRenderQuestion();
}

function quizRenderResults() {
  const results = quizSession.results;
  const correct = results.reduce((sum, item) => sum + item.correctCount, 0);
  const total = results.reduce((sum, item) => sum + item.total, 0);
  const percent = total === 0 ? 0 : Math.round((correct / total) * 100);
  const verbsPerfect = results.filter(item => item.correctCount === item.total).length;
  const cheer = quizCheer(percent);
  const image = document.getElementById('quiz-result-image');
  image.src = cheer.image;
  image.alt = cheer.alt;
  document.getElementById('quiz-result-title').textContent = cheer.title;
  document.getElementById('quiz-result-message').textContent = cheer.message;

  const score = document.getElementById('quiz-result-score');
  score.replaceChildren();
  const forms = document.createElement('span');
  forms.textContent = `${correct} / ${total} forms correct · ${percent}%`;
  const verbs = document.createElement('span');
  verbs.textContent = `${verbsPerfect} / ${results.length} 個動詞三式全對`;
  score.append(forms, verbs);

  const misses = document.getElementById('quiz-misses');
  misses.replaceChildren();
  const wrong = results.filter(item => item.fields.some(field => !field.ok));
  if (wrong.length === 0) {
    const clear = document.createElement('p');
    clear.className = 'quiz-all-clear';
    clear.textContent = 'Nothing to fix. 沒有錯的。';
    misses.append(clear);
  } else {
    const heading = document.createElement('h3');
    heading.textContent = 'To practice 要再練';
    misses.append(heading);
    wrong.forEach(item => {
      const card = document.createElement('article');
      card.className = 'quiz-miss';
      const title = document.createElement('p');
      title.className = 'quiz-miss-verb';
      title.textContent = `${item.verb.present} · ${item.verb.chinese}`;
      const list = document.createElement('ul');
      item.fields.filter(field => !field.ok).forEach(field => {
        const row = document.createElement('li');
        const wrote = field.given ? `"${field.given}"` : '（未填）';
        row.textContent = `${field.label}: you wrote ${wrote} · correct "${field.expected}"`;
        list.append(row);
      });
      card.append(title, list);
      misses.append(card);
    });
  }
  quizShowPanel('results');
}

function quizRetry() {
  if (!quizSession) return;
  const pool = quizBuildPool(quizSession.setup);
  quizSession.questions = quizTakeQuestions(pool, quizSession.setup.count);
  quizSession.index = 0;
  quizSession.results = [];
  quizShowPanel('play');
  quizRenderQuestion();
}

function initQuiz() {
  const options = document.getElementById('quiz-table-options');
  QUIZ_TABLES.forEach(tableId => {
    const table = verbData[tableId];
    const label = document.createElement('label');
    const input = document.createElement('input');
    input.type = 'checkbox';
    input.value = tableId;
    input.checked = true;
    label.append(input, document.createTextNode(table.title));
    options.append(label);
  });

  const from = document.getElementById('quiz-letter-from');
  const to = document.getElementById('quiz-letter-to');
  for (let code = 65; code <= 90; code++) {
    const letter = String.fromCharCode(code);
    from.append(new Option(letter, letter));
    to.append(new Option(letter, letter));
  }
  from.value = 'A';
  to.value = 'Z';

  document.getElementById('mode-study').addEventListener('click', () => quizSetMode('study'));
  document.getElementById('mode-quiz').addEventListener('click', () => quizSetMode('quiz'));
  document.getElementById('quiz-start').addEventListener('click', quizStart);
  document.getElementById('quiz-form').addEventListener('submit', quizSubmit);
  document.getElementById('quiz-retry').addEventListener('click', quizRetry);
  document.getElementById('quiz-back-setup').addEventListener('click', () => quizShowPanel('setup'));
  document.getElementById('quiz-back-book').addEventListener('click', () => quizSetMode('study'));
  options.addEventListener('change', quizRefreshNote);
  from.addEventListener('change', quizRefreshNote);
  to.addEventListener('change', quizRefreshNote);
  document.getElementById('quiz-count').addEventListener('input', quizRefreshNote);
  quizRefreshNote();
}

globalThis.quizBuildPool = quizBuildPool;
globalThis.quizScoreVerb = quizScoreVerb;
globalThis.quizCheer = quizCheer;
globalThis.quizTakeQuestions = quizTakeQuestions;
globalThis.quizFormMatches = quizFormMatches;