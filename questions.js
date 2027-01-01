const groups = [
  {
    number: 3, title: "词汇填空",
    items: [
      ["He entered the film industry, taking small roles and writing ___ for a famous film company.", "scenarios", "scenario", "velocity|assess|collaborate", "他进入了电影行业，饰演一些小角色，还为一家著名的电影公司写剧本。", "把 film company 和 writing 连起来，想到“写电影剧本”。scenario 在这里指剧本，泛指多部剧本时用复数 scenarios。"],
      ["In doing translation, one should not ___ the meaning of the original to suit one’s own taste.", "alter", "", "assess|substitute|collaborate", "做翻译时，不应该为了迎合自己的喜好而改变原文的意思。", "记住 alter the meaning（改变含义）。看到 to suit one’s own taste，就想到为了个人喜好改动原意。should not 后接动词原形。"],
      ["Without warning, there was a(n) ___ storm and the waves swept over the boat.", "furious", "", "discrete|immersed|sacred", "一场猛烈的暴风雨毫无预兆地袭来，巨浪席卷了小船。", "furious 形容人时是“愤怒的”，形容风暴时是“猛烈的”。想象大海发怒，浪头越过船身，记住 a furious storm。"],
      ["Doctors consider it their ___ duty to protect and save the lives of their patients.", "sacred", "", "furious|discrete|immersed", "医生认为，保护和挽救病人的生命是他们的神圣职责。", "把 sacred duty 当成一个词组来记，意思是“神圣的职责”。看到医生救人，就联想到这份职责。"],
      ["The question was how to maintain that kind of ___ for a vehicle that weighed considerably more than 3,300 pounds.", "velocity", "", "scenario|substitute|assess", "问题是，一辆重量远超 3,300 磅的车要怎样才能保持那样的速度。", "车很重，还要维持车速。把车速表和 velocity 联系起来，记住 maintain velocity（保持速度）。"],
      ["They are able to take ___ ideas, thoughts, and generalizations and weave them into meaningful patterns.", "discrete", "", "furious|immersed|sacred", "他们能够把彼此独立的观点、想法和概括性结论编织成有意义的整体。", "weave 表示“编织”。想象把一根根分开的线织在一起，discrete 就是“各自独立的、分散的”。"],
      ["They needed someone to ___ for a pianist who couldn’t make it, and her professor recommended her.", "substitute", "", "alter|assess|collaborate", "一位钢琴家无法到场，他们需要找人代替这位钢琴家演出，她的教授便推荐了她。", "看到 couldn’t make it（不能到场）就想到找人替补。记住 substitute for somebody（替代某人）。"],
      ["Let’s embrace Chinese culture this summer and get ___ in the richness of traditional Chinese music and dance!", "immersed", "", "discrete|furious|sacred", "今年夏天，让我们拥抱中国文化，沉浸在丰富多彩的中国传统音乐和舞蹈中吧！", "想象整个人泡在音乐里。记住 get immersed in（沉浸于），空后出现 in 是重要线索。"],
      ["The Chinese scientific community will ___ with their international peers in frontier science research.", "collaborate", "", "alter|assess|substitute", "中国科学界将与国际同行合作开展前沿科学研究。", "把 with their international peers（与国际同行）和 collaborate with（与……合作）连起来。will 后接动词原形。"],
      ["At the end of the semester, students will be ___ on their proficiency in writing and speaking in English.", "assessed", "assess", "altered|substituted|immersed", "学期末，学生的英语写作和口语水平将接受评估。", "期末考查能力，就想到 assess（评估）。学生是被评估的对象，will be 后用过去分词 assessed。"]
    ]
  },
  {
    number: 4, title: "构词填空",
    items: [
      ["The ___ of the Internet and mobile devices means that anything that can be used effectively with them is likely to be a success.", "dominance", "dominate", "admittance|clearance|assurance", "互联网和移动设备占据主导地位，这意味着任何能与它们有效配合使用的东西都有可能获得成功。", "从 dominate（占主导地位）联想到名词 dominance。记住 the dominance of（……的主导地位）。"],
      ["Younger children may have problems paying attention in class, and would easily get ___.", "distracted", "distract", "retired|admittance|reliance", "年幼的孩子上课时可能难以集中注意力，很容易分心。", "paying attention 是集中注意力，前面有 problems，说明容易走神。记住 get distracted（分心）。"],
      ["The competitive entrance examination for ___ to this university was such that hundreds of applicants were turned down each year.", "admittance", "admit", "clearance|reliance|assurance", "这所大学的入学考试竞争十分激烈，每年都有数百名申请者被拒之门外。", "entrance examination 提示入学，admit（准许进入）变成名词 admittance，注意双写 t。记住 admittance to a university。"],
      ["My dad is ___ and decides to devote his leisure time and energies to his passion: painting.", "retired", "retire", "distracted|dominance|clearance", "我爸爸已经退休了，他决定把闲暇时间和精力都投入到自己热爱的绘画中。", "有了闲暇时间，可以专心画画，联想到退休。retire 是退休，be retired 表示已经退休的状态。"],
      ["Too much ___ on teachers telling them what to do next might hinder the development of children’s independent thinking.", "reliance", "rely", "admittance|assurance|clearance", "如果孩子过于依赖老师告诉他们下一步该做什么，就可能妨碍他们独立思考能力的发展。", "看到 on 就联想到 rely on（依赖）。too much 后需要名词，把 rely 变成 reliance，记住 reliance on。"],
      ["Investors need ___ that the risk taken by the company is acceptable to them.", "assurance", "assure", "admittance|dominance|reliance", "投资者需要得到保证，确认公司承担的风险在他们可以接受的范围内。", "投资者想要一颗“定心丸”。assure 是使人放心，assurance 是保证。记住 assurance that 加完整句子。"],
      ["The careless ___ of trees could cause economic damage through degradation (退化) of the soil.", "clearance", "clear", "admittance|assurance|reliance", "随意砍伐树木可能导致土壤退化，从而造成经济损失。", "想象树林被清空，土壤失去保护。clear 是清除，clearance of trees 指清除树木、砍伐林木。"]
    ]
  },

  {
    number: 5, title: "选词填空",
    items: [
      ["Social media gives them the avenue to make new friends and allows them to ___ contact with their old friends.", "maintain", "", "anticipate|attain|concentrate", "社交媒体为他们提供了结交新朋友的途径，也让他们能够和老朋友保持联系。", "看到 contact with their old friends，想起“和老朋友保持联系”。把 maintain contact with 作为一个整体记忆。"],
      ["We are quite familiar with the ___ of people sitting next to each other, not talking, but just staring at their phones.", "scenario", "", "approval|removal|obsession", "我们对这样的场景再熟悉不过了：人们挨着坐在一起，彼此不说话，只盯着各自的手机。", "想象两人并排坐着却只顾看手机的画面。scenario 在这里指场景，记住 the scenario of people doing something。"],
      ["Young people are more likely to be ___ in social media rather than spend time with their families and friends.", "immersed", "", "mutual|continual|diminishes", "年轻人更可能沉浸在社交媒体中，而不是花时间陪伴家人和朋友。", "看到 be 和 in 中间的空，想起 be immersed in（沉浸于）。第 3 大题也出现了 get immersed in，可以一起记。"],
      ["With too many distractions, they cannot fully ___ on their tasks.", "concentrate", "", "maintain|attain|anticipate", "干扰太多，他们无法全神贯注地完成手头的任务。", "distractions 是让人分心的事物，反过来就是集中注意力。记住 concentrate on（专注于）。"],
      ["Social media also leads to ___.", "obsession", "", "anticipate|immersed|mutual", "社交媒体还会让人产生痴迷。", "这句很短，先记住课本里的搭配 leads to obsession（导致痴迷）。想象为了点赞反复刷新手机。leads to 后面这里需要名词。"],
      ["Everything they do, they want to post on social media to get some form of ___ from strangers.", "approval", "", "removal|succession|scenario", "他们做的每一件事都想发到社交媒体上，以获得陌生人某种形式的认可。", "陌生人的点赞就是认可。approve 是赞同，approval 是认可。记住 get approval from somebody。"],
      ["Since they cannot get the same popularity in real life as they do in social media, they yield to the ___ of social networks.", "lure", "", "removal|approval|succession", "由于他们在现实生活中无法像在社交媒体上那样受欢迎，他们便抵挡不住社交网络的诱惑。", "yield to 表示屈服于。把网络上的人气想成钓鱼的诱饵，记住 the lure of（……的诱惑）。"],
      ["However, many of them live in ___ fear of being less popular.", "continual", "", "mutual|immersed|approval", "然而，他们中的许多人一直生活在恐惧中，担心自己会变得不那么受欢迎。", "live in fear 表示生活在恐惧中。continual 和 continue 都有持续的意思，记住 continual fear（一直担忧）。"],
      ["Everything falls apart when their popularity really ___, and they may even get into serious psychological problems.", "diminishes", "", "furnishes|maintain|attain", "当他们的人气真的下降时，一切都崩塌了，他们甚至可能出现严重的心理问题。", "falls apart 提示情况变糟。diminish 表示减少，人气 popularity 是单数，动词用 diminishes。"],
      ["The creators of social networks perhaps did not ___ that their creations would bring these problems.", "anticipate", "", "attain|concentrate|maintain", "社交网络的创始人或许没有预料到，自己的创造会带来这些问题。", "看到 did not 和后面的 would，就想到过去没预料到未来的事。记住 anticipate that（预料到……），did not 后用原形。"]
    ]
  },
  {
    number: 6, title: "短语填空",
    items: [
      ["The cheerful guy who wore virtual reality glasses ___ the virtual world.", "plunged into", "plunge into", "laid out|picked up|wiped out", "这个兴高采烈的小伙子戴着虚拟现实眼镜，一头扎进了虚拟世界。", "把 plunge into 想成跳进水里，再联想进入虚拟世界。wore 提示过去时，plunge 加 d 变成 plunged。"],
      ["It has been the tradition in China that elderly people live in a familiar environment, preferably ___ their children.", "in the company of", "", "make room for|add up to|plunge into", "在中国，老年人住在熟悉的环境中是一种传统，最好还有子女陪伴。", "company 在这里表示陪伴。看到老人和子女，就想起 in the company of somebody（在某人的陪伴下）。"],
      ["Chinese isn’t a subject that can be ___ in a month, and you can’t accomplish your goal of mastering the language unless you work at it for years.", "picked up", "pick up", "laid out|wiped out|dumbed down", "汉语不是一个月就能学会的科目。要想掌握这门语言，你必须下多年功夫。", "pick up a language 表示学会一门语言。can be 后用过去分词 picked up，记住“一个月学不会”。"],
      ["He ___ the map across the table and took another look at it.", "laid out", "lay out", "picked up|wiped out|dumbed down", "他把地图摊开在桌上，又看了一遍。", "across the table 提示把地图铺开。记住 lay out the map，和 took 并列时用过去式 laid out。"],
      ["The live music, the wild dancing, and the amazing lights all ___ an exciting theatrical experience.", "add up to", "", "make room for|plunge into|wipe out", "现场音乐、奔放的舞蹈和惊艳的灯光共同营造出令人激动的戏剧体验。", "把音乐、舞蹈和灯光看作三项相加，结果是一场精彩的演出。add up to 在这里表示“合起来产生”。"],
      ["Since space is limited, we sometimes have to say goodbye to old things in order to ___ new items.", "make room for", "", "pick up|wipe out|dumb down", "由于空间有限，我们有时不得不舍弃旧物，给新物品腾出空间。", "看到 space is limited 就想到腾地方。room 在这里指空间，记住 make room for（为……腾出空间）。"],
      ["The magazine has a reputation for being very thorough, although critics claim that it has been ___ in recent years to cater to the mass market.", "dumbed down", "dumb down", "picked up|laid out|wiped out", "这本杂志一向以内容详尽著称，不过批评者认为，近年来它为了迎合大众市场而把内容过度简化了。", "thorough 表示详尽，although 提示转折。dumb down 表示降低内容难度，has been 后用过去分词 dumbed down。"],
      ["This marks another historic step toward ___ the absolute poverty that has plagued the nation for centuries.", "wiping out", "wipe out", "picking up|laying out|dumbing down", "这标志着该国在消除困扰其数百年的绝对贫困方面又迈出了历史性的一步。", "想象把贫困彻底擦掉，记住 wipe out poverty（消除贫困）。toward 是介词，后接动名词，wipe 去掉 e 再加 ing。"]
    ]
  }
];

const questions = groups.flatMap(group => group.items.map((item, index) => {
  const [sentence, answer, base, distractors, translation, tip] = item;
  return { number: group.number, title: group.title, index: index + 1,
    sentence, answer, base, choices: [answer, ...distractors.split("|")], translation, tip };
}));