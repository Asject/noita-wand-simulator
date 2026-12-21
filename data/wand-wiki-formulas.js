/* ============================================================
   Noita 法杖库 - Wiki 公式批量整理
   从 noita_notes/pages 的 Chinese Noita Wiki 页面快照中提取 Wand/Wand2 模板。
   自动整理日期：2026-12-21。共 417 条。
   注意：本文件与 data/wand-library.js 中的 10 套精讲配方分开维护。
   ============================================================ */
window.NOITA_WAND_FORMULAS = [
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-001",
    "name": "法术搭配 · 叠投射物与增伤修正",
    "subtitle": "Wiki 公式 · 四重施法 + 伤害增强 + 火花弹 ×4",
    "category": "输出",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "法术搭配",
      "示例 1"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "基础攻略：法术搭配",
      "堆叠投射物 / 示例 1：叠投射物与增伤修正",
      "堆叠投射物",
      "叠投射物与增伤修正",
      "法术搭配",
      "叠投射物与增伤修正"
    ],
    "capacity": 6,
    "wand": {
      "name": "法术搭配 · 叠投射物与增伤修正",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_4",
      "DAMAGE",
      "LIGHT_BULLET",
      "LIGHT_BULLET",
      "LIGHT_BULLET",
      "LIGHT_BULLET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "基础攻略：法术搭配",
      "section": "堆叠投射物 / 示例 1：叠投射物与增伤修正"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>基础攻略：法术搭配 / 堆叠投射物 / 示例 1：叠投射物与增伤修正。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>仅仅是添加 1 个伤害增强，每次射击就能造成52的伤害！此时同样有 20% 的概率暴击。</li><li>这是因为伤害增强增加的10会对施法块内的每一个投射物（注意不是投射物法术）都生效。这相当于你同时释放的投射物越多，伤害增强的增伤也就越多。</li><li>作为一种开局法术，火花弹实际上是一种非常强大的法术，因为它廉价易得、蓝耗低、弹速快而弹道直、不会反弹（搭配那些可能伤到自己的修正时不必担心弹回来打到自己）、能增加暴击率，是非常优秀的修正载体。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-002",
    "name": "法术搭配 · 三联魔弹",
    "subtitle": "Wiki 公式 · 伤害增强 + 加速 + 降低散射 + 三联魔弹",
    "category": "输出",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "法术搭配",
      "示例 2"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "基础攻略：法术搭配",
      "堆叠投射物 / 示例 2：三联魔弹",
      "堆叠投射物",
      "三联魔弹",
      "法术搭配",
      "三联魔弹"
    ],
    "capacity": 4,
    "wand": {
      "name": "法术搭配 · 三联魔弹",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "DAMAGE",
      "SPEED",
      "SPREAD_REDUCE",
      "BUCKSHOT"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "基础攻略：法术搭配",
      "section": "堆叠投射物 / 示例 2：三联魔弹"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>基础攻略：法术搭配 / 堆叠投射物 / 示例 2：三联魔弹。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>三联魔弹能同时释放 3 个投射物，这意味着它能直接吃到 3 倍的修正增伤效果。</li><li>不过，它的散射较大、弹速稍慢而使得弹道不够直，通常需要搭配降低散射和加速使用，或者与下文提到的触发投射物搭配。</li><li>有类似特性的投射物还有球状闪电（ 3 个投射物）和冰冷凝视（ 12 个投射物）等多投射物法术。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-003",
    "name": "法术搭配 · 叠投射物与额外修正",
    "subtitle": "Wiki 公式 · 四重施法 + 火花弹 ×4",
    "category": "输出",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "法术搭配",
      "示例 3"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "基础攻略：法术搭配",
      "堆叠投射物 / 示例 3：叠投射物与额外修正",
      "堆叠投射物",
      "叠投射物与额外修正",
      "法术搭配",
      "叠投射物与额外修正"
    ],
    "capacity": 5,
    "wand": {
      "name": "法术搭配 · 叠投射物与额外修正",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_4",
      "LIGHT_BULLET",
      "LIGHT_BULLET",
      "LIGHT_BULLET",
      "LIGHT_BULLET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "基础攻略：法术搭配",
      "section": "堆叠投射物 / 示例 3：叠投射物与额外修正"
    },
    "refs": [
      {
        "page": "基础攻略：法术搭配",
        "section": "堆叠投射物 / 示例 1：叠投射物与增伤修正"
      }
    ],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>基础攻略：法术搭配 / 堆叠投射物 / 示例 3：叠投射物与额外修正。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>还是一开始的配置，如果你拥有汇聚法术天赋，那么每次射击能造成212的伤害，依然有 20% 概率暴击。</li><li>汇聚法术属于额外修正，施法块里每有一个投射物法术（注意不是投射物），那么其效果就会多生效一次。</li><li>汇聚法术的效果是增加12.5的伤害，这里施法块内有 4 个投射物法术，生效 4 次，也就是说它会为每个火花弹增加50的伤害，一共 4 发，总增伤为200！</li><li>这类配置在游戏早期就能制作。同时，它又能与触发配置、机枪等许多其他配置进一步组合，上限极高，是短线中后期也经常使用的组合。</li><li>同时释放了 4 个火花弹，每次射击能造成12的伤害，有 20% 概率暴击造成 5 倍伤害，相当平庸。</li></ul><div class=\"rules\" style=\"font-size:10px;color:#7f9a9c\">其他收录来源：基础攻略：法术搭配 / 堆叠投射物 / 示例 1：叠投射物与增伤修正。</div><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-004",
    "name": "法术搭配 · 触发配置",
    "subtitle": "Wiki 公式 · 触发火花弹 + 四重散射施法 + 水平路径 + 三联魔弹 + …",
    "category": "输出",
    "difficulty": 3,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "法术搭配",
      "示例 4"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "基础攻略：法术搭配",
      "触发配置 / 示例 4：触发配置",
      "触发配置",
      "触发配置",
      "法术搭配",
      "触发配置"
    ],
    "capacity": 7,
    "wand": {
      "name": "法术搭配 · 触发配置",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "LIGHT_BULLET_TRIGGER",
      "SCATTER_4",
      "HORIZONTAL_ARC",
      "BUCKSHOT",
      "DIGGER",
      "CHAINSAW",
      "CHAINSAW"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "基础攻略：法术搭配",
      "section": "触发配置 / 示例 4：触发配置"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>基础攻略：法术搭配 / 触发配置 / 示例 4：触发配置。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>链锯只有 1 蓝耗，却能打出12.75的伤害；挖掘魔弹只有 0 蓝耗，却能打出7.5的伤害，它们的伤蓝比非常高，只是受限于手短，使用触发火花弹把它们释放在敌人脸上就没问题了。</li><li>三联魔弹、四重散射和水平路径带来的弹道不良也全部被触发火花弹规避掉了。</li><li>这里也用到了堆叠投射物的技巧，吃到了多份水平路径提供的增伤。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-005",
    "name": "法术搭配 · 瞬爆配置",
    "subtitle": "Wiki 公式 · 触发火花弹 + 四重施法 + 能量球 + 炸药箱 + …",
    "category": "输出",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "法术搭配",
      "示例 5"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "基础攻略：法术搭配",
      "触发配置 / 示例 5：瞬爆配置",
      "触发配置",
      "瞬爆配置",
      "法术搭配",
      "瞬爆配置"
    ],
    "capacity": 6,
    "wand": {
      "name": "法术搭配 · 瞬爆配置",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "LIGHT_BULLET_TRIGGER",
      "BURST_4",
      "SLOW_BULLET",
      "TNTBOX",
      "TNTBOX_BIG",
      "PROPANE_TANK"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "基础攻略：法术搭配",
      "section": "触发配置 / 示例 5：瞬爆配置"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>基础攻略：法术搭配 / 触发配置 / 示例 5：瞬爆配置。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>这是一种能瞬间造成大量 爆炸伤害的配置，如果没有爆炸免疫，对你自己也非常危险，一般只用于对策Boss。</li><li>炸药箱、大炸药箱和丙烷罐如果被摧毁会发生多重爆炸，如大炸药箱被摧毁会发生 3 次200的爆炸，丙烷罐被摧毁会发生 2 次325的爆炸，数值非常可观。</li><li>这样的组合同样在早期就能制作，可以一直用到通关。它也可以与许许多多的法术进一步组合。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-006",
    "name": "法术搭配 · 定时投射物与连锁魔弹",
    "subtitle": "Wiki 公式 · 触发火花弹 + 连锁魔弹",
    "category": "输出",
    "difficulty": 1,
    "difficultyLabel": "入门",
    "tags": [
      "Wiki公式",
      "法术搭配",
      "示例 6"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "基础攻略：法术搭配",
      "连锁魔弹 / 示例 6：定时投射物与连锁魔弹",
      "连锁魔弹",
      "定时投射物与连锁魔弹",
      "法术搭配",
      "定时投射物与连锁魔弹"
    ],
    "capacity": 2,
    "wand": {
      "name": "法术搭配 · 定时投射物与连锁魔弹",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "LIGHT_BULLET_TRIGGER",
      "CHAIN_BOLT"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "基础攻略：法术搭配",
      "section": "连锁魔弹 / 示例 6：定时投射物与连锁魔弹"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>基础攻略：法术搭配 / 连锁魔弹 / 示例 6：定时投射物与连锁魔弹。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>与触发火花弹搭配，有效延长射程，同时规避了它提供的长施法延迟。</li><li>一定程度上牺牲了近处的追踪能力，需要手动瞄准空中敌人。</li><li>触发火花弹也可以换成定时分裂弹或定时光剑，但使用定时光剑时需注意蓝量消耗。</li><li>五层及以后它的数值就不够了，所以它只适合作为前四层的强力过渡单卡。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-007",
    "name": "法术搭配 · 闪耀投枪 #1",
    "subtitle": "Wiki 公式 · 加速 + 闪耀投枪",
    "category": "输出",
    "difficulty": 1,
    "difficultyLabel": "入门",
    "tags": [
      "Wiki公式",
      "法术搭配",
      "示例 7",
      "变体 #1"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "基础攻略：法术搭配",
      "闪耀投枪 / 示例 7：闪耀投枪",
      "闪耀投枪",
      "闪耀投枪",
      "法术搭配",
      "闪耀投枪"
    ],
    "capacity": 2,
    "wand": {
      "name": "法术搭配 · 闪耀投枪 #1",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "SPEED",
      "LANCE"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "基础攻略：法术搭配",
      "section": "闪耀投枪 / 示例 7：闪耀投枪"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>基础攻略：法术搭配 / 闪耀投枪 / 示例 7：闪耀投枪。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>加速光枪，能有效优化闪耀投枪的弹道，并且提供强大的穿透材料的能力。</li><li>加速本身也是非常有用的修正，能加速黑洞，所以有很高的抓位。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-008",
    "name": "法术搭配 · 闪耀投枪 #2",
    "subtitle": "Wiki 公式 · 追踪 + 闪耀投枪",
    "category": "输出",
    "difficulty": 1,
    "difficultyLabel": "入门",
    "tags": [
      "Wiki公式",
      "法术搭配",
      "示例 7",
      "变体 #2"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "基础攻略：法术搭配",
      "闪耀投枪 / 示例 7：闪耀投枪",
      "闪耀投枪",
      "闪耀投枪",
      "法术搭配",
      "闪耀投枪"
    ],
    "capacity": 2,
    "wand": {
      "name": "法术搭配 · 闪耀投枪 #2",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "HOMING",
      "LANCE"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "基础攻略：法术搭配",
      "section": "闪耀投枪 / 示例 7：闪耀投枪"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>基础攻略：法术搭配 / 闪耀投枪 / 示例 7：闪耀投枪。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>追踪光枪，使用效果尚可，但蓝耗非常高，穿透材料的能力也不强，不首选。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-009",
    "name": "法术搭配 · 闪耀投枪 #3",
    "subtitle": "Wiki 公式 · 三重散射施法 + 闪耀投枪 + 火花弹 ×2",
    "category": "输出",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "法术搭配",
      "示例 7",
      "变体 #3"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "基础攻略：法术搭配",
      "闪耀投枪 / 示例 7：闪耀投枪",
      "闪耀投枪",
      "闪耀投枪",
      "法术搭配",
      "闪耀投枪"
    ],
    "capacity": 4,
    "wand": {
      "name": "法术搭配 · 闪耀投枪 #3",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "SCATTER_3",
      "LANCE",
      "LIGHT_BULLET",
      "LIGHT_BULLET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "基础攻略：法术搭配",
      "section": "闪耀投枪 / 示例 7：闪耀投枪"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>基础攻略：法术搭配 / 闪耀投枪 / 示例 7：闪耀投枪。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>如果你拥有激光瞄具、投射物加速这样增加弹速的天赋，可以利用它们额外修正的特性叠投射物来获取高额加速。</li><li>闪耀投枪能减少大量散射，即使是多重散射也能驾驭。</li><li>同样，五层后它的数值就不够了，只能作为前四层的强力过渡组合。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-010",
    "name": "法术搭配 · 冰冻近战 #1",
    "subtitle": "Wiki 公式 · 冰冻 + 召唤触手",
    "category": "输出",
    "difficulty": 1,
    "difficultyLabel": "入门",
    "tags": [
      "Wiki公式",
      "法术搭配",
      "示例 8",
      "变体 #1"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "基础攻略：法术搭配",
      "冰冻/电荷 / 示例 8：冰冻近战",
      "冰冻/电荷",
      "冰冻近战",
      "法术搭配",
      "冰冻近战"
    ],
    "capacity": 2,
    "wand": {
      "name": "法术搭配 · 冰冻近战 #1",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "FREEZE",
      "TENTACLE"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "基础攻略：法术搭配",
      "section": "冰冻/电荷 / 示例 8：冰冻近战"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>基础攻略：法术搭配 / 冰冻/电荷 / 示例 8：冰冻近战。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>召唤触手是常用的 近战伤害法术，但它需要获取真理魔球来解锁。与冰冻修正搭配使它能直接秒杀大部分非机械敌人。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-011",
    "name": "法术搭配 · 冰冻近战 #2",
    "subtitle": "Wiki 公式 · 召唤空心蛋 + 冰冻 + 召唤苍蝇群",
    "category": "输出",
    "difficulty": 1,
    "difficultyLabel": "入门",
    "tags": [
      "Wiki公式",
      "法术搭配",
      "示例 8",
      "变体 #2"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "基础攻略：法术搭配",
      "冰冻/电荷 / 示例 8：冰冻近战",
      "冰冻/电荷",
      "冰冻近战",
      "法术搭配",
      "冰冻近战"
    ],
    "capacity": 3,
    "wand": {
      "name": "法术搭配 · 冰冻近战 #2",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "SUMMON_HOLLOW_EGG",
      "FREEZE",
      "SWARM_FLY"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "基础攻略：法术搭配",
      "section": "冰冻/电荷 / 示例 8：冰冻近战"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>基础攻略：法术搭配 / 冰冻/电荷 / 示例 8：冰冻近战。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>召唤虫群（召唤萤火虫群除外）也是不错的造成 近战伤害的法术。一般情况下它会跟在施法者身边，类似于回旋镖修正，而如果找不到施法者，它会改为追踪敌人，类似于追踪修正。</li><li>召唤空的蛋是一种失效触发投射物，如果玩家接住蛋，然后打开背包把蛋拖出去砸碎，那么蛋触发出的法术就被视为没有施法者，此时找不到施法者的召唤虫群就会改为自主追踪敌人。</li><li>这个组合会产生比较多的雪。</li><li>也可以搭配其他的一些冰冻法术使用，例如静止之环和冰冷凝视，但不同法术给予的 冻结 效果时长是不一样的，比如冰冷凝视的冻结时长就非常短。</li><li>你也可以通过自己冲上去踢击被冻住的敌人进行碎冰，但这样比较危险，因为敌人很可能刚好解冻并且近战攻击你。有时候被碎冰的敌人也会因为浮点误差刚好剩余 1 ♥。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-012",
    "name": "法术搭配 · 火球环绕",
    "subtitle": "Wiki 公式 · 四重施法 + 火球环绕 + 火花弹 ×4",
    "category": "输出",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "法术搭配",
      "示例 9"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "基础攻略：法术搭配",
      "火球环绕 / 示例 9：火球环绕",
      "火球环绕",
      "火球环绕",
      "法术搭配",
      "火球环绕"
    ],
    "capacity": 6,
    "wand": {
      "name": "法术搭配 · 火球环绕",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_4",
      "ORBIT_FIREBALLS",
      "LIGHT_BULLET",
      "LIGHT_BULLET",
      "LIGHT_BULLET",
      "LIGHT_BULLET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "基础攻略：法术搭配",
      "section": "火球环绕 / 示例 9：火球环绕"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>基础攻略：法术搭配 / 火球环绕 / 示例 9：火球环绕。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>这个输出非常强大，轻松通关不在话下。</li><li>火花弹击中敌人或地形失效时火球也会立刻失效，这将会造成无主伤害，可以造成技巧击杀，与技巧贪婪和技巧血金天赋搭配良好。</li><li>火球环绕可以烧掉丙烷罐爆炸产生的冰冷蒸汽。</li><li>常备一个水瓶并注意提前沾湿自己会很有帮助。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-013",
    "name": "法术搭配 · 优质的机枪杖",
    "subtitle": "Wiki 公式 · 二重施法 ×2 + 触发火花弹 + 水平路径 + 额外法力 + …",
    "category": "输出",
    "difficulty": 3,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "法术搭配",
      "示例 10"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "基础攻略：法术搭配",
      "机枪 / 示例 10：优质的机枪杖",
      "机枪",
      "优质的机枪杖",
      "法术搭配",
      "优质的机枪杖"
    ],
    "capacity": 11,
    "wand": {
      "name": "法术搭配 · 优质的机枪杖",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_2",
      "LIGHT_BULLET_TRIGGER",
      "HORIZONTAL_ARC",
      "MANA_REDUCE",
      "SCATTER_4",
      "SPITTER",
      "SPITTER",
      "DIGGER",
      "DIGGER",
      "CHAINSAW",
      "BURST_2"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "基础攻略：法术搭配",
      "section": "机枪 / 示例 10：优质的机枪杖"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>基础攻略：法术搭配 / 机枪 / 示例 10：优质的机枪杖。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>触发机枪， DPS 高达 3900 。</li><li>使用链锯清空延迟，借助链锯、挖掘魔弹和回绕减少充能，利用额外法力回复蓝量，使用分裂弹和挖掘魔弹这样高伤蓝比的投射物利用堆叠投射物的技巧叠加伤害，使用水平路径在不增加后座力的情况下增加伤害。</li><li>很多时候，无增伤的、初始投射物制作的劣质机枪还不如直接用触发投射物把链锯打出去。机枪只是一种通过提高攻速进行增伤的手段，不是必须组机枪，不要为了组机枪而组机枪！</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-014",
    "name": "法术搭配 · 乒乓光剑",
    "subtitle": "Wiki 公式 · 乒乓路径 + 光剑 + 二重施法",
    "category": "输出",
    "difficulty": 1,
    "difficultyLabel": "入门",
    "tags": [
      "Wiki公式",
      "法术搭配",
      "示例 11"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "基础攻略：法术搭配",
      "乒乓光剑/链锯 / 示例 11：乒乓光剑",
      "乒乓光剑/链锯",
      "乒乓光剑",
      "法术搭配",
      "乒乓光剑"
    ],
    "capacity": 3,
    "wand": {
      "name": "法术搭配 · 乒乓光剑",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "PINGPONG_PATH",
      "LUMINOUS_DRILL",
      "BURST_2"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "基础攻略：法术搭配",
      "section": "乒乓光剑/链锯 / 示例 11：乒乓光剑"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>基础攻略：法术搭配 / 乒乓光剑/链锯 / 示例 11：乒乓光剑。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>乒乓光剑，需根据魔杖属性制作机枪。</li><li>也可以用延长存在时间，但它的蓝耗非常高。其他增加存在时间的修正对轨迹影响较大，不特别推荐使用。</li><li>能相对高效地开路和无视地形打击敌人。</li><li>链锯能以 1 蓝的代价打出12.75的伤害，缺点同样是手短。它的初速度不如光剑快（初速度在 0 到 400 像素/秒之间波动），所以最好还要增加一个加速修正。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-015",
    "name": "法术搭配 · 乒乓加速链锯",
    "subtitle": "Wiki 公式 · 乒乓路径 + 加速 + 链锯 + 二重施法",
    "category": "输出",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "法术搭配",
      "示例 12"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "基础攻略：法术搭配",
      "乒乓光剑/链锯 / 示例 12：乒乓加速链锯",
      "乒乓光剑/链锯",
      "乒乓加速链锯",
      "法术搭配",
      "乒乓加速链锯"
    ],
    "capacity": 4,
    "wand": {
      "name": "法术搭配 · 乒乓加速链锯",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "PINGPONG_PATH",
      "SPEED",
      "CHAINSAW",
      "BURST_2"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "基础攻略：法术搭配",
      "section": "乒乓光剑/链锯 / 示例 12：乒乓加速链锯"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>基础攻略：法术搭配 / 乒乓光剑/链锯 / 示例 12：乒乓加速链锯。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>乒乓加速链锯。需根据魔杖属性制作机枪。</li><li>弹道不可见，需要适应一下。</li><li>如果你有光剑或链锯且已经走投无路，也可以选择回旋法术或弹跳法术来尝试破局，它们也能达成类似的效果。注意：这两个天赋的负面影响非常大，请认真评估自己是否真的到了走投无路的境地，以免把自己的路走窄了。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-016",
    "name": "法术搭配 · 召唤岩石 #1",
    "subtitle": "Wiki 公式 · 追踪 + 召唤岩石",
    "category": "输出",
    "difficulty": 1,
    "difficultyLabel": "入门",
    "tags": [
      "Wiki公式",
      "法术搭配",
      "示例 20",
      "变体 #1"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "基础攻略：法术搭配",
      "召唤岩石 / 示例 20：召唤岩石",
      "召唤岩石",
      "召唤岩石",
      "法术搭配",
      "召唤岩石"
    ],
    "capacity": 2,
    "wand": {
      "name": "法术搭配 · 召唤岩石 #1",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "HOMING",
      "SUMMON_ROCK"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "基础攻略：法术搭配",
      "section": "召唤岩石 / 示例 20：召唤岩石"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>基础攻略：法术搭配 / 召唤岩石 / 示例 20：召唤岩石。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>追踪石头，能高效清理大范围内没有物质吞噬领域的敌人。</li><li>追踪是最适合追踪石头组合的追踪类法术。短距离追踪加速效果也不错，但追踪范围太小。加速追踪则会把石头加速到太高的速度，导致难以命中敌人甚至直接从敌人身上穿过。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-017",
    "name": "法术搭配 · 召唤岩石 #2",
    "subtitle": "Wiki 公式 · 二重施法 + 强气流 + 召唤岩石",
    "category": "输出",
    "difficulty": 1,
    "difficultyLabel": "入门",
    "tags": [
      "Wiki公式",
      "法术搭配",
      "示例 20",
      "变体 #2"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "基础攻略：法术搭配",
      "召唤岩石 / 示例 20：召唤岩石",
      "召唤岩石",
      "召唤岩石",
      "法术搭配",
      "召唤岩石"
    ],
    "capacity": 3,
    "wand": {
      "name": "法术搭配 · 召唤岩石 #2",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_2",
      "AIR_BULLET",
      "SUMMON_ROCK"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "基础攻略：法术搭配",
      "section": "召唤岩石 / 示例 20：召唤岩石"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>基础攻略：法术搭配 / 召唤岩石 / 示例 20：召唤岩石。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>使用强气流的低配版本，用强气流加速石头并将它们推向敌人。</li><li>召唤岩石的使用次数很有限，通常需要无限法术来无限化。也可以尝试用念力踢击来复用石头，但这样无法造成技巧击杀。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-018",
    "name": "法术搭配 · 追踪变羊环 #1",
    "subtitle": "Wiki 公式 · 追踪 + 伤害增强 + 变形之环",
    "category": "输出",
    "difficulty": 1,
    "difficultyLabel": "入门",
    "tags": [
      "Wiki公式",
      "法术搭配",
      "示例 21",
      "变体 #1"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "基础攻略：法术搭配",
      "变羊环 / 示例 21：追踪变羊环",
      "变羊环",
      "追踪变羊环",
      "法术搭配",
      "追踪变羊环"
    ],
    "capacity": 3,
    "wand": {
      "name": "法术搭配 · 追踪变羊环 #1",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "HOMING",
      "DAMAGE",
      "POLYMORPH_FIELD"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "基础攻略：法术搭配",
      "section": "变羊环 / 示例 21：追踪变羊环"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>基础攻略：法术搭配 / 变羊环 / 示例 21：追踪变羊环。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>追踪变羊环，能自动屠杀大范围内没有变形免疫的敌人，但这样你无法获得敌人掉落的金块。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-019",
    "name": "法术搭配 · 追踪变羊环 #2",
    "subtitle": "Wiki 公式 · 召唤空心蛋 + 回旋镖 + 伤害增强 + 变形之环",
    "category": "输出",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "法术搭配",
      "示例 21",
      "变体 #2"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "基础攻略：法术搭配",
      "变羊环 / 示例 21：追踪变羊环",
      "变羊环",
      "追踪变羊环",
      "法术搭配",
      "追踪变羊环"
    ],
    "capacity": 4,
    "wand": {
      "name": "法术搭配 · 追踪变羊环 #2",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "SUMMON_HOLLOW_EGG",
      "HOMING_SHOOTER",
      "DAMAGE",
      "POLYMORPH_FIELD"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "基础攻略：法术搭配",
      "section": "变羊环 / 示例 21：追踪变羊环"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>基础攻略：法术搭配 / 变羊环 / 示例 21：追踪变羊环。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>回旋镖修正在找不到施法者时会表现为像追踪修正一样，并且追踪范围比追踪修正还大不少。利用召唤空的蛋的无主特性（接住蛋，打开背包拖出来砸碎）就能达成这一点，此即蛋回旋环的技巧。</li><li>通过重启游戏或遁入虚空，也可以让回旋镖修正找不到施法者，从而达到相同的效果。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-020",
    "name": "法术搭配 · 追踪白光",
    "subtitle": "Wiki 公式 · 短距离追踪 + 聚爆光束",
    "category": "输出",
    "difficulty": 1,
    "difficultyLabel": "入门",
    "tags": [
      "Wiki公式",
      "法术搭配",
      "示例 22"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "基础攻略：法术搭配",
      "穿刺追踪 / 示例 22：追踪白光",
      "穿刺追踪",
      "追踪白光",
      "法术搭配",
      "追踪白光"
    ],
    "capacity": 2,
    "wand": {
      "name": "法术搭配 · 追踪白光",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "HOMING_SHORT",
      "GLOWING_BOLT"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "基础攻略：法术搭配",
      "section": "穿刺追踪 / 示例 22：追踪白光"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>基础攻略：法术搭配 / 穿刺追踪 / 示例 22：追踪白光。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>聚爆光束黏在敌人身上每帧造成5的伤害， DPS 为300。你也可以增加一些增伤修正，增加一个伤害增强可以使 DPS 增加到900。</li><li>聚爆光束有自伤，击中换位法师能对你自己造成伤害，请小心行事。它失效的爆炸也能伤害到你自己，但是伤害不高。</li><li>追踪音符是一类需要搭配大量修正才能发挥出效果的穿刺追踪配置，但优点是完全没有自伤。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-021",
    "name": "法术搭配 · 追踪音符",
    "subtitle": "Wiki 公式 · 触发火花弹 + 四重散射施法 + 短距离追踪 + 沉重一击 + …",
    "category": "输出",
    "difficulty": 3,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "法术搭配",
      "示例 23"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "基础攻略：法术搭配",
      "穿刺追踪 / 示例 23：追踪音符",
      "穿刺追踪",
      "追踪音符",
      "法术搭配",
      "追踪音符"
    ],
    "capacity": 9,
    "wand": {
      "name": "法术搭配 · 追踪音符",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "LIGHT_BULLET_TRIGGER",
      "SCATTER_4",
      "HOMING_SHORT",
      "HEAVY_SHOT",
      "PINGPONG_PATH",
      "KANTELE_A",
      "KANTELE_D",
      "KANTELE_DIS",
      "KANTELE_E"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "基础攻略：法术搭配",
      "section": "穿刺追踪 / 示例 23：追踪音符"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>基础攻略：法术搭配 / 穿刺追踪 / 示例 23：追踪音符。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>需要为音符添加延长存在时间的修正、增伤修正和追踪修正，这样才能打出可观的伤害，优点是没有自伤。</li><li>追踪球闪非常强大，足以作为输出终端：</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-022",
    "name": "法术搭配 · 追踪球闪",
    "subtitle": "Wiki 公式 · 触发火花弹 + 短距离追踪 + 球状闪电",
    "category": "输出",
    "difficulty": 1,
    "difficultyLabel": "入门",
    "tags": [
      "Wiki公式",
      "法术搭配",
      "示例 24"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "基础攻略：法术搭配",
      "穿刺追踪 / 示例 24：追踪球闪",
      "穿刺追踪",
      "追踪球闪",
      "法术搭配",
      "追踪球闪"
    ],
    "capacity": 3,
    "wand": {
      "name": "法术搭配 · 追踪球闪",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "LIGHT_BULLET_TRIGGER",
      "HOMING_SHORT",
      "BALL_LIGHTNING"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "基础攻略：法术搭配",
      "section": "穿刺追踪 / 示例 24：追踪球闪"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>基础攻略：法术搭配 / 穿刺追踪 / 示例 24：追踪球闪。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>球状闪电能产生 3 个投射物，每个每帧造成12.5伤害，总 DPS 为2250。</li><li>球状闪电没有自伤，爆炸会造成极低的自伤，其危险性和电荷接近。电荷的注意事项也适用于它。</li><li>球状闪电的存在时间波动很大，添加一些延长存在时间的修正能使输出更稳定。</li><li>追踪雾/环也是不错的选择，不过它们虽然是穿刺投射物，却设置了伤害间隔，导致直接为它们添加增伤修正的效果不理想，通常会添加一些特殊修正。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-023",
    "name": "法术搭配 · 追踪雾/环 #1",
    "subtitle": "Wiki 公式 · 追踪 + 伤害领域 + 黏液雾",
    "category": "输出",
    "difficulty": 1,
    "difficultyLabel": "入门",
    "tags": [
      "Wiki公式",
      "法术搭配",
      "示例 25",
      "变体 #1"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "基础攻略：法术搭配",
      "穿刺追踪 / 示例 25：追踪雾/环",
      "穿刺追踪",
      "追踪雾/环",
      "法术搭配",
      "追踪雾/环"
    ],
    "capacity": 3,
    "wand": {
      "name": "法术搭配 · 追踪雾/环 #1",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "HOMING",
      "AREA_DAMAGE",
      "MIST_SLIME"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "基础攻略：法术搭配",
      "section": "穿刺追踪 / 示例 25：追踪雾/环"
    },
    "refs": [
      {
        "page": "基础攻略：追踪",
        "section": "其他有趣的组合"
      }
    ],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>基础攻略：法术搭配 / 穿刺追踪 / 示例 25：追踪雾/环。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>追踪伤害领域雾，每份伤害领域(法术)能为它增加210的 DPS ，无自伤。</li><li>雾可以换成环类法术，这样存在时间更长且不受地形阻隔，但没有无限法术时需消耗次数。</li><li>电弧需要两个以上投射物。这个例子中使用了能长时间存在的追踪雾。电弧会持续造成巨大的雷电和爆炸伤害：</li></ul><div class=\"rules\" style=\"font-size:10px;color:#7f9a9c\">其他收录来源：基础攻略：追踪 / 其他有趣的组合。</div><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-024",
    "name": "法术搭配 · 追踪雾/环 #2",
    "subtitle": "Wiki 公式 · 触发火花弹 + 短距离追踪 + 电浆束环绕 + 黏液雾",
    "category": "输出",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "法术搭配",
      "示例 25",
      "变体 #2"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "基础攻略：法术搭配",
      "穿刺追踪 / 示例 25：追踪雾/环",
      "穿刺追踪",
      "追踪雾/环",
      "法术搭配",
      "追踪雾/环"
    ],
    "capacity": 4,
    "wand": {
      "name": "法术搭配 · 追踪雾/环 #2",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "LIGHT_BULLET_TRIGGER",
      "HOMING_SHORT",
      "ORBIT_LASERS",
      "MIST_SLIME"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "基础攻略：法术搭配",
      "section": "穿刺追踪 / 示例 25：追踪雾/环"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>基础攻略：法术搭配 / 穿刺追踪 / 示例 25：追踪雾/环。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>追踪电浆环绕雾，DPS 约4000-5000，而由于雾掩蔽了电浆束环绕的电浆束粒子，在外围受到的自伤很低。</li><li>需小心换位法师，被传送到雾中心时受到的自伤会很高。</li><li>此外也有追踪电弧雾的组合，但过于危险，此处不做介绍。</li><li>追踪电浆具有非常恐怖的伤害，但对你自己威胁也很大，请谨慎使用。粘稠血液能一定程度上减少自伤，如果通过破防法师刷了 投射物抗性则可以大胆使用。可用的电浆法术有：</li><li>电浆束电浆束十字电浆切割器</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-025",
    "name": "法术搭配 · 追踪电浆 #1",
    "subtitle": "Wiki 公式 · 触发火花弹 + 短距离追踪 + 电浆切割器",
    "category": "输出",
    "difficulty": 1,
    "difficultyLabel": "入门",
    "tags": [
      "Wiki公式",
      "法术搭配",
      "示例 26",
      "变体 #1"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "基础攻略：法术搭配",
      "穿刺追踪 / 示例 26：追踪电浆",
      "穿刺追踪",
      "追踪电浆",
      "法术搭配",
      "追踪电浆"
    ],
    "capacity": 3,
    "wand": {
      "name": "法术搭配 · 追踪电浆 #1",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "LIGHT_BULLET_TRIGGER",
      "HOMING_SHORT",
      "LASER_EMITTER_CUTTER"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "基础攻略：法术搭配",
      "section": "穿刺追踪 / 示例 26：追踪电浆"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>基础攻略：法术搭配 / 穿刺追踪 / 示例 26：追踪电浆。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>电浆切割器（俗称绿电浆）的电浆束长度较短，即使触发打墙也不容易伤害到自己，可以塞入触发中搭配短距离追踪。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-026",
    "name": "法术搭配 · 追踪电浆 #2",
    "subtitle": "Wiki 公式 · 追踪 + 电浆束",
    "category": "输出",
    "difficulty": 1,
    "difficultyLabel": "入门",
    "tags": [
      "Wiki公式",
      "法术搭配",
      "示例 26",
      "变体 #2"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "基础攻略：法术搭配",
      "穿刺追踪 / 示例 26：追踪电浆",
      "穿刺追踪",
      "追踪电浆",
      "法术搭配",
      "追踪电浆"
    ],
    "capacity": 2,
    "wand": {
      "name": "法术搭配 · 追踪电浆 #2",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "HOMING",
      "LASER_EMITTER"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "基础攻略：法术搭配",
      "section": "穿刺追踪 / 示例 26：追踪电浆"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>基础攻略：法术搭配 / 穿刺追踪 / 示例 26：追踪电浆。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>电浆束（俗称蓝电浆）的电浆束长度非常长，如果塞进触发里打墙了就会伤害到自己，所以最好不放入触发，直接搭配追踪。</li><li>确保背后的短距离内没有敌人，否则电浆束会扭头扫到你。</li><li>如果你有投射物排斥领域，那么这个组合会对你安全不少。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-027",
    "name": "法术搭配 · 追踪电浆 #3",
    "subtitle": "Wiki 公式 · 触发火花弹 + 短距离追踪 + 二重施法 + 电浆束十字 + …",
    "category": "输出",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "法术搭配",
      "示例 26",
      "变体 #3"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "基础攻略：法术搭配",
      "穿刺追踪 / 示例 26：追踪电浆",
      "穿刺追踪",
      "追踪电浆",
      "法术搭配",
      "追踪电浆"
    ],
    "capacity": 5,
    "wand": {
      "name": "法术搭配 · 追踪电浆 #3",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "LIGHT_BULLET_TRIGGER",
      "HOMING_SHORT",
      "BURST_2",
      "LASER_EMITTER_FOUR",
      "MIST_SLIME"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "基础攻略：法术搭配",
      "section": "穿刺追踪 / 示例 26：追踪电浆"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>基础攻略：法术搭配 / 穿刺追踪 / 示例 26：追踪电浆。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>使用雾来掩蔽电浆束十字的电浆束，自伤很低，但类似于追踪电浆环绕雾，需要小心换位法师。</li><li>此外也可以用混沌转化移除电浆束的自伤，但此方法并不实用，此处不做介绍。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-028",
    "name": "法术搭配 · 单易爆配置 #1",
    "subtitle": "Wiki 公式 · 触发火花弹 + 易爆 + 光剑",
    "category": "输出",
    "difficulty": 1,
    "difficultyLabel": "入门",
    "tags": [
      "Wiki公式",
      "法术搭配",
      "示例 27",
      "变体 #1"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "基础攻略：法术搭配",
      "堆叠易爆 / 示例 27：单易爆配置",
      "堆叠易爆",
      "单易爆配置",
      "法术搭配",
      "单易爆配置"
    ],
    "capacity": 3,
    "wand": {
      "name": "法术搭配 · 单易爆配置 #1",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "LIGHT_BULLET_TRIGGER",
      "EXPLOSIVE_PROJECTILE",
      "LUMINOUS_DRILL"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "基础攻略：法术搭配",
      "section": "堆叠易爆 / 示例 27：单易爆配置"
    },
    "refs": [
      {
        "page": "爆炸机制",
        "section": "爆炸开关[1] / 示例 2"
      }
    ],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>基础攻略：法术搭配 / 堆叠易爆 / 示例 27：单易爆配置。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>易爆光剑，击中敌人或较硬的材料时会产生325的爆炸，有自伤。</li><li>它是单易爆配置中相对安全的一个，因为击中柔软地形不容易爆炸，也就相对不容易自伤。</li><li>你也可以继续增加光剑的数量，每增加一个就多325的伤害，但是如果你没有爆炸免疫，它对你也越危险。</li><li>易爆提供了 15 像素的爆炸半径修正，施法块最终的爆炸半径修正大于 0 ，启用了光剑的提前失效爆炸开关和最低爆炸伤害机制。易爆提供的 15 像素的爆炸半径修正加上光剑固有的 20 像素的爆炸半径，超过了 32 像素，获得了325的最低爆炸伤害。</li><li>这个配置有自伤，但只要不射击贴脸的敌人通常是安全的。因为这种情况下光剑只有在命中敌人或者和地形发生碰撞时才会爆炸，而触发弹击中地形时会朝相反的方向释放载荷，这在大部分情况下能够避免光剑碰撞地形失效，而光剑本身也能穿透较柔软的地形而不失效。</li></ul><div class=\"rules\" style=\"font-size:10px;color:#7f9a9c\">其他收录来源：爆炸机制 / 爆炸开关[1] / 示例 2。</div><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-029",
    "name": "法术搭配 · 单易爆配置 #2",
    "subtitle": "Wiki 公式 · 触发火花弹 + 易爆 + 水",
    "category": "输出",
    "difficulty": 1,
    "difficultyLabel": "入门",
    "tags": [
      "Wiki公式",
      "法术搭配",
      "示例 27",
      "变体 #2"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "基础攻略：法术搭配",
      "堆叠易爆 / 示例 27：单易爆配置",
      "堆叠易爆",
      "单易爆配置",
      "法术搭配",
      "单易爆配置"
    ],
    "capacity": 3,
    "wand": {
      "name": "法术搭配 · 单易爆配置 #2",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "LIGHT_BULLET_TRIGGER",
      "EXPLOSIVE_PROJECTILE",
      "MATERIAL_WATER"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "基础攻略：法术搭配",
      "section": "堆叠易爆 / 示例 27：单易爆配置"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>基础攻略：法术搭配 / 堆叠易爆 / 示例 27：单易爆配置。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>易爆液滴，击中敌人或地形会产生325的爆炸，可以造成技巧击杀，有自伤。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-030",
    "name": "法术搭配 · 单易爆配置 #3",
    "subtitle": "Wiki 公式 · 触发火花弹 + 易爆 + 召唤空心蛋",
    "category": "输出",
    "difficulty": 1,
    "difficultyLabel": "入门",
    "tags": [
      "Wiki公式",
      "法术搭配",
      "示例 27",
      "变体 #3"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "基础攻略：法术搭配",
      "堆叠易爆 / 示例 27：单易爆配置",
      "堆叠易爆",
      "单易爆配置",
      "法术搭配",
      "单易爆配置"
    ],
    "capacity": 3,
    "wand": {
      "name": "法术搭配 · 单易爆配置 #3",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "LIGHT_BULLET_TRIGGER",
      "EXPLOSIVE_PROJECTILE",
      "SUMMON_HOLLOW_EGG"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "基础攻略：法术搭配",
      "section": "堆叠易爆 / 示例 27：单易爆配置"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>基础攻略：法术搭配 / 堆叠易爆 / 示例 27：单易爆配置。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>易爆蛋，击中敌人或地形会产生325的爆炸，可以造成技巧击杀，有自伤，击中地形时有可能弹回来炸到你。</li><li>没有爆炸免疫强烈不推荐使用。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-031",
    "name": "法术搭配 · 单易爆配置 #4",
    "subtitle": "Wiki 公式 · 触发火花弹 + 集束弹 + 召唤空心蛋",
    "category": "输出",
    "difficulty": 1,
    "difficultyLabel": "入门",
    "tags": [
      "Wiki公式",
      "法术搭配",
      "示例 27",
      "变体 #4"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "基础攻略：法术搭配",
      "堆叠易爆 / 示例 27：单易爆配置",
      "堆叠易爆",
      "单易爆配置",
      "法术搭配",
      "单易爆配置"
    ],
    "capacity": 3,
    "wand": {
      "name": "法术搭配 · 单易爆配置 #4",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "LIGHT_BULLET_TRIGGER",
      "CLUSTERMOD",
      "SUMMON_HOLLOW_EGG"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "基础攻略：法术搭配",
      "section": "堆叠易爆 / 示例 27：单易爆配置"
    },
    "refs": [
      {
        "page": "爆炸机制",
        "section": "爆炸开关[1] / 示例 2"
      }
    ],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>基础攻略：法术搭配 / 堆叠易爆 / 示例 27：单易爆配置。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>霰爆蛋，与易爆蛋类似，但产生的是130的爆炸。</li><li>霰爆弹提供了 4 像素的爆炸半径修正，施法块最终的爆炸半径修正大于 0 ，启用了召唤空心蛋的提前失效爆炸开关和最低爆炸伤害机制。霰爆弹提供的 4 像素的爆炸半径修正加上召唤空心蛋固有的 20 像素的爆炸半径，没有超过 32 像素，因此没有最低爆炸伤害，最终爆炸伤害为130。</li><li>霰爆弹修正召唤空心蛋时不会生成额外的投射物。</li><li>有自伤，小心触发火花弹击中地形导致蛋弹回来。</li><li>爆炸没有施法者信息，会造成技巧击杀。</li></ul><div class=\"rules\" style=\"font-size:10px;color:#7f9a9c\">其他收录来源：爆炸机制 / 爆炸开关[1] / 示例 2。</div><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-032",
    "name": "法术搭配 · 单易爆配置 #5",
    "subtitle": "Wiki 公式 · 触发火花弹 + 易爆 + 归零 + 圆锯片",
    "category": "输出",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "法术搭配",
      "示例 27",
      "变体 #5"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "基础攻略：法术搭配",
      "堆叠易爆 / 示例 27：单易爆配置",
      "堆叠易爆",
      "单易爆配置",
      "法术搭配",
      "单易爆配置"
    ],
    "capacity": 4,
    "wand": {
      "name": "法术搭配 · 单易爆配置 #5",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "LIGHT_BULLET_TRIGGER",
      "EXPLOSIVE_PROJECTILE",
      "NOLLA",
      "DISC_BULLET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "基础攻略：法术搭配",
      "section": "堆叠易爆 / 示例 27：单易爆配置"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>基础攻略：法术搭配 / 堆叠易爆 / 示例 27：单易爆配置。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>易爆锯片，击中敌人或地形会产生325的爆炸，无自伤。</li><li>圆锯片可以更换为巨型锯片。</li><li>没有零时的话锯片可能弹回来伤到你，但是爆炸是没有自伤的。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-033",
    "name": "法术搭配 · 双易爆配置 #1",
    "subtitle": "Wiki 公式 · 触发火花弹 + 易爆 ×2 + 链锯",
    "category": "输出",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "法术搭配",
      "示例 28",
      "变体 #1"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "基础攻略：法术搭配",
      "堆叠易爆 / 示例 28：双易爆配置",
      "堆叠易爆",
      "双易爆配置",
      "法术搭配",
      "双易爆配置"
    ],
    "capacity": 4,
    "wand": {
      "name": "法术搭配 · 双易爆配置 #1",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "LIGHT_BULLET_TRIGGER",
      "EXPLOSIVE_PROJECTILE",
      "EXPLOSIVE_PROJECTILE",
      "CHAINSAW"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "基础攻略：法术搭配",
      "section": "堆叠易爆 / 示例 28：双易爆配置"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>基础攻略：法术搭配 / 堆叠易爆 / 示例 28：双易爆配置。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>双易爆链锯，击中敌人或地形会产生325的爆炸，无自伤。</li><li>你可以尽情堆叠常见投射物，如更多的链锯、挖掘魔弹、火花弹、三联魔弹等等，它们没有爆炸自伤。弹跳绿豆、连锁魔弹和冰冷凝视除外，前者达不到保底伤害，后两者有爆炸自伤。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-034",
    "name": "法术搭配 · 双易爆配置 #2",
    "subtitle": "Wiki 公式 · 触发火花弹 + 二重施法 + 链锯 + 复制随机法术 + …",
    "category": "输出",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "法术搭配",
      "示例 28",
      "变体 #2"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "基础攻略：法术搭配",
      "堆叠易爆 / 示例 28：双易爆配置",
      "堆叠易爆",
      "双易爆配置",
      "法术搭配",
      "双易爆配置"
    ],
    "capacity": 5,
    "wand": {
      "name": "法术搭配 · 双易爆配置 #2",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "LIGHT_BULLET_TRIGGER",
      "BURST_2",
      "CHAINSAW",
      "DRAW_RANDOM",
      "EXPLOSIVE_PROJECTILE"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "基础攻略：法术搭配",
      "section": "堆叠易爆 / 示例 28：双易爆配置"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>基础攻略：法术搭配 / 堆叠易爆 / 示例 28：双易爆配置。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>如果你只有 1 个易爆，可以用复制随机法术凑足数量玩双易爆。但这个构型局限性比较大，需保证易爆后面和弃牌堆里没有法术。</li><li>也可以使用复制三个随机法术和复制随机法术三次。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-035",
    "name": "法术搭配 · 强制暴击",
    "subtitle": "Wiki 公式 · 四重施法 + 水 + 伤害增强 + 潮湿暴击 + …",
    "category": "输出",
    "difficulty": 3,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "法术搭配",
      "示例 29"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "基础攻略：法术搭配",
      "暴击配置 / 示例 29：强制暴击",
      "暴击配置",
      "强制暴击",
      "法术搭配",
      "强制暴击"
    ],
    "capacity": 7,
    "wand": {
      "name": "法术搭配 · 强制暴击",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_4",
      "MATERIAL_WATER",
      "DAMAGE",
      "HITFX_CRITICAL_WATER",
      "LIGHT_BULLET",
      "LIGHT_BULLET",
      "LIGHT_BULLET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "基础攻略：法术搭配",
      "section": "暴击配置 / 示例 29：强制暴击"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>基础攻略：法术搭配 / 暴击配置 / 示例 29：强制暴击。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>这个配置具有 115% 的暴击率，能稳定造成 5.75 倍伤害，伤害达到299。</li><li>不过需要注意的是，个别敌人（如穿心法师、引力法师）和个别Boss（如魔杖鉴赏家、法师领主）免疫暴击，这意味着暴击只能造成原伤害。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-036",
    "name": "法术搭配 · 触手 #1",
    "subtitle": "Wiki 公式 · 轻盈一击 + 召唤触手",
    "category": "输出",
    "difficulty": 1,
    "difficultyLabel": "入门",
    "tags": [
      "Wiki公式",
      "法术搭配",
      "示例 30",
      "变体 #1"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "基础攻略：法术搭配",
      "触手 / 示例 30：触手",
      "触手",
      "触手",
      "法术搭配",
      "触手"
    ],
    "capacity": 2,
    "wand": {
      "name": "法术搭配 · 触手 #1",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "LIGHT_SHOT",
      "TENTACLE"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "基础攻略：法术搭配",
      "section": "触手 / 示例 30：触手"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>基础攻略：法术搭配 / 触手 / 示例 30：触手。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>加速触手，高速的触手会多判造成高额伤害，一定情况下还可以穿墙。</li><li>使用轻盈一击加速，轻盈一击减少的是 投射物伤害，不影响触手的 近战伤害。也可以使用加速进行修正。</li><li>一般需要借助机枪的技巧提高射速以提升手感，但要小心触手拉回敌人的投射物。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-037",
    "name": "法术搭配 · 触手 #2",
    "subtitle": "Wiki 公式 · 电浆束环绕 + 召唤触手",
    "category": "输出",
    "difficulty": 1,
    "difficultyLabel": "入门",
    "tags": [
      "Wiki公式",
      "法术搭配",
      "示例 30",
      "变体 #2"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "基础攻略：法术搭配",
      "触手 / 示例 30：触手",
      "触手",
      "触手",
      "法术搭配",
      "触手"
    ],
    "capacity": 2,
    "wand": {
      "name": "法术搭配 · 触手 #2",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "ORBIT_LASERS",
      "TENTACLE"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "基础攻略：法术搭配",
      "section": "触手 / 示例 30：触手"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>基础攻略：法术搭配 / 触手 / 示例 30：触手。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>电浆束环绕触手，常规情况下电浆束完全没有自伤。</li><li>要小心手抖法师，被它击中后电浆束就可以对你造成伤害了。</li><li>需要注意的是，触手需要依附于一个实体才能存在：</li><li>如果直接从魔杖释放或从失效触发投射物释放触手，触手会从玩家身上射出。</li><li>如果使用触发或定时投射物释放触手，触手会从触发或定时投射物上射出，且如果触发或定时投射物失效，触手也会立刻失效。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-038",
    "name": "机枪杖 · 充能和延迟",
    "subtitle": "Wiki 公式 · 触发火花弹 + 核弹 + 火花弹",
    "category": "输出",
    "difficulty": 1,
    "difficultyLabel": "入门",
    "tags": [
      "Wiki公式",
      "机枪杖",
      "示例 1"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "基础攻略：机枪杖",
      "双充概念的复习 / 示例 1：充能和延迟",
      "双充概念的复习",
      "充能和延迟",
      "机枪杖",
      "充能和延迟"
    ],
    "capacity": 3,
    "wand": {
      "name": "机枪杖 · 充能和延迟",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "LIGHT_BULLET_TRIGGER",
      "NUKE",
      "LIGHT_BULLET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "基础攻略：机枪杖",
      "section": "双充概念的复习 / 示例 1：充能和延迟"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>基础攻略：机枪杖 / 双充概念的复习 / 示例 1：充能和延迟。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>核弹会增加延迟和巨量的充能，但它处于触发火花弹创建的子施法块中，只有对充能的影响有效。</li><li>第一次施法打出包有核弹的触发火花弹的同时会应用延迟，但还不会应用充能。第二次施法打出火花弹，牌库被打空进入充能，就会同时应用延迟和巨量的充能。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-039",
    "name": "机枪杖 · 链锯的作用",
    "subtitle": "Wiki 公式 · 二重施法 + 链锯 + 火花弹",
    "category": "输出",
    "difficulty": 1,
    "difficultyLabel": "入门",
    "tags": [
      "Wiki公式",
      "机枪杖",
      "示例 2"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "基础攻略：机枪杖",
      "关键法术 / 示例 2：链锯的作用",
      "关键法术",
      "链锯的作用",
      "机枪杖",
      "链锯的作用"
    ],
    "capacity": 3,
    "wand": {
      "name": "机枪杖 · 链锯的作用",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_2",
      "CHAINSAW",
      "LIGHT_BULLET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "基础攻略：机枪杖",
      "section": "关键法术 / 示例 2：链锯的作用"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>基础攻略：机枪杖 / 关键法术 / 示例 2：链锯的作用。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>调换了链锯和火花弹的顺序，我们会发现射速似乎慢了不少。</li><li>这是因为链锯只在被抽取到时清空延迟，在它之后增加的延迟它概不负责。而链锯之后的火花弹增加了 0.05 秒（3 帧）的延迟，于是这就成为了一把每 3 帧射击 1 次，每秒射击 20 次的广义机枪。</li><li>可见，链锯的顺序很重要。</li><li>其他法术对延迟的修改是直接做减法，所以没有顺序上的讲究。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-040",
    "name": "机枪杖 · 触发的作用 #1",
    "subtitle": "Wiki 公式 · 四重施法 + 火花弹 + 链锯 ×3",
    "category": "输出",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "机枪杖",
      "示例 3",
      "变体 #1"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "基础攻略：机枪杖",
      "因杖制宜 / 示例 3：触发的作用",
      "因杖制宜",
      "触发的作用",
      "机枪杖",
      "触发的作用"
    ],
    "capacity": 5,
    "wand": {
      "name": "机枪杖 · 触发的作用 #1",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_4",
      "LIGHT_BULLET",
      "CHAINSAW",
      "CHAINSAW",
      "CHAINSAW"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "基础攻略：机枪杖",
      "section": "因杖制宜 / 示例 3：触发的作用"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>基础攻略：机枪杖 / 因杖制宜 / 示例 3：触发的作用。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>同时释放火花弹和 3 个链锯，使这把魔杖成为了每帧射击 1 次的机枪。</li><li>但这把机枪是好用的吗？</li><li>每帧射出 1 发火花弹和 3 发链锯，却只有火花弹能远程击中敌人，每个火花弹造成3的伤害， DPS 只有 180 。</li><li>此外，链锯会增加 6° 的散射，同时释放 3 个链锯，散射增加了 18° ，这又进一步稀释了输出。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-041",
    "name": "机枪杖 · 触发的作用 #2",
    "subtitle": "Wiki 公式 · 二重施法 + 火花弹 + 链锯 ×3",
    "category": "输出",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "机枪杖",
      "示例 3",
      "变体 #2"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "基础攻略：机枪杖",
      "因杖制宜 / 示例 3：触发的作用",
      "因杖制宜",
      "触发的作用",
      "机枪杖",
      "触发的作用"
    ],
    "capacity": 5,
    "wand": {
      "name": "机枪杖 · 触发的作用 #2",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_2",
      "LIGHT_BULLET",
      "CHAINSAW",
      "CHAINSAW",
      "CHAINSAW"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "基础攻略：机枪杖",
      "section": "因杖制宜 / 示例 3：触发的作用"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>基础攻略：机枪杖 / 因杖制宜 / 示例 3：触发的作用。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>只同时释放火花弹和 1 个链锯，其他链锯分次释放，这把魔杖依然是机枪。</li><li>虽然每帧都在射击，但每 3 帧才射出一发能远程攻击敌人的火花弹， DPS 只有 60 ，也不好用。</li><li>在这里我们先停下来思考一下：为什么我们需要 3 个链锯？延迟只需要 1 个链锯就能清零，我们需要 3 个链锯是为了把充能清零。</li><li>可是，让链锯这样 1 蓝能打 12.75 伤的高数值法术仅仅发挥减充能的作用，未免也太浪费了。有什么办法让它们也能对敌人造成伤害吗？</li><li>有的，利用触发配置就能达到这一点，而且减充能的效果在触发创建的子施法块中也能生效，输出和减充能两不误！</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-042",
    "name": "机枪杖 · 回绕",
    "subtitle": "Wiki 公式 · 二重施法 + 触发火花弹 + 链锯 ×2 + 光",
    "category": "输出",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "机枪杖",
      "示例 4"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "基础攻略：机枪杖",
      "利用回绕减少充能 / 示例 4：回绕",
      "利用回绕减少充能",
      "回绕",
      "机枪杖",
      "回绕"
    ],
    "capacity": 5,
    "wand": {
      "name": "机枪杖 · 回绕",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_2",
      "LIGHT_BULLET_TRIGGER",
      "CHAINSAW",
      "CHAINSAW",
      "LIGHT"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "基础攻略：机枪杖",
      "section": "利用回绕减少充能 / 示例 4：回绕"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>基础攻略：机枪杖 / 利用回绕减少充能 / 示例 4：回绕。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>第一次施法同时打出 1 发带有 1 个链锯的触发火花弹和 1 个链锯，链锯清空了延迟。施法结束后它们被全部移入弃牌堆，而牌库中还剩下 1 个光修正，不会进入充能。</li><li>第二次施法时，光修正的抽取产生了回绕，把弃牌堆中的所有法术回收到牌库。接下来光修正完成它的那次抽取，抽到了二重施法，之后的流程就和第一次施法一样了。这次施法结束后会进入充能。</li><li>在进入充能之前，我们在 2 次施法中共打出了 4 份链锯，共减少了 0.67 秒（40 帧）充能时间，对付 0.5 秒充能绰绰有余。</li><li>于是，我们用 2 个链锯打出了 4 份链锯的效果，成功让它变成了每帧射出 1 发触发火花弹的机枪。</li><li>这个例子中的光修正也可以更改为其他能抽取的法术，比如二重施法等等。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-043",
    "name": "机枪杖 · 法术的位置",
    "subtitle": "Wiki 公式 · 二重施法 + 水 + 触发火花弹 + 额外法力 + …",
    "category": "输出",
    "difficulty": 3,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "机枪杖",
      "示例 5"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "基础攻略：机枪杖",
      "使用蓝球 / 示例 5：法术的位置",
      "使用蓝球",
      "法术的位置",
      "机枪杖",
      "法术的位置"
    ],
    "capacity": 9,
    "wand": {
      "name": "机枪杖 · 法术的位置",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_2",
      "MATERIAL_WATER",
      "LIGHT_BULLET_TRIGGER",
      "MANA_REDUCE",
      "SCATTER_3",
      "SPITTER",
      "SPITTER",
      "SPITTER",
      "ENERGY_SHIELD"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "基础攻略：机枪杖",
      "section": "使用蓝球 / 示例 5：法术的位置"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>基础攻略：机枪杖 / 使用蓝球 / 示例 5：法术的位置。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>水 (法术)的减延迟能力有限，所以要把蓝球放入触发内部规避它增加的 0.17 秒（10 帧）延迟。</li><li>能量盾是一个能给予极强防护效果的被动法术，但被动效果并不需要释放也能生效，它相当于一个 10 蓝但没有任何效果的修正，所以应该减少抽取到它的次数。这里把它放在杖末进行回绕，每轮施法中它前面的所有法术都会释放 2 次，只有它被释放 1 次，起到了省蓝的效果。</li><li>这个魔杖一轮施法分两次施法，两次都释放了蓝球，相当于蓝球提供了 60 蓝的额度。第一次施法除了蓝球以外的蓝耗是 26 ，第二次则在第一次的基础上增加了能量盾的 10 蓝耗，所以不算蓝球时两轮耗蓝之和为 62 ，也即透支了 2 蓝耗。每 2 帧施法 1 轮，所以每秒蓝耗仅为 60 。如果没有这个蓝球，每秒蓝耗将会是 1860 ，非常夸张。</li><li>此外，游戏后期也可以使用血魔法回蓝，它也能减少大量充能和延迟，但代价是会快速消耗血量。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-044",
    "name": "机枪杖 · 降低射速 #1",
    "subtitle": "Wiki 公式 · 二重施法 ×2 + 触发火花弹 + 挖掘魔弹 ×2 + 链锯",
    "category": "输出",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "机枪杖",
      "示例 6",
      "变体 #1"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "基础攻略：机枪杖",
      "降低射速 / 示例 6：降低射速",
      "降低射速",
      "降低射速",
      "机枪杖",
      "降低射速"
    ],
    "capacity": 6,
    "wand": {
      "name": "机枪杖 · 降低射速 #1",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_2",
      "LIGHT_BULLET_TRIGGER",
      "BURST_2",
      "DIGGER",
      "DIGGER",
      "CHAINSAW"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "基础攻略：机枪杖",
      "section": "降低射速 / 示例 6：降低射速"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>基础攻略：机枪杖 / 降低射速 / 示例 6：降低射速。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>每帧射击 1 次的机枪，每轮蓝耗 11 ，每秒蓝耗 660 。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-045",
    "name": "机枪杖 · 降低射速 #2",
    "subtitle": "Wiki 公式 · 二重施法 ×2 + 链锯 + 触发火花弹 + 挖掘魔弹 ×2",
    "category": "输出",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "机枪杖",
      "示例 6",
      "变体 #2"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "基础攻略：机枪杖",
      "降低射速 / 示例 6：降低射速",
      "降低射速",
      "降低射速",
      "机枪杖",
      "降低射速"
    ],
    "capacity": 6,
    "wand": {
      "name": "机枪杖 · 降低射速 #2",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_2",
      "CHAINSAW",
      "LIGHT_BULLET_TRIGGER",
      "BURST_2",
      "DIGGER",
      "DIGGER"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "基础攻略：机枪杖",
      "section": "降低射速 / 示例 6：降低射速"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>基础攻略：机枪杖 / 降低射速 / 示例 6：降低射速。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>通过前置链锯保留触发火花弹添加的 0.05 秒（3 帧）延迟，这就变成每 3 帧射击 1 次的广义机枪，每秒蓝耗变为原来的三分之一，由 660 变成 220 ，这对于普通的 4 级杖是可以接受的。</li><li>当然， DPS 自然也降为原来的三分之一，由 1140 降至 380 。</li><li>我们知道，蓝球射速越快效果越强，降低攻速实际上也会降低蓝球的效果，有什么办法能既降低攻速又不降低蓝球的效果吗？</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-046",
    "name": "追踪 · 类法术",
    "subtitle": "Wiki 公式 · 穿刺 + 迫近传送 + 嗜血 + 火花弹",
    "category": "输出",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "追踪",
      "追踪类法术"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "基础攻略：追踪",
      "追踪类法术",
      "追踪类法术",
      "追踪",
      "追踪类法术"
    ],
    "capacity": 4,
    "wand": {
      "name": "追踪 · 类法术",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "PIERCING_SHOT",
      "HOMING_AREA",
      "BLOODLUST",
      "LIGHT_BULLET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "基础攻略：追踪",
      "section": "追踪类法术"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>基础攻略：追踪 / 追踪类法术。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>追踪类法术可以让投射物朝着敌人的位置前进，如果投射物拥有穿刺效果将会跟随/停留在敌人的位置上。不同的追踪法术有着不同的用途。多次叠加追踪不会增加寻敌范围，只会增加向目标追踪而去的优先级。</li><li>追踪：很有用但可能会瞄准地形后面的敌人，导致一头撞向地形而不是越过它。</li><li>短距离追踪：工作原理和追踪完全相同，但目标是更近的敌人。这在障碍物多的地方会比追踪更好用，因为短距离追踪在发现敌人前会有更长的时间沿原轨迹前进，这使得投射物的行为更符合你的预期。</li><li>投射物区域传送：使得投射物在接近敌人后，直接传送到敌人的位置上并命中敌人。</li><li>瞄准弧度：在需要手动引导投射物方向时非常有用。它可以用来抵消终极锯片对玩家的追踪。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-047",
    "name": "追踪 · 伤害类型",
    "subtitle": "Wiki 公式 · 穿刺 + 冰冻 + 火花弹",
    "category": "输出",
    "difficulty": 1,
    "difficultyLabel": "入门",
    "tags": [
      "Wiki公式",
      "追踪",
      "伤害类型"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "基础攻略：追踪",
      "伤害类型",
      "伤害类型",
      "追踪",
      "伤害类型"
    ],
    "capacity": 3,
    "wand": {
      "name": "追踪 · 伤害类型",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "PIERCING_SHOT",
      "FREEZE",
      "LIGHT_BULLET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "基础攻略：追踪",
      "section": "伤害类型"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>基础攻略：追踪 / 伤害类型。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>这个火花弹只有0点投射物伤害，但是它保有5点冰冻伤害。因此，它仍能造成伤害。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-048",
    "name": "追踪 · 触发",
    "subtitle": "Wiki 公式 · 穿刺 + 追踪 + 触发火花弹 + 分裂弹",
    "category": "输出",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "追踪",
      "触发"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "基础攻略：追踪",
      "触发",
      "触发",
      "追踪",
      "触发"
    ],
    "capacity": 4,
    "wand": {
      "name": "追踪 · 触发",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "PIERCING_SHOT",
      "HOMING",
      "LIGHT_BULLET_TRIGGER",
      "SPITTER"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "基础攻略：追踪",
      "section": "触发"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>基础攻略：追踪 / 触发。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>这个例子中，触发火花弹造成0伤害，但是它接触敌人或玩家的每一帧都会产生一个分裂弹（有效载荷），一秒触发60次。它对玩家无害。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-049",
    "name": "追踪 · 法力消耗",
    "subtitle": "Wiki 公式 · 追加触发 + 穿刺 + 追踪 + 火花弹 + …",
    "category": "输出",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "追踪",
      "法力消耗"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "基础攻略：追踪",
      "法力消耗",
      "法力消耗",
      "追踪",
      "法力消耗"
    ],
    "capacity": 5,
    "wand": {
      "name": "追踪 · 法力消耗",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "ADD_TRIGGER",
      "PIERCING_SHOT",
      "HOMING",
      "LIGHT_BULLET",
      "SPITTER"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "基础攻略：追踪",
      "section": "法力消耗"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>基础攻略：追踪 / 法力消耗。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>上面提到的大多数法术的法力消耗都很高，使用追加触发法术可以免去这些法力消耗。</li><li>（可以看看：专家攻略：特殊进阶法术#追加触发）</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-050",
    "name": "追踪 · 自带穿刺的法术 #1",
    "subtitle": "Wiki 公式 · 追踪 + 伤害增强 + 黏液雾",
    "category": "输出",
    "difficulty": 1,
    "difficultyLabel": "入门",
    "tags": [
      "Wiki公式",
      "追踪",
      "自带穿刺的法术",
      "变体 #1"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "基础攻略：追踪",
      "自带穿刺的法术",
      "自带穿刺的法术",
      "追踪",
      "自带穿刺的法术"
    ],
    "capacity": 3,
    "wand": {
      "name": "追踪 · 自带穿刺的法术 #1",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "HOMING",
      "DAMAGE",
      "MIST_SLIME"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "基础攻略：追踪",
      "section": "自带穿刺的法术"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>基础攻略：追踪 / 自带穿刺的法术。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>音符法术每帧都会判定一次，但它们需要用其他修正增加存在时间，否则它们只有2帧的存在时间：</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-051",
    "name": "追踪 · 自带穿刺的法术 #2",
    "subtitle": "Wiki 公式 · 追踪 + 伤害增强 + 延长存在时间 + 二重施法 + …",
    "category": "输出",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "追踪",
      "自带穿刺的法术",
      "变体 #2"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "基础攻略：追踪",
      "自带穿刺的法术",
      "自带穿刺的法术",
      "追踪",
      "自带穿刺的法术"
    ],
    "capacity": 6,
    "wand": {
      "name": "追踪 · 自带穿刺的法术 #2",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "HOMING",
      "DAMAGE",
      "LIFETIME",
      "BURST_2",
      "KANTELE_A",
      "OCARINA_A"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "基础攻略：追踪",
      "section": "自带穿刺的法术"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>基础攻略：追踪 / 自带穿刺的法术。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><p>原页面没有为这条公式提供独立的分段说明，请以 Wiki 原页面与法术数据为准。</p><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-052",
    "name": "追踪 · 其他有趣的组合 #1",
    "subtitle": "Wiki 公式 · 追踪 + 电弧 + 二重施法 + 黏液雾 ×2",
    "category": "输出",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "追踪",
      "其他有趣的组合",
      "变体 #1"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "基础攻略：追踪",
      "其他有趣的组合",
      "其他有趣的组合",
      "追踪",
      "其他有趣的组合"
    ],
    "capacity": 5,
    "wand": {
      "name": "追踪 · 其他有趣的组合 #1",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "HOMING",
      "ARC_ELECTRIC",
      "BURST_2",
      "MIST_SLIME",
      "MIST_SLIME"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "基础攻略：追踪",
      "section": "其他有趣的组合"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>基础攻略：追踪 / 其他有趣的组合。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>大多数静态投射物都具有穿刺、穿凿和非常长的存在时间。环类法术的判定速度要比雾类法术快一些，每15帧判定一次，并且能不受阻碍地穿过地形。这可以轻松清理整个生物群系中的怪，如果有需要，回旋镖法术或回旋法术天赋可以让它们在你四处探索时跟随着你：</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-053",
    "name": "追踪 · 其他有趣的组合 #2",
    "subtitle": "Wiki 公式 · 追踪 + 伤害增强 + 雷电之环",
    "category": "输出",
    "difficulty": 1,
    "difficultyLabel": "入门",
    "tags": [
      "Wiki公式",
      "追踪",
      "其他有趣的组合",
      "变体 #2"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "基础攻略：追踪",
      "其他有趣的组合",
      "其他有趣的组合",
      "追踪",
      "其他有趣的组合"
    ],
    "capacity": 3,
    "wand": {
      "name": "追踪 · 其他有趣的组合 #2",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "HOMING",
      "DAMAGE",
      "ELECTROCUTION_FIELD"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "基础攻略：追踪",
      "section": "其他有趣的组合"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>基础攻略：追踪 / 其他有趣的组合。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><p>原页面没有为这条公式提供独立的分段说明，请以 Wiki 原页面与法术数据为准。</p><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-054",
    "name": "传统高伤 · 简单示范",
    "subtitle": "Wiki 公式 · 陶 + 一分为十 ×3 + 生命变力量 + 潮湿暴击 + …",
    "category": "高伤",
    "difficulty": 4,
    "difficultyLabel": "高难",
    "tags": [
      "Wiki公式",
      "传统高伤",
      "简单示范"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：传统高伤法杖",
      "简单示范",
      "简单示范",
      "传统高伤",
      "简单示范"
    ],
    "capacity": 14,
    "wand": {
      "name": "传统高伤 · 简单示范",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "TAU",
      "DIVIDE_10",
      "DIVIDE_10",
      "BLOOD_TO_POWER",
      "HITFX_CRITICAL_WATER",
      "DIVIDE_10",
      "MU",
      "RUBBER_BALL",
      "MATERIAL_WATER",
      "RESET",
      "SPEED",
      "ACCELERATING_SHOT",
      "HOMING_ROTATE",
      "PIERCING_SHOT"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：传统高伤法杖",
      "section": "简单示范"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：传统高伤法杖 / 简单示范。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>这是一个相对容易搭配的差速绿豆杖示例，运用了 D100（即一分为 100，下同）血转力、穿刺和水暴击，如果你有不少于 55000 的生命值，则可以对三眼造成 4 万亿 DPS。通过沾染神佑魔药或堆叠足够的光洁铠甲天赋来尽可能的减少血液变力量对你造成的伤害。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-055",
    "name": "传统高伤 · 搭配D800修正",
    "subtitle": "Wiki 公式 · 穷尽施法 + 穿刺 + 重力 + 弹跳绿豆 + …",
    "category": "高伤",
    "difficulty": 5,
    "difficultyLabel": "终局",
    "tags": [
      "Wiki公式",
      "传统高伤",
      "搭配D800修正"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：传统高伤法杖",
      "搭配D800修正",
      "搭配D800修正",
      "传统高伤",
      "搭配D800修正"
    ],
    "capacity": 19,
    "wand": {
      "name": "传统高伤 · 搭配D800修正",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_X",
      "PIERCING_SHOT",
      "GRAVITY",
      "RUBBER_BALL",
      "MATERIAL_WATER",
      "DIVIDE_10",
      "DIVIDE_10",
      "DIVIDE_4",
      "DIVIDE_2",
      "ADD_TRIGGER",
      "HOMING_ROTATE",
      "ACCELERATING_SHOT",
      "HEAVY_SHOT",
      "RECOIL_DAMPER",
      "HITFX_CRITICAL_WATER",
      "HITFX_CRITICAL_WATER",
      "HITFX_CRITICAL_WATER",
      "HITFX_CRITICAL_WATER",
      "RESET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：传统高伤法杖",
      "section": "搭配D800修正"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：传统高伤法杖 / 搭配D800修正。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>下面的差速绿豆杖使用追加触发将范围内所有的修正做一次 D800。在配置中将重力和穿刺魔弹放前面可确保它们仅释放一次。D800 使得这根魔杖甚至不需要像血转力之类的巨额伤害增加手段来一次性杀死 33 魔球三眼。这里的示例魔杖的 DPS 约 2 万亿。追加触发在投射物修正之后找到的第一个法术非常重要。在示例中，它找到了魔杖刷新以中止了追加触发，你也可以用血液魔法，黄金变力量，血液变力量，零使用次数投射物和被追加触发的投射物法术后无法术来中止追加触发。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-056",
    "name": "传统高伤 · 双魔杖法转力 #1",
    "subtitle": "Wiki 公式 · 穷尽施法 + 一分为十 ×2 + 一分为四 + 一分为二 + …",
    "category": "高伤",
    "difficulty": 5,
    "difficultyLabel": "终局",
    "tags": [
      "Wiki公式",
      "传统高伤",
      "双魔杖法转力",
      "变体 #1"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：传统高伤法杖",
      "双魔杖法转力",
      "双魔杖法转力",
      "传统高伤",
      "双魔杖法转力"
    ],
    "capacity": 17,
    "wand": {
      "name": "传统高伤 · 双魔杖法转力 #1",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_X",
      "DIVIDE_10",
      "DIVIDE_10",
      "DIVIDE_4",
      "DIVIDE_2",
      "ADD_TRIGGER",
      "SPELLS_TO_POWER",
      "RECOIL_DAMPER",
      "ACCELERATING_SHOT",
      "HOMING_ROTATE",
      "HITFX_CRITICAL_WATER",
      "BLOOD_MAGIC",
      "GRAVITY",
      "PIERCING_SHOT",
      "RUBBER_BALL",
      "MATERIAL_WATER",
      "RESET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：传统高伤法杖",
      "section": "双魔杖法转力"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：传统高伤法杖 / 双魔杖法转力。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>这是一个双魔杖配置的示例。辅助杖（2 杖）会释放一个具有高额伤害的保护之环，它会静止不动，主魔杖（1 杖）会通过法术变力量来吸收保护之环的投射物伤害。如果你有无限黄金，下面的魔杖会产生数万亿的 DPS。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-057",
    "name": "传统高伤 · 双魔杖法转力 #2",
    "subtitle": "Wiki 公式 · 穷尽施法 + 陶 ×2 + 一分为十 ×3 + 一分为四 ×2 + …",
    "category": "高伤",
    "difficulty": 4,
    "difficultyLabel": "高难",
    "tags": [
      "Wiki公式",
      "传统高伤",
      "双魔杖法转力",
      "变体 #2"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：传统高伤法杖",
      "双魔杖法转力",
      "双魔杖法转力",
      "传统高伤",
      "双魔杖法转力"
    ],
    "capacity": 16,
    "wand": {
      "name": "传统高伤 · 双魔杖法转力 #2",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_X",
      "TAU",
      "DIVIDE_10",
      "DIVIDE_4",
      "DIVIDE_2",
      "DIVIDE_2",
      "MONEY_MAGIC",
      "DECELERATING_SHOT",
      "TAU",
      "DIVIDE_10",
      "DIVIDE_4",
      "DIVIDE_2",
      "DIVIDE_2",
      "MONEY_MAGIC",
      "DIVIDE_10",
      "SHIELD_FIELD"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：传统高伤法杖",
      "section": "双魔杖法转力"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：传统高伤法杖 / 双魔杖法转力。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><p>原页面没有为这条公式提供独立的分段说明，请以 Wiki 原页面与法术数据为准。</p><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-058",
    "name": "终极输出 · 幽魂闪光 #1",
    "subtitle": "Wiki 公式 · 血魔法 ×2 + 穷尽施法 + 追加失效触发 + 虚弱诅咒 - 投射物 + …",
    "category": "高伤",
    "difficulty": 5,
    "difficultyLabel": "终局",
    "tags": [
      "Wiki公式",
      "终极输出",
      "幽魂闪光",
      "变体 #1"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：终极输出武器",
      "幽魂闪光",
      "幽魂闪光",
      "终极输出",
      "幽魂闪光"
    ],
    "capacity": 25,
    "wand": {
      "name": "终极输出 · 幽魂闪光 #1",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BLOOD_MAGIC",
      "BLOOD_MAGIC",
      "BURST_X",
      "ADD_DEATH_TRIGGER",
      "CURSE_WITHER_PROJECTILE",
      "DIGGER",
      "NOLLA",
      "SPIRAL_SHOT",
      "LIGHT_BULLET",
      "SUMMON_PORTAL",
      "DIGGER",
      "DIGGER",
      "DIGGER",
      "DIGGER",
      "DIGGER",
      "DIGGER",
      "DIGGER",
      "DIGGER",
      "DIGGER",
      "DIGGER",
      "DIGGER",
      "DIGGER",
      "DIGGER",
      "CHAINSAW",
      "RESET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：终极输出武器",
      "section": "幽魂闪光"
    },
    "refs": [
      {
        "page": "额外修正",
        "section": "终极输出武器"
      }
    ],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：终极输出武器 / 幽魂闪光。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>此配置为零蓝耗、在双延迟均为4秒的情况下也能速射的机枪杖，游戏几乎不会发生卡顿，非常强大。</li><li>注意：由于传送门粒子效果的影响，推荐在设置中将装饰粒子数量调至最低，以减少射击时的卡顿。如果仍然造成卡顿，请检查身上是否有影响法术存在时间的天赋。</li><li>在玩家拥有五个绿幽灵的情况下，此配置可以轻松击杀61魔球的三眼（NG28+ 33真理魔球下的最终BOSS，总血量超过1020）；在十个绿幽灵的情况下，使用时可以立刻叠够buff层数，且可以打出显示为inf伤害的火花弹（关于如何突破天赋的拾取上限，参见无效化祭坛#天赋复制）。</li><li>投喂给绿幽灵的投射物为零时修饰的螺旋魔弹，并且利用了追加失效触发来免费施放了投射物虚弱诅咒，这可以显著增加对三眼的输出（三眼对投射物的承伤系数仅有0.3，三魔球后更是仅有0.2）。</li><li>召唤传送门的作用是阻止它之后的投射物被放出来，如果去掉召唤传送门，你在使用的时候会感受到游戏的卡顿。</li></ul><div class=\"rules\" style=\"font-size:10px;color:#7f9a9c\">其他收录来源：额外修正 / 终极输出武器。</div><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-059",
    "name": "终极输出 · 幽魂闪光 #2",
    "subtitle": "Wiki 公式 · 血魔法 ×2 + 穷尽施法 + 追加失效触发 + 虚弱诅咒 - 投射物 + …",
    "category": "高伤",
    "difficulty": 5,
    "difficultyLabel": "终局",
    "tags": [
      "Wiki公式",
      "终极输出",
      "幽魂闪光",
      "变体 #2"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：终极输出武器",
      "幽魂闪光",
      "幽魂闪光",
      "终极输出",
      "幽魂闪光"
    ],
    "capacity": 25,
    "wand": {
      "name": "终极输出 · 幽魂闪光 #2",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BLOOD_MAGIC",
      "BLOOD_MAGIC",
      "BURST_X",
      "ADD_DEATH_TRIGGER",
      "CURSE_WITHER_PROJECTILE",
      "DIGGER",
      "NOLLA",
      "SPIRAL_SHOT",
      "LIGHT_BULLET",
      "ADD_TRIGGER",
      "CASTER_CAST",
      "DIGGER",
      "DIGGER",
      "DIGGER",
      "DIGGER",
      "DIGGER",
      "DIGGER",
      "DIGGER",
      "DIGGER",
      "DIGGER",
      "DIGGER",
      "DIGGER",
      "DIGGER",
      "CHAINSAW",
      "RESET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：终极输出武器",
      "section": "幽魂闪光"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：终极输出武器 / 幽魂闪光。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><p>原页面没有为这条公式提供独立的分段说明，请以 Wiki 原页面与法术数据为准。</p><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-060",
    "name": "终极输出 · 混伤终极输出",
    "subtitle": "Wiki 公式 · 挖掘爆破 ×6 + 螺旋魔弹 + 陶 + 一分为十 + …",
    "category": "高伤",
    "difficulty": 5,
    "difficultyLabel": "终局",
    "tags": [
      "Wiki公式",
      "终极输出",
      "混伤终极输出"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：终极输出武器",
      "混伤终极输出",
      "混伤终极输出",
      "终极输出",
      "混伤终极输出"
    ],
    "capacity": 26,
    "wand": {
      "name": "终极输出 · 混伤终极输出",
      "shuffle": false,
      "spellsPerCast": 26,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "POWERDIGGER",
      "POWERDIGGER",
      "POWERDIGGER",
      "POWERDIGGER",
      "POWERDIGGER",
      "POWERDIGGER",
      "SPIRAL_SHOT",
      "TAU",
      "DIVIDE_10",
      "DIVIDE_4",
      "DIVIDE_2",
      "ADD_DEATH_TRIGGER",
      "ADD_TIMER",
      "CRITICAL_HIT",
      "CRITICAL_HIT",
      "CRITICAL_HIT",
      "CRITICAL_HIT",
      "SPEED",
      "BLOOD_MAGIC",
      "CHAINSAW",
      "ADD_TRIGGER",
      "SPREAD_REDUCE",
      "COLOUR_INVIS",
      "LANCE_HOLY",
      "BLOOD_MAGIC",
      "RESET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：终极输出武器",
      "section": "混伤终极输出"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：终极输出武器 / 混伤终极输出。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>使用了三种追加触发和刷新环各一个，因此只需要击败一次法师领主即可构建。</li><li>使用了陶、一分为多和血魔法构建D800暴击以提高圣枪的神圣伤害。</li><li>降低散射用于控制稳定弹道，当然这不是必须的组件。</li><li>也可以替换为缩减存在时间来降低持续射击时的卡顿。</li><li>隐形法术用于减少粒子降低卡顿。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-061",
    "name": "终极输出 · 法转力触手电浆",
    "subtitle": "Wiki 公式 · 定时魔法箭 + 二重施法 + 沉重一击 + 召唤触手 + …",
    "category": "高伤",
    "difficulty": 3,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "终极输出",
      "法转力触手电浆"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：终极输出武器",
      "法转力触手电浆",
      "法转力触手电浆",
      "终极输出",
      "法转力触手电浆"
    ],
    "capacity": 9,
    "wand": {
      "name": "终极输出 · 法转力触手电浆",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BULLET_TIMER",
      "BURST_2",
      "HEAVY_SHOT",
      "TENTACLE",
      "SPELLS_TO_POWER",
      "DIVIDE_4",
      "OMEGA",
      "HOMING",
      "LASER_EMITTER_FOUR"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：终极输出武器",
      "section": "法转力触手电浆"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：终极输出武器 / 法转力触手电浆。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>电浆能够无视三眼的投射物捕获盾造成伤害，推荐提前开火，让电浆待在三眼处，再捡起sampo，让原处的电浆瞬间秒杀三眼。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-062",
    "name": "终极输出 · 法转力混伤浮游炮配置 #1",
    "subtitle": "Wiki 公式 · 定时火花弹 + 四重施法 + 一分为四 ×2 + 召唤触手 + …",
    "category": "高伤",
    "difficulty": 5,
    "difficultyLabel": "终局",
    "tags": [
      "Wiki公式",
      "终极输出",
      "法转力混伤浮游炮配置",
      "变体 #1"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：终极输出武器",
      "法转力混伤浮游炮配置",
      "法转力混伤浮游炮配置",
      "终极输出",
      "法转力混伤浮游炮配置"
    ],
    "capacity": 26,
    "wand": {
      "name": "终极输出 · 法转力混伤浮游炮配置 #1",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "LIGHT_BULLET_TIMER",
      "BURST_4",
      "DIVIDE_4",
      "TENTACLE",
      "LIFETIME",
      "ADD_TRIGGER",
      "DEATH_CROSS_BIG",
      "NOLLA",
      "TAU",
      "DIVIDE_10",
      "DIVIDE_4",
      "DIVIDE_2",
      "DIVIDE_2",
      "CRITICAL_HIT",
      "LANCE_HOLY",
      "DIVIDE_2",
      "LIFETIME_DOWN",
      "HOMING_AREA",
      "TAU",
      "DIVIDE_10",
      "ADD_TRIGGER",
      "HOMING",
      "CLIPPING_SHOT",
      "HOMING_SHOOTER",
      "HEAVY_SHOT",
      "SPELLS_TO_POWER"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：终极输出武器",
      "section": "法转力混伤浮游炮配置"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：终极输出武器 / 法转力混伤浮游炮配置。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>该配置回旋自身的速度基本跟得上常用零时小传开路杖的速度，每15帧触发一次，单次触发造成inf投射物伤害，72000爆炸伤害，以及105000神圣伤害，唯一缺点是穿墙慢。</li><li>丝滑穿墙浮游炮</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-063",
    "name": "终极输出 · 法转力混伤浮游炮配置 #2",
    "subtitle": "Wiki 公式 · 定时火花弹 + 三重施法 + 追加触发 + 巨型死亡十字 + …",
    "category": "高伤",
    "difficulty": 5,
    "difficultyLabel": "终局",
    "tags": [
      "Wiki公式",
      "终极输出",
      "法转力混伤浮游炮配置",
      "变体 #2"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：终极输出武器",
      "法转力混伤浮游炮配置",
      "法转力混伤浮游炮配置",
      "终极输出",
      "法转力混伤浮游炮配置"
    ],
    "capacity": 26,
    "wand": {
      "name": "终极输出 · 法转力混伤浮游炮配置 #2",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "LIGHT_BULLET_TIMER",
      "BURST_3",
      "ADD_TRIGGER",
      "DEATH_CROSS_BIG",
      "NOLLA",
      "TAU",
      "DIVIDE_10",
      "DIVIDE_4",
      "DIVIDE_2",
      "DIVIDE_2",
      "CRITICAL_HIT",
      "LANCE_HOLY",
      "HOMING",
      "CLIPPING_SHOT",
      "HOMING_SHOOTER",
      "MONEY_MAGIC",
      "PINGPONG_PATH",
      "PHASING_ARC",
      "CHAIN_SHOT",
      "TAU",
      "DIVIDE_10",
      "DIVIDE_10",
      "SPELLS_TO_POWER",
      "TENTACLE",
      "DIVIDE_2",
      "LIFETIME_DOWN"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：终极输出武器",
      "section": "法转力混伤浮游炮配置"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：终极输出武器 / 法转力混伤浮游炮配置。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>该配置穿墙速度比较丝滑，但由于没有迫近传送的格子，故可能会被回旋镖拉扯地打不到怪（也就是寸止）。</li><li>终极神圣浮游炮</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-064",
    "name": "终极输出 · 法转力混伤浮游炮配置 #3",
    "subtitle": "Wiki 公式 · 定时火花弹 + 三重施法 + 追加触发 + 巨型死亡十字 + …",
    "category": "高伤",
    "difficulty": 5,
    "difficultyLabel": "终局",
    "tags": [
      "Wiki公式",
      "终极输出",
      "法转力混伤浮游炮配置",
      "变体 #3"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：终极输出武器",
      "法转力混伤浮游炮配置",
      "法转力混伤浮游炮配置",
      "终极输出",
      "法转力混伤浮游炮配置"
    ],
    "capacity": 26,
    "wand": {
      "name": "终极输出 · 法转力混伤浮游炮配置 #3",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "LIGHT_BULLET_TIMER",
      "BURST_3",
      "ADD_TRIGGER",
      "DEATH_CROSS_BIG",
      "NOLLA",
      "BURST_2",
      "MATERIAL_WATER",
      "TAU",
      "DIVIDE_10",
      "DIVIDE_4",
      "DIVIDE_2",
      "DIVIDE_2",
      "HITFX_CRITICAL_WATER",
      "LANCE_HOLY",
      "HOMING",
      "CLIPPING_SHOT",
      "HOMING_SHOOTER",
      "MONEY_MAGIC",
      "LIFETIME",
      "TAU",
      "DIVIDE_10",
      "DIVIDE_10",
      "SPELLS_TO_POWER",
      "TENTACLE",
      "DIVIDE_2",
      "LIFETIME_DOWN"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：终极输出武器",
      "section": "法转力混伤浮游炮配置"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：终极输出武器 / 法转力混伤浮游炮配置。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>该配置结合了上面两种配置穿墙慢，易寸止的缺点，换来了更高的神圣伤害，每15帧触发一次，单次触发造成inf投射物伤害，480000爆炸伤害，以及700000神圣伤害。</li><li>以上三种配置均能每秒造成inf混伤，巨型死亡十字每5帧触发一次，不会造成卡顿，且静止不动时有待机动画，两种形态随机切换，粒子效果相当炫酷。（如果使用死亡十字则是15帧每次伤害</li><li>带有金转力的版本请提前备好48万黄金。</li><li>以上配置均需要一定空间释放。</li><li>所有浮游炮都会跟踪并瞬间击杀变形后的玩家，还会一直跟踪未完全破坏的圣山雕像，如果敌人较多，可能会跟踪到很远而无法处理眼前的威胁，请提前做好相应准备。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-065",
    "name": "终极输出 · 其他法转力触手配置 #1",
    "subtitle": "Wiki 公式 · 定时触手 + 沉重一击 + 法术变力量 ×2 + 后座阻尼器 + …",
    "category": "高伤",
    "difficulty": 4,
    "difficultyLabel": "高难",
    "tags": [
      "Wiki公式",
      "终极输出",
      "其他法转力触手配置",
      "变体 #1"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：终极输出武器",
      "其他法转力触手配置",
      "其他法转力触手配置",
      "终极输出",
      "其他法转力触手配置"
    ],
    "capacity": 25,
    "wand": {
      "name": "终极输出 · 其他法转力触手配置 #1",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "TENTACLE_TIMER",
      "HEAVY_SHOT",
      "SPELLS_TO_POWER",
      "SPELLS_TO_POWER",
      "RECOIL_DAMPER",
      "DIVIDE_2",
      "DIVIDE_4",
      "DUPLICATE",
      "IF_HALF",
      "CURSE_WITHER_PROJECTILE",
      "MISSILE",
      "RESET",
      "IF_END"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：终极输出武器",
      "section": "其他法转力触手配置"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：终极输出武器 / 其他法转力触手配置。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>单发消耗法力704，最高伤害可达inf。</li><li>优点有：便宜，高伤，有仓库，无天赋。你看到上面的配置里面有许多的空位，那些就是仓库位，不过不可以放条件法术（编程法术），因为此配置中也使用到了条件法术，在剩余空位里面放条件法术会带来不必要的麻烦。此类法转力触手的配置都请别拿触手打BOSS，拿触手打空气就可以了，那个飞弹才是有巨额伤害的投射物，并且飞弹自带追踪。</li><li>究极递归武器</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-066",
    "name": "终极输出 · 其他法转力触手配置 #2",
    "subtitle": "Wiki 公式 · 定时触手 + 定时火花弹 + 沉重一击 + 法术变力量 + …",
    "category": "高伤",
    "difficulty": 4,
    "difficultyLabel": "高难",
    "tags": [
      "Wiki公式",
      "终极输出",
      "其他法转力触手配置",
      "变体 #2"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：终极输出武器",
      "其他法转力触手配置",
      "其他法转力触手配置",
      "终极输出",
      "其他法转力触手配置"
    ],
    "capacity": 25,
    "wand": {
      "name": "终极输出 · 其他法转力触手配置 #2",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "TENTACLE_TIMER",
      "LIGHT_BULLET_TIMER",
      "HEAVY_SHOT",
      "SPELLS_TO_POWER",
      "HOMING",
      "CURSE_WITHER_PROJECTILE",
      "RECOIL_DAMPER",
      "DIVIDE_2",
      "DIVIDE_3",
      "DUPLICATE",
      "IF_HALF",
      "RESET",
      "IF_END"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：终极输出武器",
      "section": "其他法转力触手配置"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：终极输出武器 / 其他法转力触手配置。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>终极递归武器的加强版，虽然耗蓝更高(单发耗蓝934)，但是可以通过定时火花弹解决掉根投射物的红色粒子，并且如果不小心打中了敌人也有可能可以成功释放，如果你没有爆免用这个配方的话也不会被炸飞。</li><li>究极递归武器2</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-067",
    "name": "终极输出 · 其他法转力触手配置 #3",
    "subtitle": "Wiki 公式 · 追加定时 + 沉重一击 + 火花弹 + 法术变力量 + …",
    "category": "高伤",
    "difficulty": 4,
    "difficultyLabel": "高难",
    "tags": [
      "Wiki公式",
      "终极输出",
      "其他法转力触手配置",
      "变体 #3"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：终极输出武器",
      "其他法转力触手配置",
      "其他法转力触手配置",
      "终极输出",
      "其他法转力触手配置"
    ],
    "capacity": 25,
    "wand": {
      "name": "终极输出 · 其他法转力触手配置 #3",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "ADD_TIMER",
      "HEAVY_SHOT",
      "LIGHT_BULLET",
      "SPELLS_TO_POWER",
      "HOMING",
      "RECOIL_DAMPER",
      "BURST_2",
      "TENTACLE",
      "DIVIDE_4",
      "DUPLICATE",
      "IF_HALF",
      "DIVIDE_2",
      "CURSE_WITHER_PROJECTILE",
      "RESET",
      "IF_END"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：终极输出武器",
      "section": "其他法转力触手配置"
    },
    "refs": [
      {
        "page": "专家攻略：法术复制",
        "section": "简单 Dn-2X 获取大量副本 / 示例 2：究极递归武器 2"
      }
    ],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：终极输出武器 / 其他法转力触手配置。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>另一个版本，单发耗蓝1187，能更稳定地打出inf伤害，且适用于更狭窄的空间。</li><li>如果打不出inf，找个空闲的法杖单独释放一发条件-每次，然后切换回来就好了。</li><li>一分为二是必要的，用于在刷新环回绕后弃掉追加定时。</li><li>INF浮游炮</li><li>这是一根能够打出 inf 伤害的法转力触手法杖，利用了 Dn-2X 复制了大量触手。由于条件和刷新环的存在，2X 导致的抽取不会带来混乱。</li></ul><div class=\"rules\" style=\"font-size:10px;color:#7f9a9c\">其他收录来源：专家攻略：法术复制 / 简单 Dn-2X 获取大量副本 / 示例 2：究极递归武器 2。</div><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-068",
    "name": "终极输出 · 其他法转力触手配置 #4",
    "subtitle": "Wiki 公式 · 二重施法 + 定时火花弹 ×2 + 三重施法 + 一分为十 ×2 + …",
    "category": "高伤",
    "difficulty": 5,
    "difficultyLabel": "终局",
    "tags": [
      "Wiki公式",
      "终极输出",
      "其他法转力触手配置",
      "变体 #4"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：终极输出武器",
      "其他法转力触手配置",
      "其他法转力触手配置",
      "终极输出",
      "其他法转力触手配置"
    ],
    "capacity": 25,
    "wand": {
      "name": "终极输出 · 其他法转力触手配置 #4",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_2",
      "LIGHT_BULLET_TIMER",
      "BURST_3",
      "DIVIDE_10",
      "DIVIDE_10",
      "DIVIDE_4",
      "ADD_TRIGGER",
      "SPELLS_TO_POWER",
      "HEAVY_SHOT",
      "RECOIL_DAMPER",
      "BLOOD_MAGIC",
      "TENTACLE",
      "TENTACLE",
      "LIGHT_BULLET_TIMER",
      "CLIPPING_SHOT",
      "SPELLS_TO_POWER",
      "DIVIDE_3",
      "LIFETIME_DOWN",
      "DIVIDE_2",
      "LIFETIME",
      "CHAIN_SHOT",
      "CHAIN_SHOT",
      "HOMING",
      "HOMING_SHOOTER",
      "KANTELE_A"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：终极输出武器",
      "section": "其他法转力触手配置"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：终极输出武器 / 其他法转力触手配置。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>无限伤害并且无限持续的浮游炮，但无法处理投射物免疫的敌怪。</li><li>速射类型的法转力配方（究极火炮）</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-069",
    "name": "终极输出 · 其他法转力触手配置 #5",
    "subtitle": "Wiki 公式 · 血魔法 ×2 + 三重施法 + 闪耀投枪 + 定时火花弹 + …",
    "category": "高伤",
    "difficulty": 5,
    "difficultyLabel": "终局",
    "tags": [
      "Wiki公式",
      "终极输出",
      "其他法转力触手配置",
      "变体 #5"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：终极输出武器",
      "其他法转力触手配置",
      "其他法转力触手配置",
      "终极输出",
      "其他法转力触手配置"
    ],
    "capacity": 24,
    "wand": {
      "name": "终极输出 · 其他法转力触手配置 #5",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": -0.35,
      "rechargeTime": -0.35,
      "manaMax": 800,
      "manaCharge": 420,
      "spread": 0
    },
    "deck": [
      "BLOOD_MAGIC",
      "BLOOD_MAGIC",
      "BURST_3",
      "LANCE",
      "LIGHT_BULLET_TIMER",
      "IF_HALF",
      "BURST_2",
      "DIVIDE_2",
      "TENTACLE",
      "TAU",
      "DIVIDE_10",
      "ADD_TRIGGER",
      "HEAVY_SHOT",
      "RECOIL_DAMPER",
      "SPELLS_TO_POWER",
      "HOMING_CURSOR",
      "ACCELERATING_SHOT",
      "IF_ELSE",
      "ADD_TRIGGER",
      "CURSE_WITHER_PROJECTILE",
      "SPELLS_TO_POWER",
      "RUBBER_BALL",
      "IF_END",
      "RESET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：终极输出武器",
      "section": "其他法转力触手配置"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：终极输出武器 / 其他法转力触手配置。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>较高射速的法转力触手。延迟属性请按配方里的配，如果你的法杖延迟更大的话会导致射速变慢,无法处理投射物免疫的敌人。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-070",
    "name": "终极输出 · 传统差速配置 #1",
    "subtitle": "Wiki 公式 · 穷尽施法 + 反重力 + 穿刺 + 一分为十 ×2 + …",
    "category": "高伤",
    "difficulty": 5,
    "difficultyLabel": "终局",
    "tags": [
      "Wiki公式",
      "终极输出",
      "传统差速配置",
      "变体 #1"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：终极输出武器",
      "传统差速配置",
      "传统差速配置",
      "终极输出",
      "传统差速配置"
    ],
    "capacity": 25,
    "wand": {
      "name": "终极输出 · 传统差速配置 #1",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_X",
      "GRAVITY_ANTI",
      "PIERCING_SHOT",
      "DIVIDE_10",
      "DIVIDE_10",
      "DIVIDE_4",
      "DIVIDE_2",
      "ADD_TRIGGER",
      "ACCELERATING_SHOT",
      "HOMING_ROTATE",
      "SPELLS_TO_POWER",
      "HITFX_CRITICAL_WATER",
      "HITFX_CRITICAL_WATER",
      "HITFX_CRITICAL_WATER",
      "HITFX_CRITICAL_WATER",
      "HITFX_CRITICAL_WATER",
      "HITFX_CRITICAL_WATER",
      "HITFX_CRITICAL_WATER",
      "HITFX_CRITICAL_WATER",
      "HITFX_CRITICAL_WATER",
      "HITFX_CRITICAL_WATER",
      "HITFX_CRITICAL_WATER",
      "BLOOD_MAGIC",
      "MATERIAL_WATER",
      "ARROW"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：终极输出武器",
      "section": "传统差速配置"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：终极输出武器 / 传统差速配置。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>传统的差速配置利用了一些投射物的伤害和其当前速度与初速度的比值成正比的特性。传统配置并不是目前用来作为终极输出武器推荐的选择，但还是要介绍一下，这里我将给出一个可以秒杀61球三眼的配置给大家做参考。</li><li>的比值成正比的特性。传统配置并不是目前用来作为终极输出武器推荐的选择，但还是要介绍一下，这里我将给出一个可以秒杀61球三眼的配置给大家做参考。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-071",
    "name": "终极输出 · 传统差速配置 #2",
    "subtitle": "Wiki 公式 · 穷尽施法 + 反重力 + 穿刺 + 一分为十 ×2 + …",
    "category": "高伤",
    "difficulty": 5,
    "difficultyLabel": "终局",
    "tags": [
      "Wiki公式",
      "终极输出",
      "传统差速配置",
      "变体 #2"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：终极输出武器",
      "传统差速配置",
      "传统差速配置",
      "终极输出",
      "传统差速配置"
    ],
    "capacity": 25,
    "wand": {
      "name": "终极输出 · 传统差速配置 #2",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_X",
      "GRAVITY_ANTI",
      "PIERCING_SHOT",
      "DIVIDE_10",
      "DIVIDE_10",
      "DIVIDE_4",
      "DIVIDE_2",
      "ADD_TRIGGER",
      "ACCELERATING_SHOT",
      "HOMING_ROTATE",
      "SPELLS_TO_POWER",
      "CRITICAL_HIT",
      "CRITICAL_HIT",
      "CRITICAL_HIT",
      "CRITICAL_HIT",
      "CRITICAL_HIT",
      "CRITICAL_HIT",
      "CRITICAL_HIT",
      "CRITICAL_HIT",
      "CRITICAL_HIT",
      "CRITICAL_HIT",
      "CRITICAL_HIT",
      "CRITICAL_HIT",
      "BLOOD_MAGIC",
      "ARROW"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：终极输出武器",
      "section": "传统差速配置"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：终极输出武器 / 传统差速配置。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>DPS: 1.57e20</li><li>此类配置的上限远不如前文的所介绍的，并且相对来讲这种配置会非常的卡。我并不推荐你用这种配置作为终极输出武器。</li><li>顺带一提，如果需要一个可以转出大量伤害的配置以取代这里的暴力堆叠血拳的话，其实有更好的方案就是前文的法变力触手，但是法变力触手都堆叠出inf伤害了，为什么我还要用差速呢？</li><li>作者：Noel Cornehl与还在持续增添/修正页面的其他编者们。</li><li>与还在持续增添/修正页面的其他编者们。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-072",
    "name": "穿刺触发 · 添加穿刺触发的方式 #1",
    "subtitle": "Wiki 公式 · 穿刺 + 触发火花弹 + 链锯",
    "category": "高伤",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "穿刺触发",
      "示例 1",
      "变体 #1"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：穿刺触发与自触发",
      "穿刺触发的原理 / 示例 1：添加穿刺触发的方式",
      "穿刺触发的原理",
      "添加穿刺触发的方式",
      "穿刺触发",
      "添加穿刺触发的方式"
    ],
    "capacity": 3,
    "wand": {
      "name": "穿刺触发 · 添加穿刺触发的方式 #1",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "PIERCING_SHOT",
      "LIGHT_BULLET_TRIGGER",
      "CHAINSAW"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：穿刺触发与自触发",
      "section": "穿刺触发的原理 / 示例 1：添加穿刺触发的方式"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：穿刺触发与自触发 / 穿刺触发的原理 / 示例 1：添加穿刺触发的方式。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><p>原页面没有为这条公式提供独立的分段说明，请以 Wiki 原页面与法术数据为准。</p><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-073",
    "name": "穿刺触发 · 添加穿刺触发的方式 #2",
    "subtitle": "Wiki 公式 · 追加触发 + 聚爆光束 + 链锯",
    "category": "高伤",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "穿刺触发",
      "示例 1",
      "变体 #2"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：穿刺触发与自触发",
      "穿刺触发的原理 / 示例 1：添加穿刺触发的方式",
      "穿刺触发的原理",
      "添加穿刺触发的方式",
      "穿刺触发",
      "添加穿刺触发的方式"
    ],
    "capacity": 3,
    "wand": {
      "name": "穿刺触发 · 添加穿刺触发的方式 #2",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "ADD_TRIGGER",
      "GLOWING_BOLT",
      "CHAINSAW"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：穿刺触发与自触发",
      "section": "穿刺触发的原理 / 示例 1：添加穿刺触发的方式"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：穿刺触发与自触发 / 穿刺触发的原理 / 示例 1：添加穿刺触发的方式。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>实战中很容易发现，带有穿刺效果的投射物在敌人身上触发了多次载荷，而不管是蓝耗还是限制次数的法术的次数消耗，都与释放一次相同。</li><li>触发的次数实际上与穿刺投射物在敌人身上停留的时间相关。通过减慢弹速来延长投射物与敌人的接触时间、添加追踪类修正使投射物“黏”在敌人身上，我们可以让穿刺触发投射物在敌人身上触发更多次。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-074",
    "name": "穿刺触发 · 触发、穿刺触发与追踪穿刺触发 #1",
    "subtitle": "Wiki 公式 · 触发火花弹 + 电浆束十字",
    "category": "高伤",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "穿刺触发",
      "示例 2",
      "变体 #1"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：穿刺触发与自触发",
      "穿刺触发的原理 / 示例 2：触发、穿刺触发与追踪穿刺触发",
      "穿刺触发的原理",
      "触发、穿刺触发与追踪穿刺触发",
      "穿刺触发",
      "触发、穿刺触发与追踪穿刺触发"
    ],
    "capacity": 4,
    "wand": {
      "name": "穿刺触发 · 触发、穿刺触发与追踪穿刺触发 #1",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "LIGHT_BULLET_TRIGGER",
      "LASER_EMITTER_FOUR"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：穿刺触发与自触发",
      "section": "穿刺触发的原理 / 示例 2：触发、穿刺触发与追踪穿刺触发"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：穿刺触发与自触发 / 穿刺触发的原理 / 示例 2：触发、穿刺触发与追踪穿刺触发。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>普通的触发火花弹，最终只触发了 1 次电浆束十字。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-075",
    "name": "穿刺触发 · 触发、穿刺触发与追踪穿刺触发 #2",
    "subtitle": "Wiki 公式 · 穿刺 + 触发火花弹 + 电浆束十字",
    "category": "高伤",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "穿刺触发",
      "示例 2",
      "变体 #2"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：穿刺触发与自触发",
      "穿刺触发的原理 / 示例 2：触发、穿刺触发与追踪穿刺触发",
      "穿刺触发的原理",
      "触发、穿刺触发与追踪穿刺触发",
      "穿刺触发",
      "触发、穿刺触发与追踪穿刺触发"
    ],
    "capacity": 4,
    "wand": {
      "name": "穿刺触发 · 触发、穿刺触发与追踪穿刺触发 #2",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "PIERCING_SHOT",
      "LIGHT_BULLET_TRIGGER",
      "LASER_EMITTER_FOUR"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：穿刺触发与自触发",
      "section": "穿刺触发的原理 / 示例 2：触发、穿刺触发与追踪穿刺触发"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：穿刺触发与自触发 / 穿刺触发的原理 / 示例 2：触发、穿刺触发与追踪穿刺触发。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>添加了穿刺魔弹的触发火花弹，最终触发了 3 次电浆束十字。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-076",
    "name": "穿刺触发 · 触发、穿刺触发与追踪穿刺触发 #3",
    "subtitle": "Wiki 公式 · 迫近传送 + 穿刺 + 触发火花弹 + 电浆束十字",
    "category": "高伤",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "穿刺触发",
      "示例 2",
      "变体 #3"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：穿刺触发与自触发",
      "穿刺触发的原理 / 示例 2：触发、穿刺触发与追踪穿刺触发",
      "穿刺触发的原理",
      "触发、穿刺触发与追踪穿刺触发",
      "穿刺触发",
      "触发、穿刺触发与追踪穿刺触发"
    ],
    "capacity": 4,
    "wand": {
      "name": "穿刺触发 · 触发、穿刺触发与追踪穿刺触发 #3",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "HOMING_AREA",
      "PIERCING_SHOT",
      "LIGHT_BULLET_TRIGGER",
      "LASER_EMITTER_FOUR"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：穿刺触发与自触发",
      "section": "穿刺触发的原理 / 示例 2：触发、穿刺触发与追踪穿刺触发"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：穿刺触发与自触发 / 穿刺触发的原理 / 示例 2：触发、穿刺触发与追踪穿刺触发。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>在上述基础上又添加了一个迫近传送，最终触发了大量的电浆束十字，效果显著。</li><li>穿透投射物由于只能命中同一个实体一次，所以它在这里的表现不佳。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-077",
    "name": "穿刺触发 · 一个使用聚爆光束的基础花粉自启动自触发",
    "subtitle": "Wiki 公式 · 二重施法 + 孢子球 ×2 + 追加触发 + 聚爆光束",
    "category": "高伤",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "穿刺触发",
      "示例 3"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：穿刺触发与自触发",
      "自触发的原理 / 示例 3：一个使用聚爆光束的基础花粉自启动自触发",
      "自触发的原理",
      "一个使用聚爆光束的基础花粉自启动自触发",
      "穿刺触发",
      "一个使用聚爆光束的基础花粉自启动自触发"
    ],
    "capacity": 5,
    "wand": {
      "name": "穿刺触发 · 一个使用聚爆光束的基础花粉自启动自触发",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_2",
      "POLLEN",
      "ADD_TRIGGER",
      "GLOWING_BOLT",
      "POLLEN"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：穿刺触发与自触发",
      "section": "自触发的原理 / 示例 3：一个使用聚爆光束的基础花粉自启动自触发"
    },
    "refs": [
      {
        "page": "专家攻略：穿刺触发与自触发",
        "section": "穿刺魔弹的生效延迟 / 示例 7：规避穿刺魔弹的 1 帧生效延迟"
      }
    ],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：穿刺触发与自触发 / 自触发的原理 / 示例 3：一个使用聚爆光束的基础花粉自启动自触发。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>聚爆光束自带穿刺和友伤的效果，适合用在自触发配置中。</li><li>如果你确定穿刺触发投射物和它释放的载荷对你并不致命，你甚至可以用自己来触发穿刺触发投射物。“自”触发</li><li>注意：把自触发配置用于战斗是一种完全没必要的行为。</li><li>面对可被追踪的敌人，敌人就是我们用于触发的靶子，直接使用穿刺触发就能取得良好的效果。</li><li>只有没有可被追踪的敌人，我们才不得不使用自触发投射物作为靶子完成触发。</li></ul><div class=\"rules\" style=\"font-size:10px;color:#7f9a9c\">其他收录来源：专家攻略：穿刺触发与自触发 / 穿刺魔弹的生效延迟 / 示例 7：规避穿刺魔弹的 1 帧生效延迟。</div><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-078",
    "name": "穿刺触发 · 火花弹机枪",
    "subtitle": "Wiki 公式 · 三重施法 + 追加触发 + 穿刺 + 短距离追踪 + …",
    "category": "高伤",
    "difficulty": 3,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "穿刺触发",
      "示例 4"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：穿刺触发与自触发",
      "追加触发的使用 / 示例 4：穿刺触发火花弹机枪",
      "追加触发的使用",
      "穿刺触发火花弹机枪",
      "穿刺触发",
      "穿刺触发火花弹机枪"
    ],
    "capacity": 9,
    "wand": {
      "name": "穿刺触发 · 火花弹机枪",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_3",
      "ADD_TRIGGER",
      "PIERCING_SHOT",
      "HOMING_SHORT",
      "LIGHT_BULLET",
      "MANA_REDUCE",
      "DIGGER",
      "CHAINSAW",
      "RESET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：穿刺触发与自触发",
      "section": "追加触发的使用 / 示例 4：穿刺触发火花弹机枪"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：穿刺触发与自触发 / 追加触发的使用 / 示例 4：穿刺触发火花弹机枪。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>这个配置是荷载了挖掘魔弹的穿刺触发火花弹机枪，无论施法延迟或充能时间多长的法杖都能作为机枪。挖掘魔弹可以换成你想要的其他载荷。</li><li>由于追加触发的特性，追加触发和火花弹之间的追踪和穿刺魔弹都不耗蓝。而由于额外法力的回蓝效果是消耗负的蓝量来实现，所以它不能放在追加触发和火花弹之间。</li><li>追加触发会覆盖掉投射物原本的触发效果，所以这里无论使用普通火花弹、触发火花弹或定时火花弹的效果都一样。</li><li>因此，在击败法师领主之后你几乎可以立即将触发机枪升级为穿刺触发机枪。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-079",
    "name": "穿刺触发 · 触发电浆束",
    "subtitle": "Wiki 公式 · 触发火花弹 + 追加触发 + 短距离追踪 + 电浆束 + …",
    "category": "高伤",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "穿刺触发",
      "示例 5"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：穿刺触发与自触发",
      "触发电浆束 / 示例 5：触发电浆束",
      "触发电浆束",
      "触发电浆束",
      "穿刺触发",
      "触发电浆束"
    ],
    "capacity": 6,
    "wand": {
      "name": "穿刺触发 · 触发电浆束",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "LIGHT_BULLET_TRIGGER",
      "ADD_TRIGGER",
      "HOMING_SHORT",
      "LASER_EMITTER",
      "NOLLA",
      "LANCE_HOLY"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：穿刺触发与自触发",
      "section": "触发电浆束 / 示例 5：触发电浆束"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：穿刺触发与自触发 / 触发电浆束 / 示例 5：触发电浆束。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>配置简单，能造成 投射物、 神圣和 爆炸伤害的混伤，对绝大多数敌人和Boss都能造成有效输出，因此在很多速通中常用。</li><li>有自伤，要小心。</li><li>注意：电浆束十字的相关投射物是普通电浆束，所以追加触发电浆束十字和追加触发电浆束是一样的。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-080",
    "name": "穿刺触发 · 触发球状闪电",
    "subtitle": "Wiki 公式 · 触发火花弹 + 追加触发 + 沉重一击 + 短距离追踪 + …",
    "category": "高伤",
    "difficulty": 4,
    "difficultyLabel": "高难",
    "tags": [
      "Wiki公式",
      "穿刺触发",
      "示例 6"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：穿刺触发与自触发",
      "触发球状闪电 / 示例 6：触发球状闪电",
      "触发球状闪电",
      "触发球状闪电",
      "穿刺触发",
      "触发球状闪电"
    ],
    "capacity": 11,
    "wand": {
      "name": "穿刺触发 · 触发球状闪电",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "LIGHT_BULLET_TRIGGER",
      "ADD_TRIGGER",
      "HEAVY_SHOT",
      "HOMING_SHORT",
      "BALL_LIGHTNING",
      "DIGGER",
      "EXPLOSIVE_PROJECTILE",
      "NOLLA",
      "DISC_BULLET",
      "FREEZE",
      "BUCKSHOT"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：穿刺触发与自触发",
      "section": "触发球状闪电 / 示例 6：触发球状闪电"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：穿刺触发与自触发 / 触发球状闪电 / 示例 6：触发球状闪电。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>这个配置击中敌人或地形会释放 3 个载荷不同的闪电球：</li><li>第一个接触敌人时会每帧触发出挖掘魔弹造成 穿凿伤害。</li><li>第二个接触敌人时会每帧触发出易爆和零时修正的圆锯片造成 切割伤害和高额的 爆炸伤害，并且这两种伤害都不带有自伤。</li><li>第三个接触敌人时会每帧触发出冰冻修正的三联魔弹，造成 投射物和 冰冻伤害。</li><li>加上球状闪电自身的 雷电、 投射物和 爆炸伤害，一共是 6 种伤害的混伤，且自伤极低。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-081",
    "name": "穿刺触发 · 规避穿刺魔弹的 1 帧生效延迟",
    "subtitle": "Wiki 公式 · 二重施法 + 远程施法 + 孢子球 ×2 + 穿刺 + …",
    "category": "高伤",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "穿刺触发",
      "示例 7"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：穿刺触发与自触发",
      "穿刺魔弹的生效延迟 / 示例 7：规避穿刺魔弹的 1 帧生效延迟",
      "穿刺魔弹的生效延迟",
      "规避穿刺魔弹的 1 帧生效延迟",
      "穿刺触发",
      "规避穿刺魔弹的 1 帧生效延迟"
    ],
    "capacity": 6,
    "wand": {
      "name": "穿刺触发 · 规避穿刺魔弹的 1 帧生效延迟",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_2",
      "LONG_DISTANCE_CAST",
      "POLLEN",
      "PIERCING_SHOT",
      "LIGHT_BULLET_TRIGGER",
      "POLLEN"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：穿刺触发与自触发",
      "section": "穿刺魔弹的生效延迟 / 示例 7：规避穿刺魔弹的 1 帧生效延迟"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：穿刺触发与自触发 / 穿刺魔弹的生效延迟 / 示例 7：规避穿刺魔弹的 1 帧生效延迟。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>用远距离施放来拉开花粉的距离，让穿刺魔弹有充足的时间生效。定时光剑也可以实现这个效果。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-082",
    "name": "穿刺触发 · 直接释放自触发载荷",
    "subtitle": "Wiki 公式 · 二重施法 ×2 + 孢子球 ×2 + 追加触发 + 聚爆光束 + …",
    "category": "高伤",
    "difficulty": 3,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "穿刺触发",
      "示例 8"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：穿刺触发与自触发",
      "搭载更多载荷 / 示例 8：直接释放自触发载荷",
      "搭载更多载荷",
      "直接释放自触发载荷",
      "穿刺触发",
      "直接释放自触发载荷"
    ],
    "capacity": 8,
    "wand": {
      "name": "穿刺触发 · 直接释放自触发载荷",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_2",
      "POLLEN",
      "ADD_TRIGGER",
      "GLOWING_BOLT",
      "BURST_2",
      "HOMING",
      "EXPLODING_DUCKS",
      "POLLEN"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：穿刺触发与自触发",
      "section": "搭载更多载荷 / 示例 8：直接释放自触发载荷"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：穿刺触发与自触发 / 搭载更多载荷 / 示例 8：直接释放自触发载荷。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>但对于那些会干扰自触发导致自触发中断的载荷，使用失效触发花粉来延后载荷释放或分割施法块是个好办法。</li><li>干扰自触发的载荷导致自触发中断可能的作用机制包括但不限于：</li><li>拥有物理实体，导致穿刺触发投射物与之碰撞丢失载荷或导致花粉与之碰撞失效。</li><li>可被攻击，导致穿刺触发投射物击中它，进而导致触发次数比预期次数更多；或导致花粉击中它而失效，进而导致触发次数比预期更少。</li><li>严重干扰穿刺触发投射物或花粉的轨迹，导致穿刺触发投射物不能击中花粉。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-083",
    "name": "穿刺触发 · 从失效触发花粉释放自触发载荷 #1",
    "subtitle": "Wiki 公式 · 二重施法 + 孢子球 ×2 + 追加触发 + 聚爆光束 + …",
    "category": "高伤",
    "difficulty": 3,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "穿刺触发",
      "示例 9",
      "变体 #1"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：穿刺触发与自触发",
      "搭载更多载荷 / 示例 9：从失效触发花粉释放自触发载荷",
      "搭载更多载荷",
      "从失效触发花粉释放自触发载荷",
      "穿刺触发",
      "从失效触发花粉释放自触发载荷"
    ],
    "capacity": 7,
    "wand": {
      "name": "穿刺触发 · 从失效触发花粉释放自触发载荷 #1",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_2",
      "POLLEN",
      "ADD_TRIGGER",
      "GLOWING_BOLT",
      "ADD_DEATH_TRIGGER",
      "POLLEN",
      "SUMMON_ROCK"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：穿刺触发与自触发",
      "section": "搭载更多载荷 / 示例 9：从失效触发花粉释放自触发载荷"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：穿刺触发与自触发 / 搭载更多载荷 / 示例 9：从失效触发花粉释放自触发载荷。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>如果直接和花粉一同释放，石头会碰撞聚爆光束并使之丢失触发载荷，导致自触发中断。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-084",
    "name": "穿刺触发 · 从失效触发花粉释放自触发载荷 #2",
    "subtitle": "Wiki 公式 · 二重施法 + 孢子球 ×2 + 追加触发 + 聚爆光束 + …",
    "category": "高伤",
    "difficulty": 3,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "穿刺触发",
      "示例 9",
      "变体 #2"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：穿刺触发与自触发",
      "搭载更多载荷 / 示例 9：从失效触发花粉释放自触发载荷",
      "搭载更多载荷",
      "从失效触发花粉释放自触发载荷",
      "穿刺触发",
      "从失效触发花粉释放自触发载荷"
    ],
    "capacity": 9,
    "wand": {
      "name": "穿刺触发 · 从失效触发花粉释放自触发载荷 #2",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_2",
      "POLLEN",
      "ADD_TRIGGER",
      "GLOWING_BOLT",
      "ADD_DEATH_TRIGGER",
      "POLLEN",
      "CASTER_CAST",
      "HOMING_CURSOR",
      "MEGALASER"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：穿刺触发与自触发",
      "section": "搭载更多载荷 / 示例 9：从失效触发花粉释放自触发载荷"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：穿刺触发与自触发 / 搭载更多载荷 / 示例 9：从失效触发花粉释放自触发载荷。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>如果直接和花粉一同释放，内在施法会将花粉送到玩家身上导致聚爆光束没能命中到花粉，导致自触发中断。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-085",
    "name": "穿刺触发 · 犁地魔杖",
    "subtitle": "Wiki 公式 · 四重施法 + 水平路径 + 链锯 + 孢子球 ×2 + …",
    "category": "高伤",
    "difficulty": 5,
    "difficultyLabel": "终局",
    "tags": [
      "Wiki公式",
      "穿刺触发",
      "示例 10"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：穿刺触发与自触发",
      "修改空间上的触发间隔 / 示例 10：犁地魔杖",
      "修改空间上的触发间隔",
      "犁地魔杖",
      "穿刺触发",
      "犁地魔杖"
    ],
    "capacity": 19,
    "wand": {
      "name": "穿刺触发 · 犁地魔杖",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_4",
      "HORIZONTAL_ARC",
      "CHAINSAW",
      "POLLEN",
      "MANA_REDUCE",
      "MANA_REDUCE",
      "MANA_REDUCE",
      "ADD_TRIGGER",
      "HEAVY_SHOT",
      "RECOIL_DAMPER",
      "GLOWING_BOLT",
      "BURST_2",
      "POLLEN",
      "ADD_DEATH_TRIGGER",
      "LIFETIME",
      "DIGGER",
      "GAMMA",
      "RESET",
      "TOUCH_SMOKE"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：穿刺触发与自触发",
      "section": "修改空间上的触发间隔 / 示例 10：犁地魔杖"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：穿刺触发与自触发 / 修改空间上的触发间隔 / 示例 10：犁地魔杖。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>适合清空大片地形的魔杖。</li><li>链锯前置和 3 个额外法力都是为了调节施法延迟，当前配置为每 43 帧（约 0.72 秒）一发，平均每秒蓝耗 36 点。</li><li>沉重一击用于调节聚爆光束的速度，缩短空间上的触发间隔，使之不容易遗漏小片地形，并且提供了 10 帧的施法延迟。后座阻尼器用于消除沉重一击带来的后座力。</li><li>花粉会增加 20 度散射，使用水平路径来限制轨迹，减少影响。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-086",
    "name": "穿刺触发 · 魔杖打印机",
    "subtitle": "Wiki 公式 · 三重施法 + 水平路径 + 孢子球 ×2 + 追加触发 + …",
    "category": "高伤",
    "difficulty": 4,
    "difficultyLabel": "高难",
    "tags": [
      "Wiki公式",
      "穿刺触发",
      "示例 11"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：穿刺触发与自触发",
      "魔杖打印机 / 示例 11：魔杖打印机",
      "魔杖打印机",
      "魔杖打印机",
      "穿刺触发",
      "魔杖打印机"
    ],
    "capacity": 14,
    "wand": {
      "name": "穿刺触发 · 魔杖打印机",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_3",
      "HORIZONTAL_ARC",
      "POLLEN",
      "ADD_TRIGGER",
      "GLOWING_BOLT",
      "ADD_DEATH_TRIGGER",
      "POLLEN",
      "BURST_2",
      "ADD_TIMER",
      "DIGGER",
      "TOUCH_SMOKE",
      "GAMMA",
      "RESET",
      "SUMMON_WANDGHOST"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：穿刺触发与自触发",
      "section": "魔杖打印机 / 示例 11：魔杖打印机"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：穿刺触发与自触发 / 魔杖打印机 / 示例 11：魔杖打印机。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>自带处死功能且能让魔杖按一定间隔分布的召唤魔杖灵配置，非常适合筛杖。</li><li>注意魔杖的法力值上限，这个配置需要至少 352 蓝才能正常释放。</li><li>魔杖灵可以被带有友伤的投射物击中，花粉和聚爆光束都能击中它，所以需要使用失效触发花粉来释放它，而不是和花粉同时释放。</li><li>召唤魔杖灵有两个特性：</li><li>它会阻断本施法块中位于其后的投射物的生成，类似于，类似于召唤传送门。因此复制它的伽马的顺序不能和前面的法术调换，否则会导致穿凿魔弹连带着它的载荷烟雾之触不能被正常生成。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-087",
    "name": "穿刺触发 · 电浆束自触发",
    "subtitle": "Wiki 公式 · 三重施法 + 孢子球 ×2 + 一分为二 + 缩减存在时间 + …",
    "category": "高伤",
    "difficulty": 5,
    "difficultyLabel": "终局",
    "tags": [
      "Wiki公式",
      "穿刺触发",
      "示例 12"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：穿刺触发与自触发",
      "电浆自触发 / 示例 12：电浆束自触发",
      "电浆自触发",
      "电浆束自触发",
      "穿刺触发",
      "电浆束自触发"
    ],
    "capacity": 17,
    "wand": {
      "name": "穿刺触发 · 电浆束自触发",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_3",
      "POLLEN",
      "DIVIDE_2",
      "LIFETIME_DOWN",
      "PINGPONG_PATH",
      "ADD_TRIGGER",
      "GRAVITY_ANTI",
      "BLOODLUST",
      "LASER_EMITTER",
      "ADD_DEATH_TRIGGER",
      "POLLEN",
      "CASTER_CAST",
      "NOLLA",
      "GAMMA",
      "KANTELE_A",
      "RESET",
      "REGENERATION_FIELD"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：穿刺触发与自触发",
      "section": "电浆自触发 / 示例 12：电浆束自触发"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：穿刺触发与自触发 / 电浆自触发 / 示例 12：电浆束自触发。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>正确使用后能持续且高频地在你身上生成活力之环，直到你重启游戏或手动结束它。</li><li>需在上方空旷的地方使用，使用后需在原地停留约 20 秒，等待电浆束飞出加载区块。</li><li>具有触发能力的电浆束根部没有友伤，不能命中花粉，所以需要使用嗜血来开启友伤。</li><li>音符会被一分为二丢弃。</li><li>最好不要极长时间让电浆自触发运行，这会有电浆飞得太高导致卡顿的风险。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-088",
    "name": "穿刺触发 · 酒雾自触发",
    "subtitle": "Wiki 公式 · 追加失效触发 ×2 + 延长存在时间 + 轻盈一击 + 闪电 + …",
    "category": "高伤",
    "difficulty": 5,
    "difficultyLabel": "终局",
    "tags": [
      "Wiki公式",
      "穿刺触发",
      "示例 13"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：穿刺触发与自触发",
      "酒雾自触发 / 示例 13：酒雾自触发",
      "酒雾自触发",
      "酒雾自触发",
      "穿刺触发",
      "酒雾自触发"
    ],
    "capacity": 20,
    "wand": {
      "name": "穿刺触发 · 酒雾自触发",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "ADD_DEATH_TRIGGER",
      "LIFETIME",
      "LIGHT_SHOT",
      "LIGHTNING",
      "BURST_3",
      "PIPE_BOMB",
      "DIVIDE_2",
      "LIFETIME_DOWN",
      "PINGPONG_PATH",
      "ADD_TRIGGER",
      "BLOODLUST",
      "MIST_ALCOHOL",
      "ADD_DEATH_TRIGGER",
      "POLLEN",
      "CASTER_CAST",
      "NOLLA",
      "GAMMA",
      "KANTELE_A",
      "RESET",
      "REGENERATION_FIELD"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：穿刺触发与自触发",
      "section": "酒雾自触发 / 示例 13：酒雾自触发"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：穿刺触发与自触发 / 酒雾自触发 / 示例 13：酒雾自触发。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>正确使用后能持续且低频地在你身上生成活力之环，直到你重启游戏或手动中断自触发（花粉被引爆器引爆导致自触发中断，酒雾本身不会被引爆）。</li><li>使用了闪电弹的类跃迁配置将自触发生成在了平行世界，以此抗卸载。由于闪电弹会撞墙，需朝着空旷的方向使用。</li><li>酒雾也没有友伤，需要使用嗜血来开启友伤。</li><li>音符会被一分为二丢弃。</li><li>酒雾不能被引爆器引爆的特性使之能够在特殊场合下发挥作用，只要保证花粉不被引爆就不会中断自触发：</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-089",
    "name": "穿刺触发 · 只在引爆时触发的酒雾自触发",
    "subtitle": "Wiki 公式 · 失效触发休眠晶体 + 二重施法 + 休眠晶体 + 一分为二 ×3 + …",
    "category": "高伤",
    "difficulty": 5,
    "difficultyLabel": "终局",
    "tags": [
      "Wiki公式",
      "穿刺触发",
      "示例 14"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：穿刺触发与自触发",
      "酒雾自触发 / 示例 14：只在引爆时触发的酒雾自触发",
      "酒雾自触发",
      "只在引爆时触发的酒雾自触发",
      "穿刺触发",
      "只在引爆时触发的酒雾自触发"
    ],
    "capacity": 21,
    "wand": {
      "name": "穿刺触发 · 只在引爆时触发的酒雾自触发",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "PIPE_BOMB_DEATH_TRIGGER",
      "BURST_2",
      "PIPE_BOMB",
      "DIVIDE_2",
      "LIFETIME_DOWN",
      "PINGPONG_PATH",
      "ADD_TRIGGER",
      "BLOODLUST",
      "MIST_ALCOHOL",
      "DIVIDE_2",
      "LIFETIME_DOWN",
      "PINGPONG_PATH",
      "DELAYED_SPELL",
      "ADD_DEATH_TRIGGER",
      "POLLEN",
      "CASTER_CAST",
      "NOLLA",
      "GAMMA",
      "DIVIDE_2",
      "RESET",
      "REGENERATION_FIELD"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：穿刺触发与自触发",
      "section": "酒雾自触发 / 示例 14：只在引爆时触发的酒雾自触发"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：穿刺触发与自触发 / 酒雾自触发 / 示例 14：只在引爆时触发的酒雾自触发。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>需要另一根魔杖来引爆。正确使用后每次引爆会在你身上生成一个活力之环。两次引爆的间隔不能短于 25 帧（约 0.42 秒），否则引爆的就是花粉而非永久化延迟施法。</li><li>使用了“替死鬼”失效触发休眠晶体来抗卸载。需在不常去的地方使用，使用后离开足够远使休眠晶体被卸载。</li><li>永久化酒雾触发出永久化延迟施法，当永久化延迟施法被引爆时才会生成花粉，从而触发出下一个延迟施法进行补充。</li><li>需要注意：除非你重置地图，否则永久化的雾永远也无法清除。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-090",
    "name": "穿刺触发 · 杖追绿十字“自”触发杖灵刷钱机",
    "subtitle": "Wiki 公式 · 一分为二 ×2 + 缩减存在时间 + 二重施法 ×2 + 追加触发 + …",
    "category": "高伤",
    "difficulty": 5,
    "difficultyLabel": "终局",
    "tags": [
      "Wiki公式",
      "穿刺触发",
      "示例 1"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：穿刺触发与自触发",
      "绿十字自触发 / 示例 1：杖追绿十字“自”触发杖灵刷钱机",
      "绿十字自触发",
      "杖追绿十字“自”触发杖灵刷钱机",
      "穿刺触发",
      "杖追绿十字“自”触发杖灵刷钱机"
    ],
    "capacity": 21,
    "wand": {
      "name": "穿刺触发 · 杖追绿十字“自”触发杖灵刷钱机",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "DIVIDE_2",
      "LIFETIME_DOWN",
      "BURST_2",
      "ADD_TRIGGER",
      "CLIPPING_SHOT",
      "PIERCING_SHOT",
      "HOMING_WAND",
      "DEATH_CROSS_BIG",
      "ADD_DEATH_TRIGGER",
      "GRAVITY_ANTI",
      "NOLLA",
      "TELEPORT_PROJECTILE_STATIC",
      "LONG_DISTANCE_CAST",
      "HEAVY_SHOT",
      "NOLLA",
      "BURST_2",
      "ELECTROCUTION_FIELD",
      "GAMMA",
      "DIVIDE_2",
      "RESET",
      "SUMMON_WANDGHOST"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：穿刺触发与自触发",
      "section": "绿十字自触发 / 示例 1：杖追绿十字“自”触发杖灵刷钱机"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：穿刺触发与自触发 / 绿十字自触发 / 示例 1：杖追绿十字“自”触发杖灵刷钱机。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>一个杖灵刷钱机的配置示例，效率为每秒120 ，可堆叠（但不建议堆叠超过 3 发，玩家吸不过来），建议搭配吸金大法天赋使用。</li><li>对浮空魔杖使用，然后主动去撞巨型死亡十字即可触发。朝左右移动即可暂停，暂停后可以使用引爆器等移除自触发。</li><li>利用零时修正的闪回简单锚定玩家，使得魔杖即使在空中也能使用；远距离施放继承了反重力修正的闪回的方向，在玩家头上召唤并同时处死了魔杖灵，掉落的金块下落被玩家吸收。</li><li>雷霆之环可以更换为活力之环或位移之环，也可以更换为嗜血修正的其他环，但是需要保证伤害超过 37.5 ♥以秒杀魔杖灵。穿凿魔弹可不加。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-091",
    "name": "穿刺触发 · 抗卸载的触手自触发 #1",
    "subtitle": "Wiki 公式 · 陶 + 一分为三 + 缩减存在时间 + 一分为十 + …",
    "category": "高伤",
    "difficulty": 5,
    "difficultyLabel": "终局",
    "tags": [
      "Wiki公式",
      "穿刺触发",
      "示例 2",
      "变体 #1"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：穿刺触发与自触发",
      "触手自触发 / 示例 2：抗卸载的触手自触发",
      "触手自触发",
      "抗卸载的触手自触发",
      "穿刺触发",
      "抗卸载的触手自触发"
    ],
    "capacity": 21,
    "wand": {
      "name": "穿刺触发 · 抗卸载的触手自触发 #1",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "TAU",
      "DIVIDE_3",
      "LIFETIME_DOWN",
      "DIVIDE_10",
      "PINGPONG_PATH",
      "ADD_TRIGGER",
      "BLOODLUST",
      "TENTACLE",
      "ADD_DEATH_TRIGGER",
      "NOLLA",
      "POLLEN",
      "ADD_DEATH_TRIGGER",
      "NOLLA",
      "POLLEN",
      "CASTER_CAST",
      "NOLLA",
      "GAMMA",
      "POLLEN",
      "DIVIDE_2",
      "RESET",
      "REGENERATION_FIELD"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：穿刺触发与自触发",
      "section": "触手自触发 / 示例 2：抗卸载的触手自触发"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：穿刺触发与自触发 / 触手自触发 / 示例 2：抗卸载的触手自触发。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>利用了触手的永久化配置中的过量抽取，省去了提供抽数的多重法术，因此用于启动自触发的花粉（第三个花粉）后置了。</li><li>零时失效触发花粉套娃用于抗卸载。场上每 1 帧都会生成 1 个第一层的花粉，如果卸载删除了第一层花粉，会触发出第二层花粉供触手命中，不会中断自触发。</li><li>触手每帧只能命中 1 个花粉，这里触手每次命中最终会生成 2 个花粉，所以需要为花粉添加零时来防止花粉堆积。第一层花粉的零时可以去掉，去掉它的话场上的花粉会慢慢增加，最后在 10 个左右达成动态平衡，这是可以接受的。</li><li>触手每帧命中一次，所以触发频率是 1 帧 1 次。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-092",
    "name": "穿刺触发 · 抗卸载的触手自触发 #2",
    "subtitle": "Wiki 公式 · 陶 + 一分为三 + 缩减存在时间 + 一分为十 + …",
    "category": "高伤",
    "difficulty": 5,
    "difficultyLabel": "终局",
    "tags": [
      "Wiki公式",
      "穿刺触发",
      "示例 2",
      "变体 #2"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：穿刺触发与自触发",
      "触手自触发 / 示例 2：抗卸载的触手自触发",
      "触手自触发",
      "抗卸载的触手自触发",
      "穿刺触发",
      "抗卸载的触手自触发"
    ],
    "capacity": 22,
    "wand": {
      "name": "穿刺触发 · 抗卸载的触手自触发 #2",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "TAU",
      "DIVIDE_3",
      "LIFETIME_DOWN",
      "DIVIDE_10",
      "PINGPONG_PATH",
      "ADD_TRIGGER",
      "BLOODLUST",
      "TENTACLE",
      "BURST_2",
      "POLLEN",
      "ADD_DEATH_TRIGGER",
      "SPIRAL_SHOT",
      "ADD_DEATH_TRIGGER",
      "NOLLA",
      "POLLEN",
      "CASTER_CAST",
      "NOLLA",
      "GAMMA",
      "POLLEN",
      "DIVIDE_2",
      "RESET",
      "REGENERATION_FIELD"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：穿刺触发与自触发",
      "section": "触手自触发 / 示例 2：抗卸载的触手自触发"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：穿刺触发与自触发 / 触手自触发 / 示例 2：抗卸载的触手自触发。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>触手每帧触发出 1 个花粉和 1 个被包裹在螺旋魔弹中的零时花粉。如果卸载删除了螺旋魔弹，会触发出其中的零时花粉供触手命中，不会中断自触发。</li><li>由于触发触手会以 0 速释放载荷的特性，螺旋魔弹不会向平时一样往一个方向飞，而是停留在原地环绕着触手。</li><li>稳定时场上除了同时存在 100 个螺旋魔弹，还会有 200 到 300 个花粉堆积。</li><li>触手每帧命中一次，所以触发频率是 1 帧 1 次。</li><li>这样得到的触手是完全抗卸载的，不像上面的几种自触发配置一样只能躲避一次卸载，这样的话即使反复卸载再重载也不会失效。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-093",
    "name": "穿刺触发 · 触手自触发",
    "subtitle": "Wiki 公式 · 陶 + 一分为三 + 缩减存在时间 + 一分为十 + …",
    "category": "高伤",
    "difficulty": 5,
    "difficultyLabel": "终局",
    "tags": [
      "Wiki公式",
      "穿刺触发",
      "示例 3"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：穿刺触发与自触发",
      "触手自触发 / 示例 3",
      "触手自触发",
      "穿刺触发",
      "触手自触发"
    ],
    "capacity": 19,
    "wand": {
      "name": "穿刺触发 · 触手自触发",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "TAU",
      "DIVIDE_3",
      "LIFETIME_DOWN",
      "DIVIDE_10",
      "PINGPONG_PATH",
      "ADD_TRIGGER",
      "BLOODLUST",
      "TENTACLE",
      "ADD_DEATH_TRIGGER",
      "SPIRAL_SHOT",
      "ADD_DEATH_TRIGGER",
      "POLLEN",
      "CASTER_CAST",
      "NOLLA",
      "GAMMA",
      "POLLEN",
      "DIVIDE_2",
      "RESET",
      "REGENERATION_FIELD"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：穿刺触发与自触发",
      "section": "触手自触发 / 示例 3"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：穿刺触发与自触发 / 触手自触发 / 示例 3。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>螺旋魔弹存在时间为 100 帧（约 1.67 秒），因此触手每 100 帧命中一次，触发频率是 100 帧 1 次。</li><li>这个配置不能完全抗卸载。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-094",
    "name": "法转力触手 · 单法转力",
    "subtitle": "Wiki 公式 · 定时火花弹 + 四重施法 + 法术变力量 + 伤害增强 + …",
    "category": "高伤",
    "difficulty": 3,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "法转力触手",
      "示例 1"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：法转力触手攻略",
      "单法转力 / 示例 1",
      "单法转力",
      "法转力触手",
      "单法转力"
    ],
    "capacity": 9,
    "wand": {
      "name": "法转力触手 · 单法转力",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "LIGHT_BULLET_TIMER",
      "BURST_4",
      "SPELLS_TO_POWER",
      "DAMAGE",
      "HOMING",
      "TENTACLE",
      "TENTACLE",
      "TENTACLE",
      "LIGHT_BULLET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：法转力触手攻略",
      "section": "单法转力 / 示例 1"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：法转力触手攻略 / 单法转力 / 示例 1。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>定时火花弹作为提供触手父实体的投射物，与法转力不在一个施法块，不影响法转力的结算，不参与讨论。</li><li>多重法术用于提供足够的抽取，同时抽取所有触手和火花弹。</li><li>伤害增强用于给触手和火花弹提供基础的10点 投射物伤害。</li><li>追踪用于使火花弹追踪目标，因为在该例中，不能直接使用定时火花弹击中目标，这会导致触手不触发。</li><li>如果不考虑暴击（以下讨论均不考虑），法转力的结算顺序只有四种，对应43、63、103和183四种伤害。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-095",
    "name": "法转力触手 · 多法转力 #1",
    "subtitle": "Wiki 公式 · 定时火花弹 + 三重施法 + 法术变力量 ×2 + 伤害增强 + …",
    "category": "高伤",
    "difficulty": 3,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "法转力触手",
      "示例 2",
      "变体 #1"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：法转力触手攻略",
      "多法转力 / 示例 2",
      "多法转力",
      "法转力触手",
      "多法转力"
    ],
    "capacity": 9,
    "wand": {
      "name": "法转力触手 · 多法转力 #1",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "LIGHT_BULLET_TIMER",
      "BURST_3",
      "SPELLS_TO_POWER",
      "SPELLS_TO_POWER",
      "DAMAGE",
      "HOMING",
      "TENTACLE",
      "TENTACLE",
      "LIGHT_BULLET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：法转力触手攻略",
      "section": "多法转力 / 示例 2"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：法转力触手攻略 / 多法转力 / 示例 2。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>由公式计算可得，最终法转力带来的伤害加成范围为40-260，与实验室中测试结果53-273相符。</li><li>可以看到，利用法转力触手可以指数级别地叠加伤害，只需要叠加多个法转力和多个触手即可。不过，叠加过多的话有可能导致游戏卡住，请小心行事。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-096",
    "name": "法转力触手 · 多法转力 #2",
    "subtitle": "Wiki 公式 · 定时火花弹 + 三重施法 + 一分为十 + 追加触发 + …",
    "category": "高伤",
    "difficulty": 4,
    "difficultyLabel": "高难",
    "tags": [
      "Wiki公式",
      "法转力触手",
      "示例 3",
      "变体 #2"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：法转力触手攻略",
      "多法转力 / 示例 3",
      "多法转力",
      "法转力触手",
      "多法转力"
    ],
    "capacity": 11,
    "wand": {
      "name": "法转力触手 · 多法转力 #2",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "LIGHT_BULLET_TIMER",
      "BURST_3",
      "DIVIDE_10",
      "ADD_TRIGGER",
      "SPELLS_TO_POWER",
      "HEAVY_SHOT",
      "HOMING",
      "BLOOD_MAGIC",
      "DIVIDE_4",
      "TENTACLE",
      "LIGHT_BULLET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：法转力触手攻略",
      "section": "多法转力 / 示例 3"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：法转力触手攻略 / 多法转力 / 示例 3。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>以下配置利用了触发链和石头的碰撞，将上述配置增殖了数倍，可以轻松造成高达 inf 的 投射物伤害和约 1031 的 爆炸伤害，但发射时有轻微卡顿。它对应上述的触发投射物与具有物理实体的实体碰撞的情况。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-097",
    "name": "法转力触手 · 多法转力 #3",
    "subtitle": "Wiki 公式 · 二重施法 + 召唤岩石 + 触发火花弹 ×3 + 三重施法 + …",
    "category": "高伤",
    "difficulty": 4,
    "difficultyLabel": "高难",
    "tags": [
      "Wiki公式",
      "法转力触手",
      "示例 3",
      "变体 #3"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：法转力触手攻略",
      "多法转力 / 示例 3",
      "多法转力",
      "法转力触手",
      "多法转力"
    ],
    "capacity": 14,
    "wand": {
      "name": "法转力触手 · 多法转力 #3",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_2",
      "SUMMON_ROCK",
      "LIGHT_BULLET_TRIGGER",
      "LIGHT_BULLET_TRIGGER",
      "LIGHT_BULLET_TRIGGER",
      "BURST_3",
      "DIVIDE_10",
      "ADD_TRIGGER",
      "SPELLS_TO_POWER",
      "HEAVY_SHOT",
      "BLOOD_MAGIC",
      "DIVIDE_4",
      "TENTACLE",
      "MISSILE"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：法转力触手攻略",
      "section": "多法转力 / 示例 3"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：法转力触手攻略 / 多法转力 / 示例 3。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>由于触发时石头还没有失效，所以用于输出的投射物需要在碰撞石头后不失效，这里选用了导弹。</li><li>石头拥有125的伤害，只不过它一般情况下不会爆炸。它被法转力触手吸收而为触手提供了爆炸伤害，最终叠加到了导弹上。要小心，这里的爆炸伤害有自伤。</li><li>并不一定要把输出投射物和法转力触手置于同一个施法块下，只需让输出投射物被法术变力量修正且与和法转力触手在同一帧释放，输出投射物就能吸收到法转力触手叠加的伤害。这样就能解决输出投射物因碰撞石头而失效的问题，不过，这样有可能会因为结算顺序不同导致石头提前被输出投射物吸收，进而使法转力触手的增殖量减少，所以这个配置的伤害的方差相较于上面的配置更大。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-098",
    "name": "法转力触手 · 多法转力 #4",
    "subtitle": "Wiki 公式 · 三重施法 + 缩减存在时间 + 远程施法 + 法术变力量 ×2 + …",
    "category": "高伤",
    "difficulty": 5,
    "difficultyLabel": "终局",
    "tags": [
      "Wiki公式",
      "法转力触手",
      "示例 3",
      "变体 #4"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：法转力触手攻略",
      "多法转力 / 示例 3",
      "多法转力",
      "法转力触手",
      "多法转力"
    ],
    "capacity": 17,
    "wand": {
      "name": "法转力触手 · 多法转力 #4",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_3",
      "LIFETIME_DOWN",
      "LONG_DISTANCE_CAST",
      "SPELLS_TO_POWER",
      "HOMING",
      "LIGHT_BULLET",
      "SUMMON_ROCK",
      "LIGHT_BULLET_TRIGGER",
      "LIGHT_BULLET_TRIGGER",
      "LIGHT_BULLET_TRIGGER_2",
      "DIVIDE_10",
      "ADD_TRIGGER",
      "SPELLS_TO_POWER",
      "HEAVY_SHOT",
      "BLOOD_MAGIC",
      "DIVIDE_4",
      "TENTACLE"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：法转力触手攻略",
      "section": "多法转力 / 示例 3"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：法转力触手攻略 / 多法转力 / 示例 3。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>以上是用于举例的配置，真正成熟且实用的法转力触手配置参见专家攻略：终极输出武器#法转力触手类配置。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-099",
    "name": "法术变力量 · 使用技巧 #1",
    "subtitle": "Wiki 公式 · 方形粒子屏障 + 法术变力量 + 火花弹",
    "category": "高伤",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "法术变力量",
      "使用技巧",
      "变体 #1"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "法术变力量",
      "使用技巧",
      "使用技巧",
      "法术变力量",
      "使用技巧"
    ],
    "capacity": 3,
    "wand": {
      "name": "法术变力量 · 使用技巧 #1",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "WALL_SQUARE",
      "SPELLS_TO_POWER",
      "LIGHT_BULLET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "法术变力量",
      "section": "使用技巧"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>法术变力量 / 使用技巧。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>第一次施法释放方形粒子屏障，而第二次施法释放一个带有法术变力量修正的火花弹，它将会吸收屏障粒子的伤害。</li><li>注意：不要将屏障与法术变力量同时释放。虽然屏障不能受到法术变力量修正，但同时释放会导致屏障展开不完全，进而使伤害降低；甚至有可能会导致其没有吸收到伤害，进而使游戏卡死。</li><li>法术变力量虽会尝试阻止投射物发生爆炸，但它们不能完全阻止炸药箱、不稳晶体和召唤鹿诱饵的爆炸，使用它修正上述几种法术时应该小心爆炸。，使用它修正上述几种法术时应该小心爆炸。</li><li>这个修正可以将被吸收的投射物的 爆炸伤害加到被修正的投射物上，但只有被修正的投射物能发生爆炸时，这些时，这些 爆炸伤害才能被打出。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-100",
    "name": "法术变力量 · 使用技巧 #2",
    "subtitle": "Wiki 公式 · 休眠晶体 + 法术变力量 + 火花弹",
    "category": "高伤",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "法术变力量",
      "使用技巧",
      "变体 #2"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "法术变力量",
      "使用技巧",
      "使用技巧",
      "法术变力量",
      "使用技巧"
    ],
    "capacity": 3,
    "wand": {
      "name": "法术变力量 · 使用技巧 #2",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "PIPE_BOMB",
      "SPELLS_TO_POWER",
      "LIGHT_BULLET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "法术变力量",
      "section": "使用技巧"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>法术变力量 / 使用技巧。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>火花弹是能产生爆炸的法术，它吸收的休眠晶体的 爆炸伤害可以被直接打出，前提是敌人在火花弹的爆炸范围内。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-101",
    "name": "法术变力量 · 使用技巧 #3",
    "subtitle": "Wiki 公式 · 休眠晶体 + 法术变力量 + 弹跳绿豆",
    "category": "高伤",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "法术变力量",
      "使用技巧",
      "变体 #3"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "法术变力量",
      "使用技巧",
      "使用技巧",
      "法术变力量",
      "使用技巧"
    ],
    "capacity": 3,
    "wand": {
      "name": "法术变力量 · 使用技巧 #3",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "PIPE_BOMB",
      "SPELLS_TO_POWER",
      "RUBBER_BALL"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "法术变力量",
      "section": "使用技巧"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>法术变力量 / 使用技巧。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>弹跳爆发正常情况下不会发生爆炸，因此它吸收的休眠晶体的 爆炸伤害不能被直接打出。</li><li>那些默认情况下不会爆炸的投射物只是未启用爆炸，它们的文件中依然写明了爆炸伤害，法术变力量可以直接吸收这部分爆炸伤害。而在许多默认情况下不会爆炸的投射物的文件中，爆炸伤害直接以默认值125填充，用法术变力量吸收它们就能打出巨额的 爆炸伤害。关于更详细的爆炸机制相关内容，参见爆炸机制。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-102",
    "name": "法术变力量 · 使用技巧 #4",
    "subtitle": "Wiki 公式 · 召唤岩石 + 法术变力量 + 火花弹",
    "category": "高伤",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "法术变力量",
      "使用技巧",
      "变体 #4"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "法术变力量",
      "使用技巧",
      "使用技巧",
      "法术变力量",
      "使用技巧"
    ],
    "capacity": 3,
    "wand": {
      "name": "法术变力量 · 使用技巧 #4",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "SUMMON_ROCK",
      "SPELLS_TO_POWER",
      "LIGHT_BULLET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "法术变力量",
      "section": "使用技巧"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>法术变力量 / 使用技巧。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>石头默认情况下不会发生爆炸，但它的文件中爆炸伤害为125，于是吸收它的火花弹就能造成125的伤害，增伤幅度显著。</li><li>吸收 爆炸伤害时，若供体投射物触发了最低爆炸伤害机制，那么法术变力量会按照最低爆炸伤害机制增幅后的爆炸伤害进行吸收。更多信息参见易爆。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-103",
    "name": "法术变力量 · 使用技巧 #5",
    "subtitle": "Wiki 公式 · 易爆 + 休眠晶体 + 法术变力量 + 火花弹",
    "category": "高伤",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "法术变力量",
      "使用技巧",
      "变体 #5"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "法术变力量",
      "使用技巧",
      "使用技巧",
      "法术变力量",
      "使用技巧"
    ],
    "capacity": 4,
    "wand": {
      "name": "法术变力量 · 使用技巧 #5",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "EXPLOSIVE_PROJECTILE",
      "PIPE_BOMB",
      "SPELLS_TO_POWER",
      "LIGHT_BULLET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "法术变力量",
      "section": "使用技巧"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>法术变力量 / 使用技巧。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>易爆修正触发了休眠晶体的最低爆炸伤害机制，休眠晶体将具有325的最低爆炸伤害。</li><li>法术变力量吸收时会按照325的最低爆炸伤害进行吸收，而非休眠晶体原本的125。</li><li>触手与这个法术具有特殊交互，在特定情况下能够“左脚踩右脚”式地叠加出高额伤害，参见专家攻略：法转力触手攻略。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-104",
    "name": "后座力（状态） · 规避后座力 #1",
    "subtitle": "Wiki 公式 · 额外法力 + 链锯 + 二重施法 + 触发火花弹 + …",
    "category": "机动",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "后座力（状态）",
      "规避后座力",
      "变体 #1"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "后座力（状态）",
      "规避后座力",
      "规避后座力",
      "后座力（状态）",
      "规避后座力"
    ],
    "capacity": 6,
    "wand": {
      "name": "后座力（状态） · 规避后座力 #1",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "MANA_REDUCE",
      "CHAINSAW",
      "BURST_2",
      "LIGHT_BULLET_TRIGGER",
      "HEAVY_SHOT",
      "BUCKSHOT"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "后座力（状态）",
      "section": "规避后座力"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>后座力（状态） / 规避后座力。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>后座阻尼器能够有效减少后座力，但它是个较为高级的法术，在前期可能较难获得：</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-105",
    "name": "后座力（状态） · 规避后座力 #2",
    "subtitle": "Wiki 公式 · 额外法力 + 链锯 + 二重施法 + 触发火花弹 + …",
    "category": "机动",
    "difficulty": 3,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "后座力（状态）",
      "规避后座力",
      "变体 #2"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "后座力（状态）",
      "规避后座力",
      "规避后座力",
      "后座力（状态）",
      "规避后座力"
    ],
    "capacity": 7,
    "wand": {
      "name": "后座力（状态） · 规避后座力 #2",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "MANA_REDUCE",
      "CHAINSAW",
      "BURST_2",
      "LIGHT_BULLET_TRIGGER",
      "HEAVY_SHOT",
      "RECOIL_DAMPER",
      "BUCKSHOT"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "后座力（状态）",
      "section": "规避后座力"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>后座力（状态） / 规避后座力。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>在因后座力而困扰时不妨思考:自己的输出是否已经溢出？在已经有了机枪的强大火力的情况下，是否真的有必要为了增加伤害添加高后座力的修正？如果输出已经足够，不使用高后座力的修正也不失为好选择：</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-106",
    "name": "后座力（状态） · 规避后座力 #3",
    "subtitle": "Wiki 公式 · 额外法力 + 链锯 + 二重施法 + 触发火花弹 + …",
    "category": "机动",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "后座力（状态）",
      "规避后座力",
      "变体 #3"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "后座力（状态）",
      "规避后座力",
      "规避后座力",
      "后座力（状态）",
      "规避后座力"
    ],
    "capacity": 6,
    "wand": {
      "name": "后座力（状态） · 规避后座力 #3",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "MANA_REDUCE",
      "CHAINSAW",
      "BURST_2",
      "LIGHT_BULLET_TRIGGER",
      "DAMAGE",
      "BUCKSHOT"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "后座力（状态）",
      "section": "规避后座力"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>后座力（状态） / 规避后座力。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>后座力较小，连续射击时你只会感觉到前进时存在一定阻力。</li><li>一些修正如冰冻放射、水平路径等可以在增加伤害时不增加后座力，冰冻放射还能对敌人造成控制效果，为你创造安全的输出机会：</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-107",
    "name": "后座力（状态） · 规避后座力 #4",
    "subtitle": "Wiki 公式 · 额外法力 + 链锯 + 二重施法 + 触发火花弹 + …",
    "category": "机动",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "后座力（状态）",
      "规避后座力",
      "变体 #4"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "后座力（状态）",
      "规避后座力",
      "规避后座力",
      "后座力（状态）",
      "规避后座力"
    ],
    "capacity": 6,
    "wand": {
      "name": "后座力（状态） · 规避后座力 #4",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "MANA_REDUCE",
      "CHAINSAW",
      "BURST_2",
      "LIGHT_BULLET_TRIGGER",
      "FREEZE",
      "BUCKSHOT"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "后座力（状态）",
      "section": "规避后座力"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>后座力（状态） / 规避后座力。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>如果你使用了一些后座力极高的构筑，也可以利用设定后座力的法术和减少后座力的组合来清空后座力：</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-108",
    "name": "后座力（状态） · 规避后座力 #5",
    "subtitle": "Wiki 公式 · 八重施法 + 核弹 ×7 + 二重施法 + 弹性能量球 + …",
    "category": "机动",
    "difficulty": 4,
    "difficultyLabel": "高难",
    "tags": [
      "Wiki公式",
      "后座力（状态）",
      "规避后座力",
      "变体 #5"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "后座力（状态）",
      "规避后座力",
      "规避后座力",
      "后座力（状态）",
      "规避后座力"
    ],
    "capacity": 11,
    "wand": {
      "name": "后座力（状态） · 规避后座力 #5",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_8",
      "NUKE",
      "NUKE",
      "NUKE",
      "NUKE",
      "NUKE",
      "NUKE",
      "NUKE",
      "BURST_2",
      "BOUNCY_ORB",
      "SLOW_BUT_STEADY"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "后座力（状态）",
      "section": "规避后座力"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>后座力（状态） / 规避后座力。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>零后座力。</li><li>弹性能量球和缓慢但坚定的位置很重要，因为弹性能量球被预载时会把后座力设为20，在其后应用缓慢但坚定才能将后座力减为0。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-109",
    "name": "法术搭配 · 传送魔弹 VS 小传送魔弹 #1",
    "subtitle": "Wiki 公式 · 小传送弹",
    "category": "传送",
    "difficulty": 1,
    "difficultyLabel": "入门",
    "tags": [
      "Wiki公式",
      "法术搭配",
      "示例 13",
      "变体 #1"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "基础攻略：法术搭配",
      "传送魔弹 / 示例 13：传送魔弹 VS 小传送魔弹",
      "传送魔弹",
      "传送魔弹 VS 小传送魔弹",
      "法术搭配",
      "传送魔弹 VS 小传送魔弹"
    ],
    "capacity": 1,
    "wand": {
      "name": "法术搭配 · 传送魔弹 VS 小传送魔弹 #1",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "TELEPORT_PROJECTILE_SHORT"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "基础攻略：法术搭配",
      "section": "传送魔弹 / 示例 13：传送魔弹 VS 小传送魔弹"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>基础攻略：法术搭配 / 传送魔弹 / 示例 13：传送魔弹 VS 小传送魔弹。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>简单的传送魔杖，使用了小传送魔弹，任何人在圣山中简单练习 5 分钟都能轻松上手。</li><li>需注意魔杖的延迟和充能属性，两次施法间隔应该大于 0.2 秒，否则使用时很可能来回传送或“之”字形传送。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-110",
    "name": "法术搭配 · 传送魔弹 VS 小传送魔弹 #2",
    "subtitle": "Wiki 公式 · 传送魔弹",
    "category": "传送",
    "difficulty": 1,
    "difficultyLabel": "入门",
    "tags": [
      "Wiki公式",
      "法术搭配",
      "示例 13",
      "变体 #2"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "基础攻略：法术搭配",
      "传送魔弹 / 示例 13：传送魔弹 VS 小传送魔弹",
      "传送魔弹",
      "传送魔弹 VS 小传送魔弹",
      "法术搭配",
      "传送魔弹 VS 小传送魔弹"
    ],
    "capacity": 1,
    "wand": {
      "name": "法术搭配 · 传送魔弹 VS 小传送魔弹 #2",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "TELEPORT_PROJECTILE"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "基础攻略：法术搭配",
      "section": "传送魔弹 / 示例 13：传送魔弹 VS 小传送魔弹"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>基础攻略：法术搭配 / 传送魔弹 / 示例 13：传送魔弹 VS 小传送魔弹。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>传送魔弹射程更远，存在时间更长，于是传送前的等待时间也更长，也更容易传送进无视野的危险区域。</li><li>为了加快传送速度和减少传进无视野区的可能，通常会故意朝墙上射击，让传送魔弹碰撞到墙壁提前失效。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-111",
    "name": "法术搭配 · 穿墙传送 #1",
    "subtitle": "Wiki 公式 · 远程施法 + 小传送弹",
    "category": "传送",
    "difficulty": 1,
    "difficultyLabel": "入门",
    "tags": [
      "Wiki公式",
      "法术搭配",
      "示例 14",
      "变体 #1"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "基础攻略：法术搭配",
      "传送魔弹 / 示例 14：穿墙传送",
      "传送魔弹",
      "穿墙传送",
      "法术搭配",
      "穿墙传送"
    ],
    "capacity": 2,
    "wand": {
      "name": "法术搭配 · 穿墙传送 #1",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "LONG_DISTANCE_CAST",
      "TELEPORT_PROJECTILE_SHORT"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "基础攻略：法术搭配",
      "section": "传送魔弹 / 示例 14：穿墙传送"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>基础攻略：法术搭配 / 传送魔弹 / 示例 14：穿墙传送。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>使用远距离施法，让小传送魔弹可以穿墙释放，这可以让你更轻松地出入圣山。</li><li>注意远距离施法会减少 0.1 秒的施法延迟，上述的 0.2 秒最低施法间隔的要求依然适用。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-112",
    "name": "法术搭配 · 穿墙传送 #2",
    "subtitle": "Wiki 公式 · 定时光剑 + 小传送弹",
    "category": "传送",
    "difficulty": 1,
    "difficultyLabel": "入门",
    "tags": [
      "Wiki公式",
      "法术搭配",
      "示例 14",
      "变体 #2"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "基础攻略：法术搭配",
      "传送魔弹 / 示例 14：穿墙传送",
      "传送魔弹",
      "穿墙传送",
      "法术搭配",
      "穿墙传送"
    ],
    "capacity": 2,
    "wand": {
      "name": "法术搭配 · 穿墙传送 #2",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "LASER_LUMINOUS_DRILL",
      "TELEPORT_PROJECTILE_SHORT"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "基础攻略：法术搭配",
      "section": "传送魔弹 / 示例 14：穿墙传送"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>基础攻略：法术搭配 / 传送魔弹 / 示例 14：穿墙传送。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>使用定时光剑的组合，定时光剑可以切开一些材料并将小传送魔弹释放在墙后。</li><li>定时光剑会减少 0.58 秒延迟和 0.17 秒充能，选用充能稍大于 0.4 秒的魔杖会更好。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-113",
    "name": "法术搭配 · 穿墙传送 #3",
    "subtitle": "Wiki 公式 · 二重施法 + 光剑 + 小传送弹",
    "category": "传送",
    "difficulty": 1,
    "difficultyLabel": "入门",
    "tags": [
      "Wiki公式",
      "法术搭配",
      "示例 14",
      "变体 #3"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "基础攻略：法术搭配",
      "传送魔弹 / 示例 14：穿墙传送",
      "传送魔弹",
      "穿墙传送",
      "法术搭配",
      "穿墙传送"
    ],
    "capacity": 3,
    "wand": {
      "name": "法术搭配 · 穿墙传送 #3",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_2",
      "LUMINOUS_DRILL",
      "TELEPORT_PROJECTILE_SHORT"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "基础攻略：法术搭配",
      "section": "传送魔弹 / 示例 14：穿墙传送"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>基础攻略：法术搭配 / 传送魔弹 / 示例 14：穿墙传送。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>上一个组合的普通光剑版本。</li><li>使用这些配置穿墙时要格外小心，如果你没有墙后的视野，那么你应该仔细评估自己是否能承担得起被墙后敌人偷袭的风险。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-114",
    "name": "传送魔杖 · 传送 #1",
    "subtitle": "Wiki 公式 · 远程施法 + 归零 + 闪回",
    "category": "传送",
    "difficulty": 1,
    "difficultyLabel": "入门",
    "tags": [
      "Wiki公式",
      "传送魔杖",
      "传送",
      "变体 #1"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：传送魔杖",
      "传送",
      "传送",
      "传送魔杖",
      "传送"
    ],
    "capacity": 3,
    "wand": {
      "name": "传送魔杖 · 传送 #1",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "LONG_DISTANCE_CAST",
      "NOLLA",
      "TELEPORT_PROJECTILE_STATIC"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：传送魔杖",
      "section": "传送"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：传送魔杖 / 传送。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>使用失效触发投射物远距离施放将零时修正的闪回送出。</li><li>远距离施放能够穿越地形，因此它允许玩家传送到墙后，但前提是墙后有充足空间。定时光剑也能达到类似但稍逊色的效果。</li><li>传送魔弹和小传送魔弹则可以直接使用。在两者中，小传送魔弹略优于传送魔弹，因为它蓝耗更低、速度更快且存在时间更短（在下一节我们会了解到这也是一项优点）。你也可以将它们与远距离施放或定时光剑结合来获取一定的穿墙能力，但这并不是全无弊端：在如席西基地这样狭小逼仄的地形中，远距离施放或定时光剑可能会将两种传送魔弹释放在墙后，这可能会导致你传送失败（墙后空间不足）或者被迫面对墙后未知的风险。</li><li>对于未修改过存在时间的小传送魔弹，两次释放的间隔以略大于 0.2 秒为最佳：更短的射击间隔容易出现“之”字形移动乃至来回传送的现象，导致难以驾驭；而更长的射击间隔则无法达到最高的传送效率。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-115",
    "name": "传送魔杖 · 传送 #2",
    "subtitle": "Wiki 公式 · 小传送弹 + 链锯",
    "category": "传送",
    "difficulty": 1,
    "difficultyLabel": "入门",
    "tags": [
      "Wiki公式",
      "传送魔杖",
      "传送",
      "变体 #2"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：传送魔杖",
      "传送",
      "传送",
      "传送魔杖",
      "传送"
    ],
    "capacity": 2,
    "wand": {
      "name": "传送魔杖 · 传送 #2",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.08,
      "rechargeTime": 0.37,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "TELEPORT_PROJECTILE_SHORT",
      "CHAINSAW"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：传送魔杖",
      "section": "传送"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：传送魔杖 / 传送。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>通过构筑使射击间隔达到约 0.2 秒，实际间隔为 13 帧（约 0.22 秒），因为充能时间自一轮施法结束时才进行计算。</li><li>链锯会增加 6° 散射，而这里主要使用它来减少充能时间，因此没有将它与小传送魔弹一同释放。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-116",
    "name": "传送魔杖 · 抓钩魔弹",
    "subtitle": "Wiki 公式 · 二重施法 + 归零 + 额外法力 + 抓钩魔弹 + …",
    "category": "传送",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "传送魔杖",
      "抓钩魔弹"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：传送魔杖",
      "抓钩魔弹",
      "抓钩魔弹",
      "传送魔杖",
      "抓钩魔弹"
    ],
    "capacity": 5,
    "wand": {
      "name": "传送魔杖 · 抓钩魔弹",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_2",
      "NOLLA",
      "MANA_REDUCE",
      "HOOK",
      "CHAINSAW"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：传送魔杖",
      "section": "抓钩魔弹"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：传送魔杖 / 抓钩魔弹。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>一个抓钩魔弹赶路杖的示例。需根据魔杖的充能时间自行调整。</li><li>抓钩魔弹赶路杖与后座力赶路杖类似，同样存在“打飘”的问题。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-117",
    "name": "传送魔杖 · 利用魔杖“长度”",
    "subtitle": "Wiki 公式 · 二重施法 + 额外法力 + 缩减存在时间 + 小传送弹 + …",
    "category": "传送",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "传送魔杖",
      "利用魔杖“长度”"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：传送魔杖",
      "利用魔杖“长度”",
      "利用魔杖“长度”",
      "传送魔杖",
      "利用魔杖“长度”"
    ],
    "capacity": 5,
    "wand": {
      "name": "传送魔杖 · 利用魔杖“长度”",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_2",
      "MANA_REDUCE",
      "LIFETIME_DOWN",
      "TELEPORT_PROJECTILE_SHORT",
      "CHAINSAW"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：传送魔杖",
      "section": "利用魔杖“长度”"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：传送魔杖 / 利用魔杖“长度”。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>一个红表小传的示例性配置。需根据魔杖的充能时间进行调整。</li><li>小传送魔弹的存在时间很短，一个缩减存在时间（俗称“红表”）就足以使其存在时间被减为负数，而存在时间为负数且不为 -1 的投射物只会存在 1 帧。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-118",
    "name": "传送魔杖 · 规避“之”字形移动",
    "subtitle": "Wiki 公式 · 二重施法 + 额外法力 + 小传送弹 + 链锯",
    "category": "传送",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "传送魔杖",
      "规避“之”字形移动"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：传送魔杖",
      "规避“之”字形移动",
      "规避“之”字形移动",
      "传送魔杖",
      "规避“之”字形移动"
    ],
    "capacity": 5,
    "wand": {
      "name": "传送魔杖 · 规避“之”字形移动",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_2",
      "MANA_REDUCE",
      "TELEPORT_PROJECTILE_SHORT",
      "CHAINSAW"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：传送魔杖",
      "section": "规避“之”字形移动"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：传送魔杖 / 规避“之”字形移动。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>由上述示例性配置去除缩减存在时间得到的反面教材。同样需要根据魔杖的充能时间进行调整。</li><li>使用时玩家往往会以一种“之”字形的轨迹进行传送，甚至是在两点间往返传送，这会大大降低传送效率，以及降低使用体验。</li><li>“之”字形移动实际上是相机（也就是我们看到的屏幕）移动延迟导致的：</li><li>使用 tp 时，玩家立刻被传送到 tp 的失效点，而相机才刚刚开始朝玩家的方向移动。</li><li>玩家的射击方向是玩家与光标连成的射线所指的方向，而不是屏幕中心与光标连成射线所指的方向。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-119",
    "name": "传送魔杖 · 零时与红表 #1",
    "subtitle": "Wiki 公式 · 额外法力 + 链锯 + 二重施法 + 缩减存在时间 ×2 + …",
    "category": "传送",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "传送魔杖",
      "零时与红表",
      "变体 #1"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：传送魔杖",
      "零时与红表",
      "零时与红表",
      "传送魔杖",
      "零时与红表"
    ],
    "capacity": 6,
    "wand": {
      "name": "传送魔杖 · 零时与红表 #1",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "MANA_REDUCE",
      "CHAINSAW",
      "BURST_2",
      "LIFETIME_DOWN",
      "LIFETIME_DOWN",
      "TELEPORT_PROJECTILE"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：传送魔杖",
      "section": "零时与红表"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：传送魔杖 / 零时与红表。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>双红表大传。制成了半速机枪以缓解蓝量压力，要求魔杖每秒回蓝大于 60 ，且充能时间小于 0.34 秒，可视魔杖情况自行调整。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-120",
    "name": "传送魔杖 · 零时与红表 #2",
    "subtitle": "Wiki 公式 · 额外法力 + 链锯 + 二重施法 + 归零 + …",
    "category": "传送",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "传送魔杖",
      "零时与红表",
      "变体 #2"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：传送魔杖",
      "零时与红表",
      "零时与红表",
      "传送魔杖",
      "零时与红表"
    ],
    "capacity": 5,
    "wand": {
      "name": "传送魔杖 · 零时与红表 #2",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "MANA_REDUCE",
      "CHAINSAW",
      "BURST_2",
      "NOLLA",
      "TELEPORT_PROJECTILE"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：传送魔杖",
      "section": "零时与红表"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：传送魔杖 / 零时与红表。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>零时大传。制成了半速机枪以缓解蓝量压力，要求魔杖充能时间小于 0.34 秒，可视魔杖情况自行调整。</li><li>性能较双红表大传差些，但更经济。</li><li>对于闪回，其存在时间过长，使用红表缩减其存在时间并不经济，一般使用零时。这种情况较少，除非完全找不到传送魔弹和小传送魔弹才会使用。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-121",
    "name": "传送魔杖 · 施法延迟 #1",
    "subtitle": "Wiki 公式 · 三重施法 + 伽马 + 链锯 + 追加触发 + …",
    "category": "传送",
    "difficulty": 4,
    "difficultyLabel": "高难",
    "tags": [
      "Wiki公式",
      "传送魔杖",
      "施法延迟",
      "变体 #1"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：传送魔杖",
      "施法延迟",
      "施法延迟",
      "传送魔杖",
      "施法延迟"
    ],
    "capacity": 14,
    "wand": {
      "name": "传送魔杖 · 施法延迟 #1",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_3",
      "GAMMA",
      "CHAINSAW",
      "ADD_TRIGGER",
      "NOLLA",
      "LIFETIME_DOWN",
      "LIGHT_SHOT",
      "LIGHT_SHOT",
      "TELEPORT_PROJECTILE_SHORT",
      "MANA_REDUCE",
      "MANA_REDUCE",
      "MANA_REDUCE",
      "RESET",
      "BLACK_HOLE"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：传送魔杖",
      "section": "施法延迟"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：传送魔杖 / 施法延迟。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>使用伽马复制黑洞，这样仅花费 40 蓝就能无限释放 180 蓝的黑洞了。黑洞的施法延迟（ +1.33 秒）会正常计算，还会再加上伽马的施法延迟（ +0.33 秒），总延迟达到了 +1.67 秒，而这些都被链锯清零了。</li><li>零时是为了限制高速黑洞的飞行距离，减少不必要的地形破坏。而两个轻盈一击则是为了增加零时黑洞的飞行距离，增加挖掘速度，是可选的。</li><li>这里还使用了追加触发，仅以 10 蓝的花费就释放 20 蓝的小传送魔弹和一众修正。同时还使用了魔杖刷新并让它作为追加触发的载荷，它能够让任意充能时间的法杖都能使用此配置。</li><li>但如果你用于减少延迟的法术是光剑，甚至是液滴法术，那么它们能减少的延迟就杯水车薪了，此时我们则可以利用古代炼金术师掉落的水晶钥匙开启的珊瑚宝箱支线获取一分为多系列法术，一分为多（简称 dn ）具有独特的双充回滚机制：它完成复制之前释放的法术的延迟和充能全部不会被计算。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-122",
    "name": "传送魔杖 · 施法延迟 #2",
    "subtitle": "Wiki 公式 · 三重施法 + 一分为二 + 伽马 + 光剑 + …",
    "category": "传送",
    "difficulty": 4,
    "difficultyLabel": "高难",
    "tags": [
      "Wiki公式",
      "传送魔杖",
      "施法延迟",
      "变体 #2"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：传送魔杖",
      "施法延迟",
      "施法延迟",
      "传送魔杖",
      "施法延迟"
    ],
    "capacity": 15,
    "wand": {
      "name": "传送魔杖 · 施法延迟 #2",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_3",
      "DIVIDE_2",
      "GAMMA",
      "LUMINOUS_DRILL",
      "ADD_TRIGGER",
      "NOLLA",
      "LIFETIME_DOWN",
      "LIGHT_SHOT",
      "LIGHT_SHOT",
      "TELEPORT_PROJECTILE_SHORT",
      "MANA_REDUCE",
      "MANA_REDUCE",
      "MANA_REDUCE",
      "RESET",
      "BLACK_HOLE"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：传送魔杖",
      "section": "施法延迟"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：传送魔杖 / 施法延迟。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>上述配置的光剑或液滴版本。</li><li>使用一分为二（ D2 ）使伽马和黑洞增加的 1.67 秒延迟无效化，仅增加了 D2 自己的延迟（ +0.33 秒）。</li><li>如果使用光剑，要求魔杖本身施法延迟不大于 0.85 秒；如果使用液滴，要求魔杖本身施法延迟不大于 0.52 秒。</li><li>将蓝球置于追加触发产生的子施法块中很有必要，因为这样能规避蓝球增加的延迟。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-123",
    "name": "传送魔杖 · “补足”挖掘能力",
    "subtitle": "Wiki 公式 · 三重施法 + 伽马 + 链锯 + 追加触发 + …",
    "category": "传送",
    "difficulty": 4,
    "difficultyLabel": "高难",
    "tags": [
      "Wiki公式",
      "传送魔杖",
      "“补足”挖掘能力"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：传送魔杖",
      "“补足”挖掘能力",
      "“补足”挖掘能力",
      "传送魔杖",
      "“补足”挖掘能力"
    ],
    "capacity": 14,
    "wand": {
      "name": "传送魔杖 · “补足”挖掘能力",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_3",
      "GAMMA",
      "CHAINSAW",
      "ADD_TRIGGER",
      "NOLLA",
      "LIFETIME_DOWN",
      "TELEPORT_PROJECTILE_SHORT",
      "MANA_REDUCE",
      "MANA_REDUCE",
      "MANA_REDUCE",
      "RESET",
      "BLACK_HOLE"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：传送魔杖",
      "section": "“补足”挖掘能力"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：传送魔杖 / “补足”挖掘能力。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>上一节的配置去掉了 2 个轻盈一击后的版本，使用它在地形中掘进的速度（墙内速度）远远低于在空中飞行的速度。即使把 2 个轻盈一击加回来，墙内速度也还是低于空中速度。</li><li>墙内速度低于空中速度的原因主要有两个：</li><li>黑洞或白洞的基础速度仅为 40 像素/秒（ 0.67 像素/帧），此时掘进的距离几乎全部由魔杖“长度”和黑洞的物吞半径贡献。即使添加加速类修正，达到正常情况下的最大速度乘数 20 时也只能将初速度提高到 800 像素/秒（ 13.33 像素/帧），依然跟不上 1000 像素/秒（ 16.67 像素/帧）的小传送魔弹。</li><li>黑洞挖掘的空间很多时候会被 tp 判定为空间过小，导致 tp 传送失败。传送失败后，玩家下一帧就停留在原地而不是继续前进，这就不能利用到下一帧的魔杖“长度”，进而降低掘进速度。</li><li>了解了成因之后，我们自然也能想出一些应对措施。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-124",
    "name": "传送魔杖 · 添加抓钩魔弹",
    "subtitle": "Wiki 公式 · 四重施法 + 伽马 + 黑洞 + 活力之环 + …",
    "category": "传送",
    "difficulty": 4,
    "difficultyLabel": "高难",
    "tags": [
      "Wiki公式",
      "传送魔杖",
      "添加抓钩魔弹"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：传送魔杖",
      "添加抓钩魔弹",
      "添加抓钩魔弹",
      "传送魔杖",
      "添加抓钩魔弹"
    ],
    "capacity": 15,
    "wand": {
      "name": "传送魔杖 · 添加抓钩魔弹",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_4",
      "GAMMA",
      "BLACK_HOLE",
      "REGENERATION_FIELD",
      "TELEPORT_PROJECTILE_SHORT",
      "CHAINSAW",
      "ADD_TRIGGER",
      "NOLLA",
      "LIFETIME_DOWN",
      "LIGHT_SHOT",
      "LIGHT_SHOT",
      "HOOK",
      "BLOOD_MAGIC",
      "RESET",
      "TAU"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：传送魔杖",
      "section": "添加抓钩魔弹"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：传送魔杖 / 添加抓钩魔弹。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>添加了抓钩魔弹，由于抓钩魔弹的蓝耗比小传送魔弹更高，于是改为用追加触发规避抓钩魔弹的蓝耗。</li><li>单轮施法蓝耗 96 ，故使用了血魔法进行回蓝，并添加活力之环进行回复。血魔法会消耗血量，满速情况下每一个血魔法消耗的血量需要 2000 ♥的最大血量才能与活力之环的回复量持平。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-125",
    "name": "传送魔杖 · 成长型传送魔杖 #1",
    "subtitle": "Wiki 公式 · 三重施法 + 一分为二 + 伽马 + 光剑 + …",
    "category": "传送",
    "difficulty": 4,
    "difficultyLabel": "高难",
    "tags": [
      "Wiki公式",
      "传送魔杖",
      "成长型传送魔杖",
      "变体 #1"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：传送魔杖",
      "成长型传送魔杖",
      "成长型传送魔杖",
      "传送魔杖",
      "成长型传送魔杖"
    ],
    "capacity": 16,
    "wand": {
      "name": "传送魔杖 · 成长型传送魔杖 #1",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_3",
      "DIVIDE_2",
      "GAMMA",
      "LUMINOUS_DRILL",
      "ADD_TRIGGER",
      "NOLLA",
      "LIFETIME_DOWN",
      "LIGHT_SHOT",
      "LIGHT_SHOT",
      "LAVA_TO_BLOOD",
      "TELEPORT_PROJECTILE_SHORT",
      "MANA_REDUCE",
      "MANA_REDUCE",
      "MANA_REDUCE",
      "RESET",
      "BLACK_HOLE"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：传送魔杖",
      "section": "成长型传送魔杖"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：传送魔杖 / 成长型传送魔杖。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>结合黑洞开路。 第二把是无 链锯的方案，要求魔杖本身施法延迟不大于 0.68 秒。两个 轻盈一击是为了增加开路速度，可选；熔岩化血是为了防岩浆，可选。此配置蓝量有盈余， 追加触发也可以更换为追加定时触发或追加失效触发。黑洞有条件时可以更换为白洞。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-126",
    "name": "传送魔杖 · 成长型传送魔杖 #2",
    "subtitle": "Wiki 公式 · 三重施法 + 伽马 + 黑洞 + 活力之环 + …",
    "category": "传送",
    "difficulty": 5,
    "difficultyLabel": "终局",
    "tags": [
      "Wiki公式",
      "传送魔杖",
      "成长型传送魔杖",
      "变体 #2"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：传送魔杖",
      "成长型传送魔杖",
      "成长型传送魔杖",
      "传送魔杖",
      "成长型传送魔杖"
    ],
    "capacity": 17,
    "wand": {
      "name": "传送魔杖 · 成长型传送魔杖 #2",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_3",
      "GAMMA",
      "BLACK_HOLE",
      "REGENERATION_FIELD",
      "CHAINSAW",
      "ADD_TRIGGER",
      "NOLLA",
      "LIFETIME_DOWN",
      "LIGHT_SHOT",
      "LIGHT_SHOT",
      "LAVA_TO_BLOOD",
      "TELEPORT_PROJECTILE_SHORT",
      "MANA_REDUCE",
      "MANA_REDUCE",
      "MANA_REDUCE",
      "RESET",
      "TAU"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：传送魔杖",
      "section": "成长型传送魔杖"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：传送魔杖 / 成长型传送魔杖。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>结合 活力之环进行治疗。两个 轻盈一击是为了增加开路速度，可选；熔岩化血是为了防岩浆，可选。此配置蓝量有盈余， 追加触发也可以更换为追加定时触发或追加失效触发。黑洞和活力之环的次数需要为 0 ，黑洞有条件时可以更换为白洞。如果不慎吃到法术刷新，可以使用数次将黑洞和活力之环的次数耗尽，再切换魔杖或打开背包重置魔杖[6]</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-127",
    "name": "传送魔杖 · 成长型传送魔杖 #3",
    "subtitle": "Wiki 公式 · 四重施法 + 伽马 + 黑洞 + 活力之环 + …",
    "category": "传送",
    "difficulty": 4,
    "difficultyLabel": "高难",
    "tags": [
      "Wiki公式",
      "传送魔杖",
      "成长型传送魔杖",
      "变体 #3"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：传送魔杖",
      "成长型传送魔杖",
      "成长型传送魔杖",
      "传送魔杖",
      "成长型传送魔杖"
    ],
    "capacity": 16,
    "wand": {
      "name": "传送魔杖 · 成长型传送魔杖 #3",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_4",
      "GAMMA",
      "BLACK_HOLE",
      "REGENERATION_FIELD",
      "TELEPORT_PROJECTILE_SHORT",
      "CHAINSAW",
      "ADD_TRIGGER",
      "NOLLA",
      "LIFETIME_DOWN",
      "LIGHT_SHOT",
      "LIGHT_SHOT",
      "LAVA_TO_BLOOD",
      "HOOK",
      "BLOOD_MAGIC",
      "RESET",
      "TAU"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：传送魔杖",
      "section": "成长型传送魔杖"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：传送魔杖 / 成长型传送魔杖。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>通过添加 抓钩魔弹特化了开路能力的版本，但会导致略微打飘。两个 轻盈一击是为了增加开路速度，可选；熔岩化血是为了防岩浆，可选。黑洞和活力之环的次数需要为 0 ，黑洞有条件时可以更换为 白洞。如果不慎吃到法术刷新，可以使用数次将黑洞和活力之环的次数耗尽，再切换魔杖或打开背包重置魔杖，即可正常使用。使用了血魔法进行回蓝，血魔法可以替换为 4 个蓝球。血魔法会消耗血量，每个血魔法的消耗量需要 2000 ♥ 的最大血量才能和活力之环的治疗量持平。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-128",
    "name": "传送魔杖 · 成长型传送魔杖 #4",
    "subtitle": "Wiki 公式 · 四重施法 + 伽马 + 白洞 + 活力之环 + …",
    "category": "传送",
    "difficulty": 5,
    "difficultyLabel": "终局",
    "tags": [
      "Wiki公式",
      "传送魔杖",
      "成长型传送魔杖",
      "变体 #4"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：传送魔杖",
      "成长型传送魔杖",
      "成长型传送魔杖",
      "传送魔杖",
      "成长型传送魔杖"
    ],
    "capacity": 20,
    "wand": {
      "name": "传送魔杖 · 成长型传送魔杖 #4",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_4",
      "GAMMA",
      "WHITE_HOLE",
      "REGENERATION_FIELD",
      "ADD_DEATH_TRIGGER",
      "NOLLA",
      "LIFETIME_DOWN",
      "LIGHT_SHOT",
      "LIGHT_SHOT",
      "LAVA_TO_BLOOD",
      "TELEPORT_PROJECTILE_SHORT",
      "BLOOD_MAGIC",
      "MANA_REDUCE",
      "CASTER_CAST",
      "NOLLA",
      "DIVIDE_2",
      "ALPHA",
      "CHAINSAW",
      "RESET",
      "TAU"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：传送魔杖",
      "section": "成长型传送魔杖"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：传送魔杖 / 成长型传送魔杖。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>结合内在双白洞进行变羊防护，使用时能完全防御变羊弹、 变形魔药和变形云雾。 白洞和活力之环的次数需要为 0 且顺序不能调换，否则后面的阿尔法不能复制到正确的法术。如果不慎吃到法术刷新，可以使用数次将白洞和活力之环的次数耗尽，再切换魔杖或打开背包重置魔杖，即可正常使用。此配置必须使用 追加失效触发或追加定时触发，不可使用追加触发，这与上述配置不同。两个 轻盈一击是为了增加开路速度，可选；熔岩化血是为了防岩浆，可选。此配置要求魔杖每秒回蓝不低于 60 。蓝球可以更换为血魔法，血魔法也可以更换为 4 个蓝球。血魔法会消耗血量，每个血魔法的消耗量需要 2000 ♥ 的最大血量才能和活力之环的治疗量持平。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-129",
    "name": "传送点 · 单向构筑",
    "subtitle": "Wiki 公式 · 失效触发休眠晶体 + 小传送弹",
    "category": "传送",
    "difficulty": 1,
    "difficultyLabel": "入门",
    "tags": [
      "Wiki公式",
      "传送点",
      "单向构筑"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：传送点",
      "单向构筑",
      "单向构筑",
      "传送点",
      "单向构筑"
    ],
    "capacity": 2,
    "wand": {
      "name": "传送点 · 单向构筑",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "PIPE_BOMB_DEATH_TRIGGER",
      "TELEPORT_PROJECTILE_SHORT"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：传送点",
      "section": "单向构筑"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：传送点 / 单向构筑。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>以下是 保持区块加载 的方法。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-130",
    "name": "传送点 · 双向构筑 #1",
    "subtitle": "Wiki 公式 · 失效触发休眠晶体 ×2 + 小传送弹",
    "category": "传送",
    "difficulty": 1,
    "difficultyLabel": "入门",
    "tags": [
      "Wiki公式",
      "传送点",
      "双向构筑",
      "变体 #1"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：传送点",
      "双向构筑",
      "双向构筑",
      "传送点",
      "双向构筑"
    ],
    "capacity": 3,
    "wand": {
      "name": "传送点 · 双向构筑 #1",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "PIPE_BOMB_DEATH_TRIGGER",
      "PIPE_BOMB_DEATH_TRIGGER",
      "TELEPORT_PROJECTILE_SHORT"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：传送点",
      "section": "双向构筑"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：传送点 / 双向构筑。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>以下构筑可在空中漂浮，无视重力。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-131",
    "name": "传送点 · 双向构筑 #2",
    "subtitle": "Wiki 公式 · 一分为二 + 缩减存在时间 + 环绕路径 + 延迟施法 + …",
    "category": "传送",
    "difficulty": 3,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "传送点",
      "双向构筑",
      "变体 #2"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：传送点",
      "双向构筑",
      "双向构筑",
      "传送点",
      "双向构筑"
    ],
    "capacity": 7,
    "wand": {
      "name": "传送点 · 双向构筑 #2",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "DIVIDE_2",
      "LIFETIME_DOWN",
      "ORBIT_SHOT",
      "DELAYED_SPELL",
      "IF_HALF",
      "RESET",
      "TELEPORT_PROJECTILE_SHORT"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：传送点",
      "section": "双向构筑"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：传送点 / 双向构筑。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><p>原页面没有为这条公式提供独立的分段说明，请以 Wiki 原页面与法术数据为准。</p><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-132",
    "name": "传送点 · 保持区块加载",
    "subtitle": "Wiki 公式 · 额外法力 ×3 + 三重施法 + 伽马 + 追加失效触发 + …",
    "category": "传送",
    "difficulty": 4,
    "difficultyLabel": "高难",
    "tags": [
      "Wiki公式",
      "传送点",
      "保持区块加载"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：传送点",
      "保持区块加载",
      "保持区块加载",
      "传送点",
      "保持区块加载"
    ],
    "capacity": 16,
    "wand": {
      "name": "传送点 · 保持区块加载",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "MANA_REDUCE",
      "MANA_REDUCE",
      "MANA_REDUCE",
      "BURST_3",
      "GAMMA",
      "ADD_DEATH_TRIGGER",
      "NOLLA",
      "LIGHT_SHOT",
      "LIGHT_SHOT",
      "MATERIAL_WATER",
      "ADD_TRIGGER",
      "VACUUM_ENTITIES",
      "POWERDIGGER",
      "CHAINSAW",
      "RESET",
      "BLACK_HOLE"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：传送点",
      "section": "保持区块加载"
    },
    "refs": [
      {
        "page": "34+魔球结局攻略",
        "section": "实体真空场"
      }
    ],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：传送点 / 保持区块加载。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li># 用于任意位置的传送点</li><li>本节中的魔杖不需要你保持区块加载。它们使用“区块和投射物卸载”部分描述的技术之一来防止传送点卸载。</li><li>它们还包括引爆方法，除非另有说明，一般可放在另一根魔杖使用。</li><li>由于常规传送法术在未加载区块中会失效，因此需要 LDT-负载。本节中的所有魔杖都使用鱼和交换者构筑。也可以使用其他类型，但要确保选择不会失误的类型。</li><li>这是一把直接使用实体真空场进行位移的真空场赶路杖，可以高效运送魔球。</li></ul><div class=\"rules\" style=\"font-size:10px;color:#7f9a9c\">其他收录来源：34+魔球结局攻略 / 实体真空场。</div><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-133",
    "name": "传送点 · 使用 炸药引爆器 的双向触手循环",
    "subtitle": "Wiki 公式 · 追加失效触发 ×2 + 引爆器 + 陶 + 一分为三 + …",
    "category": "传送",
    "difficulty": 4,
    "difficultyLabel": "高难",
    "tags": [
      "Wiki公式",
      "传送点",
      "使用 炸药引爆器 的双向触手循环"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：传送点",
      "使用 炸药引爆器 的双向触手循环",
      "使用 炸药引爆器 的双向触手循环",
      "传送点",
      "使用 炸药引爆器 的双向触手循环"
    ],
    "capacity": 13,
    "wand": {
      "name": "传送点 · 使用 炸药引爆器 的双向触手循环",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "ADD_DEATH_TRIGGER",
      "BOMB_DETONATOR",
      "TAU",
      "DIVIDE_3",
      "LIFETIME_DOWN",
      "DIVIDE_10",
      "ORBIT_SHOT",
      "ADD_DEATH_TRIGGER",
      "TENTACLE",
      "DAMAGE",
      "BURST_2",
      "SWAPPER_PROJECTILE",
      "FISH"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：传送点",
      "section": "使用 炸药引爆器 的双向触手循环"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：传送点 / 使用 炸药引爆器 的双向触手循环。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><p>原页面没有为这条公式提供独立的分段说明，请以 Wiki 原页面与法术数据为准。</p><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-134",
    "name": "传送点 · 使用 置换术 的双向触手循环",
    "subtitle": "Wiki 公式 · 二重施法 ×2 + 延迟施法 + 追加失效触发 + 延长存在时间 + …",
    "category": "传送",
    "difficulty": 4,
    "difficultyLabel": "高难",
    "tags": [
      "Wiki公式",
      "传送点",
      "使用 置换术 的双向触手循环"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：传送点",
      "使用 置换术 的双向触手循环",
      "使用 置换术 的双向触手循环",
      "传送点",
      "使用 置换术 的双向触手循环"
    ],
    "capacity": 16,
    "wand": {
      "name": "传送点 · 使用 置换术 的双向触手循环",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_2",
      "DELAYED_SPELL",
      "ADD_DEATH_TRIGGER",
      "LIFETIME",
      "TENTACLE",
      "DAMAGE",
      "BURST_2",
      "SWAPPER_PROJECTILE",
      "FISH",
      "OCARINA_A",
      "DIVIDE_2",
      "DIVIDE_4",
      "ADD_TRIGGER",
      "ORBIT_SHOT",
      "LIFETIME_DOWN",
      "ALL_ACID"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：传送点",
      "section": "使用 置换术 的双向触手循环"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：传送点 / 使用 置换术 的双向触手循环。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><p>原页面没有为这条公式提供独立的分段说明，请以 Wiki 原页面与法术数据为准。</p><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-135",
    "name": "传送点 · 双向触手循环豪华版",
    "subtitle": "Wiki 公式 · 追加失效触发 ×2 + 引爆器 + 陶 + 一分为三 + …",
    "category": "传送",
    "difficulty": 4,
    "difficultyLabel": "高难",
    "tags": [
      "Wiki公式",
      "传送点",
      "使用 置换术 的双向触手循环"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：传送点",
      "使用 置换术 的双向触手循环 / 双向触手循环豪华版",
      "使用 置换术 的双向触手循环",
      "传送点",
      "双向触手循环豪华版"
    ],
    "capacity": 16,
    "wand": {
      "name": "传送点 · 双向触手循环豪华版",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "ADD_DEATH_TRIGGER",
      "BOMB_DETONATOR",
      "TAU",
      "DIVIDE_3",
      "LIFETIME_DOWN",
      "DIVIDE_10",
      "ORBIT_SHOT",
      "ADD_DEATH_TRIGGER",
      "AREA_DAMAGE",
      "TENTACLE",
      "DAMAGE",
      "BURST_2",
      "SWAPPER_PROJECTILE",
      "FISH",
      "DIVIDE_2",
      "RESET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：传送点",
      "section": "使用 置换术 的双向触手循环 / 双向触手循环豪华版"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：传送点 / 使用 置换术 的双向触手循环 / 双向触手循环豪华版。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>这个魔杖包含了几个生活质量改进： 伤害领域 作为视觉指示器 任何 一分 + 刷新环 允许魔杖的其余部分用于存储并节省一些魔法值。 这些改进可以根据需要单独或全部应用。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-136",
    "name": "传送点 · 三向触手循环 #1",
    "subtitle": "Wiki 公式 · 追加失效触发 ×3 + 引爆器 + 陶 ×2 + 一分为三 ×2 + …",
    "category": "传送",
    "difficulty": 5,
    "difficultyLabel": "终局",
    "tags": [
      "Wiki公式",
      "传送点",
      "使用 置换术 的双向触手循环",
      "变体 #1"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：传送点",
      "使用 置换术 的双向触手循环 / 三向触手循环",
      "使用 置换术 的双向触手循环",
      "传送点",
      "三向触手循环"
    ],
    "capacity": 20,
    "wand": {
      "name": "传送点 · 三向触手循环 #1",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "ADD_DEATH_TRIGGER",
      "BOMB_DETONATOR",
      "TAU",
      "DIVIDE_3",
      "LIFETIME_DOWN",
      "DIVIDE_10",
      "ORBIT_SHOT",
      "ADD_DEATH_TRIGGER",
      "TENTACLE",
      "TAU",
      "DIVIDE_3",
      "LIFETIME_DOWN",
      "DIVIDE_10",
      "ORBIT_SHOT",
      "ADD_DEATH_TRIGGER",
      "TENTACLE",
      "DAMAGE",
      "BURST_2",
      "SWAPPER_PROJECTILE",
      "FISH"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：传送点",
      "section": "使用 置换术 的双向触手循环 / 三向触手循环"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：传送点 / 使用 置换术 的双向触手循环 / 三向触手循环。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><p>原页面没有为这条公式提供独立的分段说明，请以 Wiki 原页面与法术数据为准。</p><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-137",
    "name": "传送点 · 三向触手循环 #2",
    "subtitle": "Wiki 公式 · 条件 - 间隔 ×3 + 追加失效触发 ×2 + 引爆器 + 条件 - 结束 + …",
    "category": "传送",
    "difficulty": 5,
    "difficultyLabel": "终局",
    "tags": [
      "Wiki公式",
      "传送点",
      "使用 置换术 的双向触手循环",
      "变体 #2"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：传送点",
      "使用 置换术 的双向触手循环 / 三向触手循环",
      "使用 置换术 的双向触手循环",
      "传送点",
      "三向触手循环"
    ],
    "capacity": 18,
    "wand": {
      "name": "传送点 · 三向触手循环 #2",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "IF_HALF",
      "ADD_DEATH_TRIGGER",
      "BOMB_DETONATOR",
      "IF_END",
      "TAU",
      "DIVIDE_3",
      "LIFETIME_DOWN",
      "DIVIDE_10",
      "ORBIT_SHOT",
      "ADD_DEATH_TRIGGER",
      "TENTACLE",
      "BURST_2",
      "IF_HALF",
      "DAMAGE",
      "IF_HALF",
      "RESET",
      "SWAPPER_PROJECTILE",
      "FISH"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：传送点",
      "section": "使用 置换术 的双向触手循环 / 三向触手循环"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：传送点 / 使用 置换术 的双向触手循环 / 三向触手循环。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><p>原页面没有为这条公式提供独立的分段说明，请以 Wiki 原页面与法术数据为准。</p><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-138",
    "name": "传送点 · 九向触手循环",
    "subtitle": "Wiki 公式 · 远程施法 + 追加失效触发 ×4 + 缩减存在时间 ×3 + 延长存在时间 + …",
    "category": "传送",
    "difficulty": 5,
    "difficultyLabel": "终局",
    "tags": [
      "Wiki公式",
      "传送点",
      "使用 置换术 的双向触手循环"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：传送点",
      "使用 置换术 的双向触手循环 / 九向触手循环",
      "使用 置换术 的双向触手循环",
      "传送点",
      "九向触手循环"
    ],
    "capacity": 26,
    "wand": {
      "name": "传送点 · 九向触手循环",
      "shuffle": false,
      "spellsPerCast": 26,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "LONG_DISTANCE_CAST",
      "ADD_DEATH_TRIGGER",
      "LIFETIME_DOWN",
      "LIFETIME_DOWN",
      "LIFETIME_DOWN",
      "LIFETIME",
      "SPIRALING_SHOT",
      "CHAIN_SHOT",
      "CHAIN_SHOT",
      "TENTACLE",
      "MU",
      "ADD_DEATH_TRIGGER",
      "TENTACLE",
      "MU",
      "ADD_DEATH_TRIGGER",
      "TENTACLE",
      "MU",
      "ADD_DEATH_TRIGGER",
      "TENTACLE",
      "BURST_2",
      "IF_HALF",
      "RESET",
      "DAMAGE",
      "SWAPPER_PROJECTILE",
      "FISH",
      "ALL_ACID"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：传送点",
      "section": "使用 置换术 的双向触手循环 / 九向触手循环"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：传送点 / 使用 置换术 的双向触手循环 / 九向触手循环。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>然而，不推荐这样做，因为使用 连锁 会随机显著影响准确性，这在实践中非常不可靠。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-139",
    "name": "传送点 · 双向循环",
    "subtitle": "Wiki 公式 · 二重施法 + 远程施法 + 失效触发休眠晶体 + 一分为二 + …",
    "category": "传送",
    "difficulty": 4,
    "difficultyLabel": "高难",
    "tags": [
      "Wiki公式",
      "传送点",
      "双向循环"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：传送点",
      "双向循环",
      "双向循环",
      "传送点",
      "双向循环"
    ],
    "capacity": 13,
    "wand": {
      "name": "传送点 · 双向循环",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_2",
      "LONG_DISTANCE_CAST",
      "PIPE_BOMB_DEATH_TRIGGER",
      "DIVIDE_2",
      "LIFETIME_DOWN",
      "ORBIT_SHOT",
      "DELAYED_SPELL",
      "DAMAGE",
      "SWAPPER_PROJECTILE",
      "FISH",
      "POWERDIGGER",
      "KANTELE_A",
      "ALL_ACID"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：传送点",
      "section": "双向循环"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：传送点 / 双向循环。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>音符不是必需的，除非你想添加 刷新环 用于存储。它不会被施放，可以是 任何 魔法代替。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-140",
    "name": "传送点 · 三向循环",
    "subtitle": "Wiki 公式 · 二重施法 + 引爆器 + 远程施法 + 失效触发休眠晶体 + …",
    "category": "传送",
    "difficulty": 4,
    "difficultyLabel": "高难",
    "tags": [
      "Wiki公式",
      "传送点",
      "双向循环"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：传送点",
      "双向循环 / 三向循环",
      "双向循环",
      "传送点",
      "三向循环"
    ],
    "capacity": 16,
    "wand": {
      "name": "传送点 · 三向循环",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_2",
      "BOMB_DETONATOR",
      "LONG_DISTANCE_CAST",
      "PIPE_BOMB_DEATH_TRIGGER",
      "DIVIDE_2",
      "LIFETIME_DOWN",
      "ORBIT_SHOT",
      "DELAYED_SPELL",
      "DIVIDE_2",
      "LIFETIME_DOWN",
      "ORBIT_SHOT",
      "DELAYED_SPELL",
      "DAMAGE",
      "SWAPPER_PROJECTILE",
      "FISH",
      "POWERDIGGER"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：传送点",
      "section": "双向循环 / 三向循环"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：传送点 / 双向循环 / 三向循环。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><p>原页面没有为这条公式提供独立的分段说明，请以 Wiki 原页面与法术数据为准。</p><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-141",
    "name": "传送点 · 十三向循环",
    "subtitle": "Wiki 公式 · 条件 - 间隔 ×3 + 追加失效触发 + 引爆器 + 失效触发休眠晶体 + …",
    "category": "传送",
    "difficulty": 5,
    "difficultyLabel": "终局",
    "tags": [
      "Wiki公式",
      "传送点",
      "双向循环"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：传送点",
      "双向循环 / 十三向循环",
      "双向循环",
      "传送点",
      "十三向循环"
    ],
    "capacity": 26,
    "wand": {
      "name": "传送点 · 十三向循环",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "IF_HALF",
      "ADD_DEATH_TRIGGER",
      "BOMB_DETONATOR",
      "PIPE_BOMB_DEATH_TRIGGER",
      "IF_END",
      "LIFETIME_DOWN",
      "LIFETIME_DOWN",
      "LIFETIME_DOWN",
      "ORBIT_SHOT",
      "DELAYED_SPELL",
      "MU",
      "DELAYED_SPELL",
      "MU",
      "DELAYED_SPELL",
      "MU",
      "DELAYED_SPELL",
      "MU",
      "DELAYED_SPELL",
      "MU",
      "DELAYED_SPELL",
      "IF_HALF",
      "SWAPPER_PROJECTILE",
      "IF_HALF",
      "RESET",
      "DAMAGE",
      "FISH"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：传送点",
      "section": "双向循环 / 十三向循环"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：传送点 / 双向循环 / 十三向循环。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>由于保持循环存活需要在每次发射后等待，这实际上只在Boss速通场景中实用，因为如果无需替换传送点，循环可以快速完成。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-142",
    "name": "传送点 · 瞄准弧度/浮力之环 #1",
    "subtitle": "Wiki 公式 · 陶 + 一分为三 + 缩减存在时间 + 一分为十 + …",
    "category": "传送",
    "difficulty": 5,
    "difficultyLabel": "终局",
    "tags": [
      "Wiki公式",
      "传送点",
      "瞄准弧度/浮力之环",
      "变体 #1"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：传送点",
      "瞄准弧度/浮力之环",
      "瞄准弧度/浮力之环",
      "传送点",
      "瞄准弧度/浮力之环"
    ],
    "capacity": 21,
    "wand": {
      "name": "传送点 · 瞄准弧度/浮力之环 #1",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "TAU",
      "DIVIDE_3",
      "LIFETIME_DOWN",
      "DIVIDE_10",
      "PINGPONG_PATH",
      "ADD_TRIGGER",
      "BLOODLUST",
      "HOMING_AREA",
      "TENTACLE",
      "BURST_2",
      "SUPER_TELEPORT_CAST",
      "NOLLA",
      "BURST_2",
      "POLLEN",
      "BUBBLESHOT_TRIGGER",
      "HOMING_CURSOR",
      "POLLEN",
      "DELAYED_SPELL",
      "POLLEN",
      "DIVIDE_2",
      "RESET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：传送点",
      "section": "瞄准弧度/浮力之环"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：传送点 / 瞄准弧度/浮力之环。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>多传送点构筑的第一次实现，在新的法术和错误修复实施之前。 它使用 两根魔杖 创建一个发射器和一个接收器。它们的相对位置、玩家的朝向以及瞄准弧度或浮力之环用于触发正确的接收器，将玩家传送。 它使用 狂暴效果 进行激活，而不是引爆方法之一。可以用狂暴魔药或者狂暴环</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-143",
    "name": "传送点 · 瞄准弧度/浮力之环 #2",
    "subtitle": "Wiki 公式 · 陶 + 一分为三 + 缩减存在时间 + 一分为十 + …",
    "category": "传送",
    "difficulty": 4,
    "difficultyLabel": "高难",
    "tags": [
      "Wiki公式",
      "传送点",
      "瞄准弧度/浮力之环",
      "变体 #2"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：传送点",
      "瞄准弧度/浮力之环",
      "瞄准弧度/浮力之环",
      "传送点",
      "瞄准弧度/浮力之环"
    ],
    "capacity": 14,
    "wand": {
      "name": "传送点 · 瞄准弧度/浮力之环 #2",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "TAU",
      "DIVIDE_3",
      "LIFETIME_DOWN",
      "DIVIDE_10",
      "PINGPONG_PATH",
      "ADD_TRIGGER",
      "BLOODLUST",
      "HOMING_AREA",
      "TENTACLE",
      "LONG_DISTANCE_CAST",
      "BURST_2",
      "DAMAGE",
      "SWAPPER_PROJECTILE",
      "FISH"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：传送点",
      "section": "瞄准弧度/浮力之环"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：传送点 / 瞄准弧度/浮力之环。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>解释和指南：wand-arsenal</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-144",
    "name": "传送点 · 永久传送点 / 传送门",
    "subtitle": "Wiki 公式 · 追加触发 + 穿刺 + 行星环绕 + 悬浮路径 + …",
    "category": "传送",
    "difficulty": 4,
    "difficultyLabel": "高难",
    "tags": [
      "Wiki公式",
      "传送点",
      "永久传送点 / 传送门"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：传送点",
      "永久传送点 / 传送门",
      "永久传送点 / 传送门",
      "传送点",
      "永久传送点 / 传送门"
    ],
    "capacity": 15,
    "wand": {
      "name": "传送点 · 永久传送点 / 传送门",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "ADD_TRIGGER",
      "PIERCING_SHOT",
      "TRUE_ORBIT",
      "FLOATING_ARC",
      "TELEPORT_PROJECTILE_CLOSER",
      "ENERGY_SHIELD_SHOT",
      "TENTACLE_TIMER",
      "TAU",
      "DIVIDE_10",
      "DIVIDE_4",
      "DIVIDE_2",
      "DIVIDE_2",
      "LIFETIME",
      "DIVIDE_10",
      "TENTACLE"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：传送点",
      "section": "永久传送点 / 传送门"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：传送点 / 永久传送点 / 传送门。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>触手在触发器的最终释放（计时器或触发器撞墙）时，会将其自身存在时间添加到所有父实体中。在此情况下包括 抓取魔弹。</li><li>每次释放负载时，会生成40个触手，每个触手增加800的存在时间。这意味着每次 抓取魔弹 击中某物时，会为其增加20小时的存在时间。击中本身不算作 最终 释放，因此使用中间触手计时器。要提前移除触手，使用 最大存在时间限制 是最简单的方法。</li><li>请注意，此存在时间仅在投射物加载时倒计时。几次负载释放足以应对大多数场景。</li><li>一旦你在 抓取魔弹 上积累了足够的存在时间，你可以将其带到世界中的不同地方，然后重启、变形或在周围有一些开放空间时使用 遁入虚空。这将使 行星环绕 效果从你身上脱离，让 抓取魔弹 漂浮在地面上方。</li><li>重启还将移除 抓取魔弹 的负载，使其不再触发成触手，也不再增加额外存在时间，同时保持传送能力。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-145",
    "name": "传送点 · 0,0传送 #1",
    "subtitle": "Wiki 公式 · 二重施法 ×2 + 一分为十 ×2 + 一分为四 + 一分为二 ×2 + …",
    "category": "传送",
    "difficulty": 4,
    "difficultyLabel": "高难",
    "tags": [
      "Wiki公式",
      "传送点",
      "0,0传送",
      "变体 #1"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：传送点",
      "0,0传送",
      "0,0传送",
      "传送点",
      "0,0传送"
    ],
    "capacity": 16,
    "wand": {
      "name": "传送点 · 0,0传送 #1",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_2",
      "DIVIDE_10",
      "DIVIDE_10",
      "DIVIDE_4",
      "DIVIDE_2",
      "DIVIDE_2",
      "FLY_UPWARDS",
      "LONG_DISTANCE_CAST",
      "LARPA_DEATH",
      "BURST_2",
      "FISH",
      "ADD_DEATH_TRIGGER",
      "SWAPPER_PROJECTILE",
      "PIERCING_SHOT",
      "NOLLA",
      "POLYMORPH_FIELD"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：传送点",
      "section": "0,0传送"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：传送点 / 0,0传送。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>此魔杖允许你从世界任何地方传送到靠近起始出生点的位置。它依赖于 向上飞行 和 向下飞行 的一个bug，允许无限速度。</li><li>爆炸拉帕 在 NaN 处创建 鱼 和 交换者 投射物的副本。这会将这些副本生成在坐标 (0, 0) 处，非常靠近出生位置。也可以使用 连锁 代替。</li><li>变羊环 将鱼变成羊。这是必需的，因为未修改的 交换弹 副本可以击中羊，但不能击中鱼。</li><li>0时 不是必需的，但如果没有它，环将存活2分钟，将当前加载的所有东西变成变形，除了施法者。如果在此期间你变形，你将在这段时间内一直保持羊的状态。</li><li>羊具有 CameraBoundComponent，导致此魔杖有时会失败。通常需要2到5次发射才能成功传送。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-146",
    "name": "传送点 · 0,0传送 #2",
    "subtitle": "Wiki 公式 · 三重施法 ×2 + 远程施法 ×2 + 条件 - 间隔 + 追加失效触发 ×2 + …",
    "category": "传送",
    "difficulty": 5,
    "difficultyLabel": "终局",
    "tags": [
      "Wiki公式",
      "传送点",
      "0,0传送",
      "变体 #2"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：传送点",
      "0,0传送",
      "0,0传送",
      "传送点",
      "0,0传送"
    ],
    "capacity": 24,
    "wand": {
      "name": "传送点 · 0,0传送 #2",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_3",
      "LONG_DISTANCE_CAST",
      "IF_HALF",
      "ADD_DEATH_TRIGGER",
      "MEGALASER",
      "IF_END",
      "BURST_2",
      "DIVIDE_10",
      "DIVIDE_10",
      "DIVIDE_4",
      "DIVIDE_2",
      "DIVIDE_2",
      "FLY_UPWARDS",
      "LONG_DISTANCE_CAST",
      "BURST_3",
      "LARPA_DEATH",
      "FISH",
      "ADD_DEATH_TRIGGER",
      "SWAPPER_PROJECTILE",
      "PIERCING_SHOT",
      "NOLLA",
      "POLYMORPH_FIELD",
      "SWAPPER_PROJECTILE",
      "RESET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：传送点",
      "section": "0,0传送"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：传送点 / 0,0传送。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>一个单发成功率较高的配方</li><li>游戏始终尝试保持12个区块（512x512像素的方块）加载，通常围绕玩家。如果区块少于12个，它会加载新的区块；如果超过12个，则会卸载旧的/远处的区块。</li><li>当一个区块卸载时，其中的实体（包括投射物）会被保存并删除。如果投射物具有失效触发，其负载会在此过程中释放。</li><li>卸载的投射物在你之后回到该区域时会再次被加载，但不会保留它们可能拥有的任何负载。</li><li>除了游戏重启外，这是投射物“卸载”的唯一方式：当它们所在的区块卸载时。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-147",
    "name": "跃迁配置 · 相位+拉帕+交换鹿 #1",
    "subtitle": "Wiki 公式 · 三重施法 + 混沌拉帕 + 线性路径 + 延迟施法 + …",
    "category": "跃迁",
    "difficulty": 4,
    "difficultyLabel": "高难",
    "tags": [
      "Wiki公式",
      "跃迁配置",
      "相位+拉帕+交换鹿",
      "变体 #1"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：跃迁配置/超传配置",
      "相位+拉帕+交换鹿",
      "相位+拉帕+交换鹿",
      "跃迁配置",
      "相位+拉帕+交换鹿"
    ],
    "capacity": 13,
    "wand": {
      "name": "跃迁配置 · 相位+拉帕+交换鹿 #1",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_3",
      "LARPA_CHAOS",
      "LINE_ARC",
      "DELAYED_SPELL",
      "DAMAGE",
      "SWAPPER_PROJECTILE",
      "EXPLODING_DEER",
      "POWERDIGGER",
      "DIVIDE_10",
      "DIVIDE_2",
      "DIVIDE_2",
      "DIVIDE_4",
      "PHASING_ARC"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：跃迁配置/超传配置",
      "section": "相位+拉帕+交换鹿"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：跃迁配置/超传配置 / 相位+拉帕+交换鹿。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>该配置由 夜深人乏 制作。等待时间约 5 秒，误差 -224 像素（不考虑魔杖长度的影响）。</li><li>混沌拉帕可以替换为向上拉帕或向下拉帕。</li><li>延迟施法可以替换为失效触发黑洞（可以用字符法术复制）+二重施法并去掉挖掘爆破，但不能替换成追加失效触发+无重力投射物。</li><li>挖掘爆破只是为了占用 1 次抽取，你可以把它替换为水 (法术)、全知之眼等不能击中生物的法术。如果使用能击中生物的法术，需确保该法术被伤害增强修正后不足以杀死鹿。</li><li>该配置利用了回绕，无法直接与魔杖刷新结合。如果没有无限法术，一分为十和召唤鹿诱饵的次数将会消耗。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-148",
    "name": "跃迁配置 · 相位+拉帕+交换鹿 #2",
    "subtitle": "Wiki 公式 · 三重施法 + 追加失效触发 + 混沌拉帕 + 线性路径 + …",
    "category": "跃迁",
    "difficulty": 5,
    "difficultyLabel": "终局",
    "tags": [
      "Wiki公式",
      "跃迁配置",
      "相位+拉帕+交换鹿",
      "变体 #2"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：跃迁配置/超传配置",
      "相位+拉帕+交换鹿",
      "相位+拉帕+交换鹿",
      "跃迁配置",
      "相位+拉帕+交换鹿"
    ],
    "capacity": 17,
    "wand": {
      "name": "跃迁配置 · 相位+拉帕+交换鹿 #2",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_3",
      "ADD_DEATH_TRIGGER",
      "LARPA_CHAOS",
      "LINE_ARC",
      "MEGALASER",
      "BURST_2",
      "DAMAGE",
      "SWAPPER_PROJECTILE",
      "EXPLODING_DEER",
      "ADD_TRIGGER",
      "TAU",
      "DIVIDE_4",
      "DIVIDE_3",
      "ADD_TIMER",
      "PHASING_ARC",
      "DIVIDE_2",
      "RESET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：跃迁配置/超传配置",
      "section": "相位+拉帕+交换鹿"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：跃迁配置/超传配置 / 相位+拉帕+交换鹿。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>该配置由 机・丹尼尔・奥利瓦 制作，同样等待时间约 5 秒，误差 -224 像素（不考虑魔杖长度的影响）。</li><li>混沌拉帕可以替换为向上拉帕或向下拉帕。</li><li>强烈汇聚之光可以更换为能量球、泡泡火花、电浆束等无重力投射物，也可以连带着前面的追加失效触发一起换成失效触发黑洞。</li><li>追加定时触发和追加触发可以更换为任意种类的追加触发类法术。</li><li>最后的一分为二可以用任意一分为多代替。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-149",
    "name": "跃迁配置 · 相位+拉帕+交换鹿 #3",
    "subtitle": "Wiki 公式 · 四重施法 + 条件 - 间隔 + 混沌拉帕 + 线性路径 + …",
    "category": "跃迁",
    "difficulty": 5,
    "difficultyLabel": "终局",
    "tags": [
      "Wiki公式",
      "跃迁配置",
      "相位+拉帕+交换鹿",
      "变体 #3"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：跃迁配置/超传配置",
      "相位+拉帕+交换鹿",
      "相位+拉帕+交换鹿",
      "跃迁配置",
      "相位+拉帕+交换鹿"
    ],
    "capacity": 17,
    "wand": {
      "name": "跃迁配置 · 相位+拉帕+交换鹿 #3",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_4",
      "IF_HALF",
      "LARPA_CHAOS",
      "LINE_ARC",
      "BLACK_HOLE_DEATH_TRIGGER",
      "BURST_2",
      "DAMAGE",
      "SWAPPER_PROJECTILE",
      "EXPLODING_DEER",
      "IF_END",
      "DIVIDE_2",
      "DIVIDE_3",
      "DIVIDE_4",
      "ADD_TRIGGER",
      "PHASING_ARC",
      "LIGHT_SHOT",
      "RESET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：跃迁配置/超传配置",
      "section": "相位+拉帕+交换鹿"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：跃迁配置/超传配置 / 相位+拉帕+交换鹿。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>该配置由 Yayayakumo 制作，同样等待时间约 5 秒，误差只有几十像素。</li><li>这个配置展现了一种思路：用投射物本身的速度弥补相位的误差。</li><li>混沌拉帕可以替换为向上拉帕或向下拉帕。</li><li>只能使用失效触发黑洞，不能更换。</li><li>追加定时触发和追加触发可以更换为任意种类的追加触发类法术。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-150",
    "name": "跃迁配置 · 相位+陨石雨+交换蠕虫",
    "subtitle": "Wiki 公式 · 阵型 - 五边形 + 一分为三 + 一分为四 + 追加定时 + …",
    "category": "跃迁",
    "difficulty": 5,
    "difficultyLabel": "终局",
    "tags": [
      "Wiki公式",
      "跃迁配置",
      "相位+陨石雨+交换蠕虫"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：跃迁配置/超传配置",
      "相位+陨石雨+交换蠕虫",
      "相位+陨石雨+交换蠕虫",
      "跃迁配置",
      "相位+陨石雨+交换蠕虫"
    ],
    "capacity": 19,
    "wand": {
      "name": "跃迁配置 · 相位+陨石雨+交换蠕虫",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "PENTAGRAM_SHAPE",
      "DIVIDE_3",
      "DIVIDE_4",
      "ADD_TIMER",
      "PHASING_ARC",
      "BLOOD_MAGIC",
      "IF_HALF",
      "GAMMA",
      "ADD_DEATH_TRIGGER",
      "LINE_ARC",
      "LASER_EMITTER",
      "BURST_2",
      "SWAPPER_PROJECTILE",
      "I_SHOT",
      "WORM_RAIN",
      "IF_END",
      "MANA_REDUCE",
      "RESET",
      "METEOR_RAIN"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：跃迁配置/超传配置",
      "section": "相位+陨石雨+交换蠕虫"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：跃迁配置/超传配置 / 相位+陨石雨+交换蠕虫。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>基于“ 魔杖鉴赏家”主题设计的跃迁。等待时间约 10 秒，误差 -168 像素（不考虑魔杖长度的影响）。使用前需先使用一次条件 - 每隔将其调整为“跳过”状态。返回时会有一条巨型蠕虫在附近，请小心行事。</li><li>这个配置展现了多种思路：可以用陨石雨来计时、交换的目标可以是巨型蠕虫，以及可以用阵型覆盖掉一分为多的阵型效果来防止其在施法块内有多个投射物时干扰瞄准。</li><li>阵型 - 五边形可替换为阵型 - 六边形，也可以替换为阵型 - 前后+四重施法。</li><li>追加定时触发可以更换为任意种类的追加触发类法术。</li><li>电浆束可以更换为能量球、泡泡火花、强烈汇聚之光等无重力投射物，也可以连带着前面的追加失效触发一起换成失效触发黑洞。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-151",
    "name": "跃迁配置 · 相位+定时能量球+内在施法抓取 #1",
    "subtitle": "Wiki 公式 · 三重施法 + 线性路径 + 投射物能量盾 + 定时能量球 + …",
    "category": "跃迁",
    "difficulty": 4,
    "difficultyLabel": "高难",
    "tags": [
      "Wiki公式",
      "跃迁配置",
      "相位+定时能量球+内在施法抓取",
      "变体 #1"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：跃迁配置/超传配置",
      "相位+定时能量球+内在施法抓取",
      "相位+定时能量球+内在施法抓取",
      "跃迁配置",
      "相位+定时能量球+内在施法抓取"
    ],
    "capacity": 14,
    "wand": {
      "name": "跃迁配置 · 相位+定时能量球+内在施法抓取 #1",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_3",
      "LINE_ARC",
      "ENERGY_SHIELD_SHOT",
      "SLOW_BULLET_TIMER",
      "CASTER_CAST",
      "TELEPORT_PROJECTILE_CLOSER",
      "DIVIDE_10",
      "DIVIDE_4",
      "DIVIDE_4",
      "ADD_TRIGGER",
      "IF_HP",
      "PHASING_ARC",
      "SPEED",
      "RESET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：跃迁配置/超传配置",
      "section": "相位+定时能量球+内在施法抓取"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：跃迁配置/超传配置 / 相位+定时能量球+内在施法抓取。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>该配置由 Ko0bEy 制作。在血量高于 25% 时使用。等待时间约 1.8 秒， 0 误差（不考虑魔杖长度的影响）。</li><li>投射物能量盾主要用于限制能量球的最大存在时间，阻止它在虚空中一直飞行。它可以更换为物质吞噬者。</li><li>追加触发可以更换为任意种类的追加触发类法术。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-152",
    "name": "跃迁配置 · 相位+定时能量球+内在施法抓取 #2",
    "subtitle": "Wiki 公式 · 二重施法 + 线性路径 + 定时能量球 + 内在施法 + …",
    "category": "跃迁",
    "difficulty": 4,
    "difficultyLabel": "高难",
    "tags": [
      "Wiki公式",
      "跃迁配置",
      "相位+定时能量球+内在施法抓取",
      "变体 #2"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：跃迁配置/超传配置",
      "相位+定时能量球+内在施法抓取",
      "相位+定时能量球+内在施法抓取",
      "跃迁配置",
      "相位+定时能量球+内在施法抓取"
    ],
    "capacity": 11,
    "wand": {
      "name": "跃迁配置 · 相位+定时能量球+内在施法抓取 #2",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_2",
      "LINE_ARC",
      "SLOW_BULLET_TIMER",
      "CASTER_CAST",
      "TELEPORT_PROJECTILE_CLOSER",
      "DIVIDE_10",
      "DIVIDE_4",
      "DIVIDE_4",
      "ADD_TRIGGER",
      "PHASING_ARC",
      "SPEED"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：跃迁配置/超传配置",
      "section": "相位+定时能量球+内在施法抓取"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：跃迁配置/超传配置 / 相位+定时能量球+内在施法抓取。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>上面这个配置的低配版本。同样等待时间约 1.8 秒，正确使用时 0 误差（不考虑魔杖长度的影响）。</li><li>通过控制抽取避免抽取相位和加速本体，但这样每次使用后就需要重置魔杖状态，具体方法是开启一次背包，或者是切换到其他魔杖后再切回来。</li><li>追加触发可以更换为任意种类的追加触发类法术。</li><li>如果没有无限法术，一分为十的次数将会消耗。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-153",
    "name": "跃迁配置 · 相位+定时能量球+交换回绕鹿",
    "subtitle": "Wiki 公式 · 二重施法 ×2 + 线性路径 + 投射物能量盾 + 定时能量球 + …",
    "category": "跃迁",
    "difficulty": 5,
    "difficultyLabel": "终局",
    "tags": [
      "Wiki公式",
      "跃迁配置",
      "相位+定时能量球+交换回绕鹿"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：跃迁配置/超传配置",
      "相位+定时能量球+交换回绕鹿",
      "相位+定时能量球+交换回绕鹿",
      "跃迁配置",
      "相位+定时能量球+交换回绕鹿"
    ],
    "capacity": 17,
    "wand": {
      "name": "跃迁配置 · 相位+定时能量球+交换回绕鹿",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_2",
      "LINE_ARC",
      "ENERGY_SHIELD_SHOT",
      "SLOW_BULLET_TIMER",
      "ADD_DEATH_TRIGGER",
      "EXPLODING_DEER",
      "BURST_2",
      "DAMAGE",
      "SWAPPER_PROJECTILE",
      "IF_HP",
      "DIVIDE_10",
      "DIVIDE_4",
      "DIVIDE_4",
      "ADD_TRIGGER",
      "PHASING_ARC",
      "SPEED",
      "IF_END"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：跃迁配置/超传配置",
      "section": "相位+定时能量球+交换回绕鹿"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：跃迁配置/超传配置 / 相位+定时能量球+交换回绕鹿。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>这个配置实用性并不强，如果你想使定时能量球兼容交换鹿，请参阅通用简单替换部分，那里有更好的选择。必须在血量高于 25% 时使用。等待时间约 1.7 秒， 0 误差（不考虑魔杖长度的影响）。</li><li>这个配置更多是展示一种思路：通过巧妙的结构设计回绕召唤鹿诱饵，用于使定时能量球兼容交换鹿。</li><li>该配置利用了回绕，无法直接与魔杖刷新结合。如果没有无限法术，一分为十和召唤鹿诱饵的次数将会消耗。</li><li>追加触发可以更换为任意种类的追加触发类法术。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-154",
    "name": "跃迁配置 · 速度触手+内在施法抓取 #1",
    "subtitle": "Wiki 公式 · 线性路径 + 归零 + 失效触发黑洞 + 三重施法 + …",
    "category": "跃迁",
    "difficulty": 4,
    "difficultyLabel": "高难",
    "tags": [
      "Wiki公式",
      "跃迁配置",
      "速度触手+内在施法抓取",
      "变体 #1"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：跃迁配置/超传配置",
      "速度触手+内在施法抓取",
      "速度触手+内在施法抓取",
      "跃迁配置",
      "速度触手+内在施法抓取"
    ],
    "capacity": 16,
    "wand": {
      "name": "跃迁配置 · 速度触手+内在施法抓取 #1",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "LINE_ARC",
      "NOLLA",
      "BLACK_HOLE_DEATH_TRIGGER",
      "BURST_3",
      "EXPLOSIVE_PROJECTILE",
      "ACCELERATING_SHOT",
      "TENTACLE_TIMER",
      "CASTER_CAST",
      "TELEPORT_PROJECTILE_CLOSER",
      "DIVIDE_3",
      "DIVIDE_3",
      "DIVIDE_3",
      "DIVIDE_2",
      "DIVIDE_2",
      "FLY_DOWNWARDS",
      "RESET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：跃迁配置/超传配置",
      "section": "速度触手+内在施法抓取"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：跃迁配置/超传配置 / 速度触手+内在施法抓取。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>快速且可靠的配置，等待时间约 0.4 秒，误差 29 像素（魔杖长度无影响）。</li><li>零时用于减少等待时间，可不使用。如果按照下面这条把失效触发黑洞替换为了别的东西，那么最好不要去掉零时，以免出现撞墙或速度过慢的问题。</li><li>失效触发黑洞可以替换为追加失效触发+无重力投射物，但这个无重力投射物不能是强烈汇聚之光，且替换后不能在墙内使用。也可以连带着三重施法替换为延迟施法，替换后同样不能在墙内使用。</li><li>第一个一分为三可以用陶代替，最后的一分为二可以用一分为三或一分为四代替。</li><li>延时下坠可以替换为延时上冲。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-155",
    "name": "跃迁配置 · 速度触手+内在施法抓取 #2",
    "subtitle": "Wiki 公式 · 线性路径 + 归零 + 失效触发黑洞 + 三重施法 + …",
    "category": "跃迁",
    "difficulty": 4,
    "difficultyLabel": "高难",
    "tags": [
      "Wiki公式",
      "跃迁配置",
      "速度触手+内在施法抓取",
      "变体 #2"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：跃迁配置/超传配置",
      "速度触手+内在施法抓取",
      "速度触手+内在施法抓取",
      "跃迁配置",
      "速度触手+内在施法抓取"
    ],
    "capacity": 16,
    "wand": {
      "name": "跃迁配置 · 速度触手+内在施法抓取 #2",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "LINE_ARC",
      "NOLLA",
      "BLACK_HOLE_DEATH_TRIGGER",
      "BURST_3",
      "LIGHT_SHOT",
      "LIGHT_SHOT",
      "ACCELERATING_SHOT",
      "TENTACLE_TIMER",
      "CASTER_CAST",
      "TELEPORT_PROJECTILE_CLOSER",
      "DIVIDE_3",
      "DIVIDE_3",
      "DIVIDE_4",
      "DIVIDE_4",
      "FLY_DOWNWARDS",
      "RESET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：跃迁配置/超传配置",
      "section": "速度触手+内在施法抓取"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：跃迁配置/超传配置 / 速度触手+内在施法抓取。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>同样快速可靠，等待时间约 0.4 秒，误差较上面的大，达到 88 像素（魔杖长度无影响）。这个组合更容易过渡到 NG+ 配置的第 3 个配置。</li><li>可以把其中 1 个轻盈一击替换为 2 个加速。速度修正的顺序很重要，逐渐加速必须放在后面。</li><li>零时用于减少等待时间，可不使用。如果按照下面这条把失效触发黑洞替换为了别的东西，那么最好不要去掉零时，以免出现撞墙或速度过慢的问题。</li><li>失效触发黑洞可以替换为追加失效触发+无重力投射物，但这个无重力投射物不能是强烈汇聚之光，且替换后不能在墙内使用。也可以连带着三重施法替换为延迟施法，替换后同样不能在墙内使用。</li><li>第一个一分为三可以用陶代替，最后的一分为四可以用一分为三代替。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-156",
    "name": "跃迁配置 · 相位+全知+交换鹿 #1",
    "subtitle": "Wiki 公式 · 四重施法 + 条件 - 间隔 + 追加失效触发 + 线性路径 + …",
    "category": "跃迁",
    "difficulty": 5,
    "difficultyLabel": "终局",
    "tags": [
      "Wiki公式",
      "跃迁配置",
      "相位+全知+交换鹿",
      "变体 #1"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：跃迁配置/超传配置",
      "相位+全知+交换鹿",
      "相位+全知+交换鹿",
      "跃迁配置",
      "相位+全知+交换鹿"
    ],
    "capacity": 18,
    "wand": {
      "name": "跃迁配置 · 相位+全知+交换鹿 #1",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_4",
      "IF_HALF",
      "ADD_DEATH_TRIGGER",
      "LINE_ARC",
      "HOMING_SHOOTER",
      "X_RAY",
      "BURST_2",
      "DAMAGE",
      "SWAPPER_PROJECTILE",
      "EXPLODING_DEER",
      "IF_END",
      "DIVIDE_4",
      "DIVIDE_4",
      "DIVIDE_4",
      "DIVIDE_2",
      "DIVIDE_2",
      "PHASING_ARC",
      "RESET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：跃迁配置/超传配置",
      "section": "相位+全知+交换鹿"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：跃迁配置/超传配置 / 相位+全知+交换鹿。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>古老的跃迁配置，实用性在如今已不特别强。跃迁速度很快，等待时间约 1.1 秒，有几十像素的误差。</li><li>这个配置主要是展现了一种思路：可以通过回旋镖修正为无初速投射物提供速度，从而使其能向左或其他方向跃迁。</li><li>射击方向和跃迁方向相反，需要格外注意。</li><li>最后的一分为二可以用任意一分为多代替。</li><li>可以去掉条件要求(法术)，但需要将伤害增强更换为更高伤害的嗜血或沉重一击以一击秒杀鹿。而且如果没有无限法术，这样做的话全知之眼的次数将会消耗 2 次。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-157",
    "name": "跃迁配置 · 相位+全知+交换鹿 #2",
    "subtitle": "Wiki 公式 · 二重施法 ×2 + 条件 - 间隔 + 归零 + 黑洞 + …",
    "category": "跃迁",
    "difficulty": 5,
    "difficultyLabel": "终局",
    "tags": [
      "Wiki公式",
      "跃迁配置",
      "相位+全知+交换鹿",
      "变体 #2"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：跃迁配置/超传配置",
      "相位+全知+交换鹿",
      "相位+全知+交换鹿",
      "跃迁配置",
      "相位+全知+交换鹿"
    ],
    "capacity": 21,
    "wand": {
      "name": "跃迁配置 · 相位+全知+交换鹿 #2",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_2",
      "IF_HALF",
      "NOLLA",
      "BLACK_HOLE",
      "LASER_LUMINOUS_DRILL",
      "BURST_4",
      "ADD_DEATH_TRIGGER",
      "LINE_ARC",
      "X_RAY",
      "BURST_2",
      "BLOODLUST",
      "SWAPPER_PROJECTILE",
      "EXPLODING_DEER",
      "IF_END",
      "DIVIDE_4",
      "DIVIDE_4",
      "DIVIDE_4",
      "DIVIDE_2",
      "DIVIDE_2",
      "PHASING_ARC",
      "RESET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：跃迁配置/超传配置",
      "section": "相位+全知+交换鹿"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：跃迁配置/超传配置 / 相位+全知+交换鹿。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>这个配置的实用性也不特别强。跃迁速度很快，等待时间约 1.1 秒，有几十像素的误差。</li><li>这个配置主要是展现了另一种为无初速投射物提供速度的思路：通过黑洞的引力。</li><li>射击方向和跃迁方向相反，需要格外注意。</li><li>零时可以去掉，那样射击方向和跃迁方向会变为相同，但误差会增加到一百多像素。</li><li>最后的一分为二可以用任意一分为多代替。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-158",
    "name": "跃迁配置 · 相位+八角集束弹+交换鱼 #1",
    "subtitle": "Wiki 公式 · 四重施法 + 条件 - 间隔 + 追加失效触发 + 线性路径 + …",
    "category": "跃迁",
    "difficulty": 5,
    "difficultyLabel": "终局",
    "tags": [
      "Wiki公式",
      "跃迁配置",
      "相位+八角集束弹+交换鱼",
      "变体 #1"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：跃迁配置/超传配置",
      "相位+八角集束弹+交换鱼",
      "相位+八角集束弹+交换鱼",
      "跃迁配置",
      "相位+八角集束弹+交换鱼"
    ],
    "capacity": 18,
    "wand": {
      "name": "跃迁配置 · 相位+八角集束弹+交换鱼 #1",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_4",
      "IF_HALF",
      "ADD_DEATH_TRIGGER",
      "LINE_ARC",
      "ROCKET_OCTAGON",
      "SLOW_BULLET",
      "BURST_2",
      "DAMAGE",
      "SWAPPER_PROJECTILE",
      "FISH",
      "ADD_TIMER",
      "IF_END",
      "DIVIDE_10",
      "DIVIDE_4",
      "ADD_TRIGGER",
      "PHASING_ARC",
      "LIGHT_SHOT",
      "RESET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：跃迁配置/超传配置",
      "section": "相位+八角集束弹+交换鱼"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：跃迁配置/超传配置 / 相位+八角集束弹+交换鱼。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>由 Yayayakumo 制作的高精度配置，甚至考虑了魔杖长度的影响。等待时间约 3 秒，考虑了魔杖长度的影响后误差也只有几像素。使用时需远离墙壁，也不能在液体中或具有潮湿环境修正的地方使用，否则跃迁距离会不足。</li><li>这个配置展现了一种思路：用八角形集束魔弹和投射物的速度属性来计时，并以投射物本身的速度弥补相位的误差。</li><li>能量球可以替换为泡泡火花。</li><li>追加定时触发和追加触发可以更换为任意种类的追加触发类法术。</li><li>由于八角形集束魔弹的存在，跃迁后有概率会对自己造成 和 伤害，还有概率点燃自己，最好有 以上的血量再使用。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-159",
    "name": "跃迁配置 · 相位+八角集束弹+交换鱼 #2",
    "subtitle": "Wiki 公式 · 四重施法 + 条件 - 间隔 + 逐渐减速 + 线性路径 + …",
    "category": "跃迁",
    "difficulty": 5,
    "difficultyLabel": "终局",
    "tags": [
      "Wiki公式",
      "跃迁配置",
      "相位+八角集束弹+交换鱼",
      "变体 #2"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：跃迁配置/超传配置",
      "相位+八角集束弹+交换鱼",
      "相位+八角集束弹+交换鱼",
      "跃迁配置",
      "相位+八角集束弹+交换鱼"
    ],
    "capacity": 20,
    "wand": {
      "name": "跃迁配置 · 相位+八角集束弹+交换鱼 #2",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_4",
      "IF_HALF",
      "DECELERATING_SHOT",
      "LINE_ARC",
      "ROCKET_OCTAGON",
      "BLACK_HOLE_DEATH_TRIGGER",
      "BURST_2",
      "DAMAGE",
      "SWAPPER_PROJECTILE",
      "FISH",
      "IF_END",
      "DIVIDE_10",
      "DIVIDE_4",
      "DIVIDE_4",
      "DIVIDE_2",
      "ADD_TRIGGER",
      "IF_HP",
      "PHASING_ARC",
      "LIGHT_SHOT",
      "RESET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：跃迁配置/超传配置",
      "section": "相位+八角集束弹+交换鱼"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：跃迁配置/超传配置 / 相位+八角集束弹+交换鱼。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>由 机・丹尼尔・奥利瓦 制作的配置。在血量高于 25% 时使用，等待时间约 0.5 秒，误差约 160 像素。这个配置使用了失效触发黑洞，可以无视墙壁和液体环境，但不能在具有潮湿环境修正的地方使用。</li><li>追加触发可以更换为任意种类的追加触发类法术。</li><li>由于八角形集束魔弹的存在，跃迁后有概率会对自己造成 和 伤害，最好有 以上的血量再使用。</li><li>（由 Yayayakumo 制作）</li><li>碟状投射物可以被弹性能量球 或 弹跳绿豆替换</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-160",
    "name": "跃迁配置 · 相位+量子分割+交换鱼",
    "subtitle": "Wiki 公式 · 三重施法 + 追加失效触发 + 量子纠缠 + 线性路径 + …",
    "category": "跃迁",
    "difficulty": 5,
    "difficultyLabel": "终局",
    "tags": [
      "Wiki公式",
      "跃迁配置",
      "相位+量子分割+交换鱼"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：跃迁配置/超传配置",
      "相位+量子分割+交换鱼",
      "相位+量子分割+交换鱼",
      "跃迁配置",
      "相位+量子分割+交换鱼"
    ],
    "capacity": 17,
    "wand": {
      "name": "跃迁配置 · 相位+量子分割+交换鱼",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_3",
      "ADD_DEATH_TRIGGER",
      "QUANTUM_SPLIT",
      "LINE_ARC",
      "LASER_EMITTER",
      "BURST_2",
      "DAMAGE",
      "SWAPPER_PROJECTILE",
      "FISH",
      "DIVIDE_10",
      "DIVIDE_4",
      "DIVIDE_4",
      "ADD_TRIGGER",
      "IF_HP",
      "PHASING_ARC",
      "SPEED",
      "RESET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：跃迁配置/超传配置",
      "section": "相位+量子分割+交换鱼"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：跃迁配置/超传配置 / 相位+量子分割+交换鱼。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>在血量高于 25% 时使用。等待时间约 2 秒， 0 误差（不考虑魔杖长度的影响）。</li><li>这个配置展现了一种思路：通过量子分割和特定存在时间的投射物来计时。</li><li>电浆束可以更换为电浆束十字或螺旋魔弹，但不能是电浆切割器。</li><li>追加触发可以更换为任意种类的追加触发类法术。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-161",
    "name": "跃迁配置 · 相位+红表+交换鱼",
    "subtitle": "Wiki 公式 · 四重施法 + 线性路径 + 延迟施法 + 伤害增强 + …",
    "category": "跃迁",
    "difficulty": 4,
    "difficultyLabel": "高难",
    "tags": [
      "Wiki公式",
      "跃迁配置",
      "相位+红表+交换鱼"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：跃迁配置/超传配置",
      "相位+红表+交换鱼",
      "相位+红表+交换鱼",
      "跃迁配置",
      "相位+红表+交换鱼"
    ],
    "capacity": 13,
    "wand": {
      "name": "跃迁配置 · 相位+红表+交换鱼",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_4",
      "LINE_ARC",
      "DELAYED_SPELL",
      "DAMAGE",
      "SWAPPER_PROJECTILE",
      "FISH",
      "POWERDIGGER",
      "DIVIDE_10",
      "ADD_TRIGGER",
      "IF_HP",
      "PHASING_ARC",
      "LIFETIME_DOWN",
      "RESET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：跃迁配置/超传配置",
      "section": "相位+红表+交换鱼"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：跃迁配置/超传配置 / 相位+红表+交换鱼。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>配凑得非常巧妙的配置。在血量高于 25% 时使用。等待时间约 13 秒， 0 误差（不考虑魔杖长度的影响）。</li><li>这个配置展现了一种思路：通过控制投射物的存在时间来计时。</li><li>延迟施法可以替换为追加失效触发+电浆束（电浆束十字或螺旋魔弹亦可，但不能是电浆切割器）+二重施法，并去掉挖掘爆破。</li><li>挖掘爆破只是为了占用 1 次抽取，你可以把它替换为水 (法术)、全知之眼等不能击中生物的法术。如果使用能击中生物的法术，需要把伤害增强换成轻盈一击等减少伤害的修正以确保不秒杀鱼。</li><li>追加触发可以更换为任意种类的追加触发类法术。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-162",
    "name": "跃迁配置 · 相位+置换术+交换鱼",
    "subtitle": "Wiki 公式 · 四重施法 + 定时光剑 + 追加失效触发 + 电浆束 + …",
    "category": "跃迁",
    "difficulty": 5,
    "difficultyLabel": "终局",
    "tags": [
      "Wiki公式",
      "跃迁配置",
      "相位+置换术+交换鱼"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：跃迁配置/超传配置",
      "相位+置换术+交换鱼",
      "相位+置换术+交换鱼",
      "跃迁配置",
      "相位+置换术+交换鱼"
    ],
    "capacity": 19,
    "wand": {
      "name": "跃迁配置 · 相位+置换术+交换鱼",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_4",
      "LASER_LUMINOUS_DRILL",
      "ADD_DEATH_TRIGGER",
      "LASER_EMITTER",
      "ALL_ACID",
      "LINE_ARC",
      "BLACK_HOLE_DEATH_TRIGGER",
      "BURST_2",
      "DAMAGE",
      "SWAPPER_PROJECTILE",
      "FISH",
      "DIVIDE_10",
      "DIVIDE_4",
      "DIVIDE_4",
      "ADD_TRIGGER",
      "IF_HP",
      "PHASING_ARC",
      "SPEED",
      "RESET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：跃迁配置/超传配置",
      "section": "相位+置换术+交换鱼"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：跃迁配置/超传配置 / 相位+置换术+交换鱼。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>这个配置并不实用。在血量高于 25% 时使用。等待时间约 1.7 秒， 0 误差（不考虑魔杖长度的影响）。</li><li>这个配置更多是展现一种思路：通过在正确时间点触发出置换术类法术或引爆器来计时。</li><li>失效触发黑洞可以更换为追加失效触发+无重力投射物。</li><li>电浆束可以更换为电浆束十字或酒雾。</li><li>追加触发可以更换为任意种类的追加触发类法术。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-163",
    "name": "跃迁配置 · 相位+阵型+相位抓取",
    "subtitle": "Wiki 公式 · 四重施法 + 一分为十 + 一分为四 ×2 + 追加触发 + …",
    "category": "跃迁",
    "difficulty": 5,
    "difficultyLabel": "终局",
    "tags": [
      "Wiki公式",
      "跃迁配置",
      "相位+阵型+相位抓取"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：跃迁配置/超传配置",
      "相位+阵型+相位抓取",
      "相位+阵型+相位抓取",
      "跃迁配置",
      "相位+阵型+相位抓取"
    ],
    "capacity": 26,
    "wand": {
      "name": "跃迁配置 · 相位+阵型+相位抓取",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_4",
      "DIVIDE_10",
      "DIVIDE_4",
      "DIVIDE_4",
      "ADD_TRIGGER",
      "IF_HP",
      "PHASING_ARC",
      "LIGHT_SHOT",
      "DECELERATING_SHOT",
      "LINE_ARC",
      "IF_END",
      "BLOOD_MAGIC",
      "TELEPORT_PROJECTILE_CLOSER",
      "LASER_LUMINOUS_DRILL",
      "LIFETIME",
      "LIFETIME",
      "HOMING_SHOOTER",
      "PIERCING_SHOT",
      "BUBBLESHOT_TRIGGER",
      "COLOUR_RAINBOW",
      "VACUUM_ENTITIES",
      "MATTER_EATER",
      "SLOW_BULLET_TIMER",
      "I_SHAPE",
      "PIERCING_SHOT",
      "RESET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：跃迁配置/超传配置",
      "section": "相位+阵型+相位抓取"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：跃迁配置/超传配置 / 相位+阵型+相位抓取。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>最早的跃迁配置，由 Kaliuresis 制作。如今它基本没有实用性。</li><li>这个配置诞生时还没有内在施法和行星环绕这样能方便地把抓取魔弹送回来的方法，于是 Kaliuresis 巧妙地利用阵型让抓取魔弹原路返回。</li><li>其设计以今日之眼光看来有诸多可改进之处，其中的彩虹闪光更是纯粹为了美观。但考虑到这是首个跃迁配置， wiki 编者选择不作任何改动。</li><li>注意，由于定时触发内要使用多重,所以多重是强制性的。即使是自带多施放数的魔杖，仍然需要这一点。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-164",
    "name": "跃迁配置 · NG+ 相位+拉帕+交换鹿 #1",
    "subtitle": "Wiki 公式 · 三重施法 + 追加失效触发 + 轨迹拉帕 + 线性路径 + …",
    "category": "跃迁",
    "difficulty": 4,
    "difficultyLabel": "高难",
    "tags": [
      "Wiki公式",
      "跃迁配置",
      "NG+ 相位+拉帕+交换鹿",
      "变体 #1"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：跃迁配置/超传配置",
      "NG+ 相位+拉帕+交换鹿",
      "NG+ 相位+拉帕+交换鹿",
      "跃迁配置",
      "NG+ 相位+拉帕+交换鹿"
    ],
    "capacity": 16,
    "wand": {
      "name": "跃迁配置 · NG+ 相位+拉帕+交换鹿 #1",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_3",
      "ADD_DEATH_TRIGGER",
      "LARPA_CHAOS_2",
      "LINE_ARC",
      "MEGALASER",
      "BURST_2",
      "DAMAGE",
      "SWAPPER_PROJECTILE",
      "EXPLODING_DEER",
      "DIVIDE_3",
      "DIVIDE_3",
      "DIVIDE_4",
      "DIVIDE_2",
      "ADD_TRIGGER",
      "PHASING_ARC",
      "RESET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：跃迁配置/超传配置",
      "section": "NG+ 相位+拉帕+交换鹿"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：跃迁配置/超传配置 / NG+ 相位+拉帕+交换鹿。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>等待时间约 3.3 秒，误差 -64 像素（不考虑魔杖长度的影响）。</li><li>强烈汇聚之光可以更换为能量球、泡泡火花等无重力投射物（但最好不要使用电浆束，电浆束的复制品可能会提前击杀鹿），也可以连带着前面的追加失效触发一起换成失效触发黑洞。</li><li>追加触发可以更换为任意种类的追加触发类法术。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-165",
    "name": "跃迁配置 · NG+ 相位+拉帕+交换鹿 #2",
    "subtitle": "Wiki 公式 · 三重施法 + 追加失效触发 + 混沌拉帕 + 线性路径 + …",
    "category": "跃迁",
    "difficulty": 4,
    "difficultyLabel": "高难",
    "tags": [
      "Wiki公式",
      "跃迁配置",
      "NG+ 相位+拉帕+交换鹿",
      "变体 #2"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：跃迁配置/超传配置",
      "NG+ 相位+拉帕+交换鹿",
      "NG+ 相位+拉帕+交换鹿",
      "跃迁配置",
      "NG+ 相位+拉帕+交换鹿"
    ],
    "capacity": 15,
    "wand": {
      "name": "跃迁配置 · NG+ 相位+拉帕+交换鹿 #2",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_3",
      "ADD_DEATH_TRIGGER",
      "LARPA_CHAOS",
      "LINE_ARC",
      "MEGALASER",
      "BURST_2",
      "DAMAGE",
      "SWAPPER_PROJECTILE",
      "EXPLODING_DEER",
      "DIVIDE_3",
      "DIVIDE_4",
      "DIVIDE_4",
      "ADD_TRIGGER",
      "PHASING_ARC",
      "RESET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：跃迁配置/超传配置",
      "section": "NG+ 相位+拉帕+交换鹿"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：跃迁配置/超传配置 / NG+ 相位+拉帕+交换鹿。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>等待时间约 5 秒，误差 160 像素（不考虑魔杖长度的影响）。</li><li>混沌拉帕可以替换为向上拉帕或向下拉帕。</li><li>强烈汇聚之光可以更换为能量球、泡泡火花、电浆束等无重力投射物，也可以连带着前面的追加失效触发一起换成失效触发黑洞。</li><li>追加触发可以更换为任意种类的追加触发类法术。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-166",
    "name": "跃迁配置 · NG+ 相位+定时能量球+内在施法抓取",
    "subtitle": "Wiki 公式 · 四重施法 + 线性路径 + 投射物能量盾 + 定时能量球 + …",
    "category": "跃迁",
    "difficulty": 4,
    "difficultyLabel": "高难",
    "tags": [
      "Wiki公式",
      "跃迁配置",
      "NG+ 相位+定时能量球+内在施法抓"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：跃迁配置/超传配置",
      "NG+ 相位+定时能量球+内在施法抓取",
      "NG+ 相位+定时能量球+内在施法抓取",
      "跃迁配置",
      "NG+ 相位+定时能量球+内在施法抓取"
    ],
    "capacity": 14,
    "wand": {
      "name": "跃迁配置 · NG+ 相位+定时能量球+内在施法抓取",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_4",
      "LINE_ARC",
      "ENERGY_SHIELD_SHOT",
      "SLOW_BULLET_TIMER",
      "CASTER_CAST",
      "TELEPORT_PROJECTILE_CLOSER",
      "DIVIDE_3",
      "DIVIDE_3",
      "DIVIDE_4",
      "DIVIDE_2",
      "ADD_TRIGGER",
      "PHASING_ARC",
      "SPEED",
      "RESET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：跃迁配置/超传配置",
      "section": "NG+ 相位+定时能量球+内在施法抓取"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：跃迁配置/超传配置 / NG+ 相位+定时能量球+内在施法抓取。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>等待时间约 1.8 秒，误差 -64 像素（不考虑魔杖长度的影响）。</li><li>投射物能量盾主要用于限制能量球的最大存在时间，阻止它在虚空中一直飞行。它可以更换为物质吞噬者。</li><li>追加触发可以更换为任意种类的追加触发类法术。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-167",
    "name": "跃迁配置 · NG+ 速度触手+内在施法抓取 #1",
    "subtitle": "Wiki 公式 · 线性路径 + 归零 + 失效触发黑洞 + 三重施法 + …",
    "category": "跃迁",
    "difficulty": 4,
    "difficultyLabel": "高难",
    "tags": [
      "Wiki公式",
      "跃迁配置",
      "NG+ 速度触手+内在施法抓取",
      "变体 #1"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：跃迁配置/超传配置",
      "NG+ 速度触手+内在施法抓取",
      "NG+ 速度触手+内在施法抓取",
      "跃迁配置",
      "NG+ 速度触手+内在施法抓取"
    ],
    "capacity": 14,
    "wand": {
      "name": "跃迁配置 · NG+ 速度触手+内在施法抓取 #1",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "LINE_ARC",
      "NOLLA",
      "BLACK_HOLE_DEATH_TRIGGER",
      "BURST_3",
      "DECELERATING_SHOT",
      "DECELERATING_SHOT",
      "TENTACLE_TIMER",
      "CASTER_CAST",
      "TELEPORT_PROJECTILE_CLOSER",
      "DIVIDE_4",
      "DIVIDE_10",
      "DIVIDE_10",
      "FLY_DOWNWARDS",
      "RESET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：跃迁配置/超传配置",
      "section": "NG+ 速度触手+内在施法抓取"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：跃迁配置/超传配置 / NG+ 速度触手+内在施法抓取。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>快速且可靠的配置，等待时间约 0.4 秒，误差 86 像素（魔杖长度无影响）。</li><li>零时用于减少等待时间，可不使用。如果按照下面这条把失效触发黑洞替换为了别的东西，那么最好不要去掉零时，以免出现撞墙或速度过慢的问题。</li><li>失效触发黑洞可以替换为追加失效触发+无重力投射物，但这个无重力投射物不能是强烈汇聚之光，且替换后不能在墙内使用。也可以连带着三重施法替换为延迟施法，替换后同样不能在墙内使用。</li><li>延时下坠可以替换为延时上冲。</li><li>如果没有无限法术，第一个一分为十的次数将会消耗 1 次而第二个一分为十的次数将会消耗 4 次。这种情况下一分为四和第一个一分为十的顺序不能调换，否则第二个一分为十的次数会不够。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-168",
    "name": "跃迁配置 · NG+ 速度触手+内在施法抓取 #2",
    "subtitle": "Wiki 公式 · 线性路径 + 归零 + 失效触发黑洞 + 四重施法 + …",
    "category": "跃迁",
    "difficulty": 4,
    "difficultyLabel": "高难",
    "tags": [
      "Wiki公式",
      "跃迁配置",
      "NG+ 速度触手+内在施法抓取",
      "变体 #2"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：跃迁配置/超传配置",
      "NG+ 速度触手+内在施法抓取",
      "NG+ 速度触手+内在施法抓取",
      "跃迁配置",
      "NG+ 速度触手+内在施法抓取"
    ],
    "capacity": 15,
    "wand": {
      "name": "跃迁配置 · NG+ 速度触手+内在施法抓取 #2",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "LINE_ARC",
      "NOLLA",
      "BLACK_HOLE_DEATH_TRIGGER",
      "BURST_4",
      "ADD_TRIGGER",
      "DECELERATING_SHOT",
      "BLOOD_MAGIC",
      "TENTACLE_TIMER",
      "CASTER_CAST",
      "TELEPORT_PROJECTILE_CLOSER",
      "DIVIDE_4",
      "DIVIDE_10",
      "DIVIDE_10",
      "FLY_DOWNWARDS",
      "RESET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：跃迁配置/超传配置",
      "section": "NG+ 速度触手+内在施法抓取"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：跃迁配置/超传配置 / NG+ 速度触手+内在施法抓取。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>上面这个配方在只有 1 个逐渐减速时的替代方案，注意同时还需要把前面的三重施法换成四重施法。</li><li>追加触发可以更换为任意种类的追加触发类法术。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-169",
    "name": "跃迁配置 · NG+ 速度触手+内在施法抓取 #3",
    "subtitle": "Wiki 公式 · 线性路径 + 归零 + 失效触发黑洞 + 三重施法 + …",
    "category": "跃迁",
    "difficulty": 5,
    "difficultyLabel": "终局",
    "tags": [
      "Wiki公式",
      "跃迁配置",
      "NG+ 速度触手+内在施法抓取",
      "变体 #3"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：跃迁配置/超传配置",
      "NG+ 速度触手+内在施法抓取",
      "NG+ 速度触手+内在施法抓取",
      "跃迁配置",
      "NG+ 速度触手+内在施法抓取"
    ],
    "capacity": 17,
    "wand": {
      "name": "跃迁配置 · NG+ 速度触手+内在施法抓取 #3",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "LINE_ARC",
      "NOLLA",
      "BLACK_HOLE_DEATH_TRIGGER",
      "BURST_3",
      "LIGHT_SHOT",
      "LIGHT_SHOT",
      "TENTACLE_TIMER",
      "CASTER_CAST",
      "TELEPORT_PROJECTILE_CLOSER",
      "DIVIDE_2",
      "ACCELERATING_SHOT",
      "DIVIDE_3",
      "DIVIDE_4",
      "DIVIDE_4",
      "ADD_TRIGGER",
      "FLY_DOWNWARDS",
      "RESET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：跃迁配置/超传配置",
      "section": "NG+ 速度触手+内在施法抓取"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：跃迁配置/超传配置 / NG+ 速度触手+内在施法抓取。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>同样快速且可靠的配置，等待时间约 0.4 秒，误差 34 像素（魔杖长度无影响）。这个配置很容易从 NG 配置中的第 2 个修改得到。</li><li>零时用于减少等待时间，可不使用。如果按照下面这条把失效触发黑洞替换为了别的东西，那么最好不要去掉零时，以免出现撞墙或速度过慢的问题。</li><li>失效触发黑洞可以替换为追加失效触发+无重力投射物，但这个无重力投射物不能是强烈汇聚之光，且替换后不能在墙内使用。也可以连带着三重施法替换为延迟施法，替换后同样不能在墙内使用。</li><li>可以把其中 1 个轻盈一击替换为 2 个加速。速度修正的顺序很重要，尤其这里巧妙地利用了丢弃移位丢弃了多余的修正本体，所以一分为二+逐渐加速必须放在后面。</li><li>延时下坠可以替换为延时上冲。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-170",
    "name": "跃迁配置 · NG+ 速度触手+内在施法抓取，超精准 #1",
    "subtitle": "Wiki 公式 · 线性路径 + 归零 + 失效触发黑洞 + 八重施法 + …",
    "category": "跃迁",
    "difficulty": 5,
    "difficultyLabel": "终局",
    "tags": [
      "Wiki公式",
      "跃迁配置",
      "NG+ 速度触手+内在施法抓取，超精",
      "变体 #1"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：跃迁配置/超传配置",
      "NG+ 速度触手+内在施法抓取，超精准",
      "NG+ 速度触手+内在施法抓取，超精准",
      "跃迁配置",
      "NG+ 速度触手+内在施法抓取，超精准"
    ],
    "capacity": 19,
    "wand": {
      "name": "跃迁配置 · NG+ 速度触手+内在施法抓取，超精准 #1",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "LINE_ARC",
      "NOLLA",
      "BLACK_HOLE_DEATH_TRIGGER",
      "BURST_8",
      "TENTACLE_TIMER",
      "CASTER_CAST",
      "TELEPORT_PROJECTILE_CLOSER",
      "DIVIDE_3",
      "ADD_TRIGGER",
      "PHASING_ARC",
      "ADD_TRIGGER",
      "ADD_TIMER",
      "DIVIDE_4",
      "DIVIDE_4",
      "DIVIDE_4",
      "ADD_DEATH_TRIGGER",
      "FLY_DOWNWARDS",
      "DIVIDE_2",
      "RESET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：跃迁配置/超传配置",
      "section": "NG+ 速度触手+内在施法抓取，超精准"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：跃迁配置/超传配置 / NG+ 速度触手+内在施法抓取，超精准。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>快速且可靠的配置，等待时间约 0.4 秒，误差 1 像素（魔杖长度无影响），为本页面中误差最小的 NG+ 跃迁配置。由于相位弧度延长了存在时间，使用后触手还会在玩家身上存在约 6 秒，这可能会推开周围的一些东西。</li><li>零时用于减少等待时间，可不使用。如果按照下面这条把失效触发黑洞替换为了别的东西，那么最好不要去掉零时，以免出现撞墙或速度过慢的问题。</li><li>失效触发黑洞可以替换为追加失效触发+无重力投射物，但这个无重力投射物不能是强烈汇聚之光，且替换后不能在墙内使用。</li><li>追加触发、追加定时触发和追加失效触发可以更换为任意种类的追加触发类法术。</li><li>最后的一分为二可以用任意一分为多代替。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-171",
    "name": "跃迁配置 · NG+ 速度触手+内在施法抓取，超精准 #2",
    "subtitle": "Wiki 公式 · 线性路径 + 归零 + 失效触发黑洞 + 四重施法 + …",
    "category": "跃迁",
    "difficulty": 5,
    "difficultyLabel": "终局",
    "tags": [
      "Wiki公式",
      "跃迁配置",
      "NG+ 速度触手+内在施法抓取，超精",
      "变体 #2"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：跃迁配置/超传配置",
      "NG+ 速度触手+内在施法抓取，超精准",
      "NG+ 速度触手+内在施法抓取，超精准",
      "跃迁配置",
      "NG+ 速度触手+内在施法抓取，超精准"
    ],
    "capacity": 18,
    "wand": {
      "name": "跃迁配置 · NG+ 速度触手+内在施法抓取，超精准 #2",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "LINE_ARC",
      "NOLLA",
      "BLACK_HOLE_DEATH_TRIGGER",
      "BURST_4",
      "TENTACLE_TIMER",
      "CASTER_CAST",
      "TELEPORT_PROJECTILE_CLOSER",
      "DIVIDE_3",
      "ADD_TRIGGER",
      "PHASING_ARC",
      "DIVIDE_3",
      "ADD_TIMER",
      "TAU",
      "DIVIDE_4",
      "DIVIDE_4",
      "DIVIDE_3",
      "FLY_DOWNWARDS",
      "RESET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：跃迁配置/超传配置",
      "section": "NG+ 速度触手+内在施法抓取，超精准"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：跃迁配置/超传配置 / NG+ 速度触手+内在施法抓取，超精准。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>上面那个配置的另一种配法，使用陶节约了 1 个格子和 1 个追加触发，并且免去了八重施法。</li><li>最后的一分为三可以用一分为四代替。</li><li>（由 机・丹尼尔・奥利瓦 制作）</li><li>此配方无法直接与 魔杖刷新 结合使用。必须拥有无限法术。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-172",
    "name": "跃迁配置 · NG+ 相位+八角集束弹+交换鱼",
    "subtitle": "Wiki 公式 · 三重施法 + 追加失效触发 + 线性路径 + 八角集束弹 + …",
    "category": "跃迁",
    "difficulty": 5,
    "difficultyLabel": "终局",
    "tags": [
      "Wiki公式",
      "跃迁配置",
      "NG+ 相位+八角集束弹+交换鱼"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：跃迁配置/超传配置",
      "NG+ 相位+八角集束弹+交换鱼",
      "NG+ 相位+八角集束弹+交换鱼",
      "跃迁配置",
      "NG+ 相位+八角集束弹+交换鱼"
    ],
    "capacity": 19,
    "wand": {
      "name": "跃迁配置 · NG+ 相位+八角集束弹+交换鱼",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_3",
      "ADD_DEATH_TRIGGER",
      "LINE_ARC",
      "ROCKET_OCTAGON",
      "SLOW_BULLET",
      "DAMAGE",
      "BURST_2",
      "SWAPPER_PROJECTILE",
      "FISH",
      "TAU",
      "DIVIDE_3",
      "DIVIDE_4",
      "DIVIDE_2",
      "ADD_TRIGGER",
      "ADD_TIMER",
      "IF_HP",
      "PHASING_ARC",
      "LIGHT_SHOT",
      "RESET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：跃迁配置/超传配置",
      "section": "NG+ 相位+八角集束弹+交换鱼"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：跃迁配置/超传配置 / NG+ 相位+八角集束弹+交换鱼。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>在血量高于 25% 时使用。等待时间约 3 秒，有一百多像素的误差。使用时需远离墙壁，也不能在液体中或具有潮湿环境修正的地方使用，否则跃迁距离会不足。</li><li>能量球可以替换为泡泡火花。</li><li>追加触发和追加定时触发可以更换为任意种类的追加触发类法术。</li><li>由于八角形集束魔弹的存在，跃迁后有概率会对自己造成 和 伤害并有概率点燃自己，最好有 以上的血量再使用。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-173",
    "name": "跃迁配置 · NG+ 相位+红表延迟施法+交换鱼",
    "subtitle": "Wiki 公式 · 四重施法 + 线性路径 + 延迟施法 + 伤害增强 + …",
    "category": "跃迁",
    "difficulty": 4,
    "difficultyLabel": "高难",
    "tags": [
      "Wiki公式",
      "跃迁配置",
      "NG+ 相位+红表延迟施法+交换鱼"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：跃迁配置/超传配置",
      "NG+ 相位+红表延迟施法+交换鱼",
      "NG+ 相位+红表延迟施法+交换鱼",
      "跃迁配置",
      "NG+ 相位+红表延迟施法+交换鱼"
    ],
    "capacity": 14,
    "wand": {
      "name": "跃迁配置 · NG+ 相位+红表延迟施法+交换鱼",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_4",
      "LINE_ARC",
      "DELAYED_SPELL",
      "DAMAGE",
      "SWAPPER_PROJECTILE",
      "FISH",
      "POWERDIGGER",
      "DIVIDE_4",
      "DIVIDE_4",
      "ADD_TIMER",
      "ADD_TRIGGER",
      "PHASING_ARC",
      "LIFETIME_DOWN",
      "RESET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：跃迁配置/超传配置",
      "section": "NG+ 相位+红表延迟施法+交换鱼"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：跃迁配置/超传配置 / NG+ 相位+红表延迟施法+交换鱼。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>等待时间约 13 秒，误差 8 像素（不考虑魔杖长度的影响）。</li><li>延迟施法可以替换为追加失效触发+电浆束（电浆束十字或螺旋魔弹亦可，但不能是电浆切割器）+二重施法，并去掉挖掘爆破。</li><li>挖掘爆破只是为了占用 1 次抽取，你可以把它替换为水 (法术)、全知之眼等不能击中生物的法术。如果使用能击中生物的法术，需要把伤害增强换成轻盈一击等减少伤害的修正以确保不秒杀鱼。</li><li>追加定时触发和追加触发可以更换为任意种类的追加触发类法术。</li><li>有回旋法术或弹跳法术时会影响跃迁距离，把延迟施法放在魔杖刷新后面并使用伽马复制它能规避这种影响，把延迟施法替换为追加失效触发+电浆束+二重施法的组合也可以规避。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-174",
    "name": "跃迁配置 · 闪电弹+交换鹿",
    "subtitle": "Wiki 公式 · 定时光剑 + 追加失效触发 + 线性路径 + 轻盈一击 + …",
    "category": "跃迁",
    "difficulty": 3,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "跃迁配置",
      "闪电弹+交换鹿"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：跃迁配置/超传配置",
      "闪电弹+交换鹿",
      "闪电弹+交换鹿",
      "跃迁配置",
      "闪电弹+交换鹿"
    ],
    "capacity": 10,
    "wand": {
      "name": "跃迁配置 · 闪电弹+交换鹿",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "LASER_LUMINOUS_DRILL",
      "ADD_DEATH_TRIGGER",
      "LINE_ARC",
      "LIGHT_SHOT",
      "LIFETIME",
      "LIGHTNING",
      "BURST_2",
      "DAMAGE",
      "SWAPPER_PROJECTILE",
      "EXPLODING_DEER"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：跃迁配置/超传配置",
      "section": "闪电弹+交换鹿"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：跃迁配置/超传配置 / 闪电弹+交换鹿。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>把上面这个配置包进定时光剑、远距离施放或定时火花弹等法术中，可以排除魔杖速度倍率的影响。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-175",
    "name": "跃迁配置 · 迅捷/多重之杖 的不准确廉价配置 #1",
    "subtitle": "Wiki 公式 · 四重施法 + 定时触手 + 内在施法 + 抓取魔弹 + …",
    "category": "跃迁",
    "difficulty": 3,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "跃迁配置",
      "迅捷/多重之杖 的不准确廉价配置",
      "变体 #1"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：跃迁配置/超传配置",
      "迅捷/多重之杖 的不准确廉价配置",
      "迅捷/多重之杖 的不准确廉价配置",
      "跃迁配置",
      "迅捷/多重之杖 的不准确廉价配置"
    ],
    "capacity": 9,
    "wand": {
      "name": "跃迁配置 · 迅捷/多重之杖 的不准确廉价配置 #1",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_4",
      "TENTACLE_TIMER",
      "CASTER_CAST",
      "TELEPORT_PROJECTILE_CLOSER",
      "DIVIDE_10",
      "DIVIDE_4",
      "ADD_TRIGGER",
      "IF_HP",
      "FLY_DOWNWARDS"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：跃迁配置/超传配置",
      "section": "迅捷/多重之杖 的不准确廉价配置"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：跃迁配置/超传配置 / 迅捷/多重之杖 的不准确廉价配置。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>利用了迅捷之杖自带的 1.25 速度倍率的 NG 廉价跃迁配置，由 shmameron 制作。这个配置无法通过线性弧或水平路径来校准，需要手动瞄准。等待时间约 0.4 秒，误差为 367 像素（魔杖长度无影响）。</li><li>追加触发可以更换为任意种类的追加触发类法术。</li><li>该配置利用了回绕，无法直接与魔杖刷新结合。如果没有无限法术，一分为十的次数将会消耗。</li><li>不能有激光瞄具、投射物加速、低后座力或回旋法术。如果有投射物吞噬扇面会影响向右跃迁。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-176",
    "name": "跃迁配置 · 迅捷/多重之杖 的不准确廉价配置 #2",
    "subtitle": "Wiki 公式 · 条件 - 间隔 + 定时触手 + 内在施法 + 抓取魔弹 + …",
    "category": "跃迁",
    "difficulty": 3,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "跃迁配置",
      "迅捷/多重之杖 的不准确廉价配置",
      "变体 #2"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：跃迁配置/超传配置",
      "迅捷/多重之杖 的不准确廉价配置",
      "迅捷/多重之杖 的不准确廉价配置",
      "跃迁配置",
      "迅捷/多重之杖 的不准确廉价配置"
    ],
    "capacity": 10,
    "wand": {
      "name": "跃迁配置 · 迅捷/多重之杖 的不准确廉价配置 #2",
      "shuffle": false,
      "spellsPerCast": 26,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "IF_HALF",
      "TENTACLE_TIMER",
      "CASTER_CAST",
      "TELEPORT_PROJECTILE_CLOSER",
      "IF_END",
      "DIVIDE_10",
      "ADD_TRIGGER",
      "FLY_DOWNWARDS",
      "FLY_DOWNWARDS",
      "RESET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：跃迁配置/超传配置",
      "section": "迅捷/多重之杖 的不准确廉价配置"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：跃迁配置/超传配置 / 迅捷/多重之杖 的不准确廉价配置。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>利用了多重之杖自带的 1.5 速度倍率的 NG 廉价跃迁配置，由 shmameron 制作。这个配置无法通过线性弧或水平路径来校准，需要手动瞄准。等待时间约 0.4 秒，误差为 367 像素（魔杖长度无影响）。</li><li>追加触发可以更换为任意种类的追加触发类法术。</li><li>如果有激光瞄具、投射物加速、低后座力或回旋法术，需要在定时触手前添加一个追加定时触发，或者使用伽马来复制定时触手。如果有投射物吞噬扇面会影响向右跃迁。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-177",
    "name": "跃迁配置 · NG+ 迅捷/多重之杖 的不准确廉价构筑 #1",
    "subtitle": "Wiki 公式 · 三重施法 + 沉重一击 + 定时触手 + 内在施法 + …",
    "category": "跃迁",
    "difficulty": 3,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "跃迁配置",
      "NG+ 迅捷/多重之杖 的不准确廉价",
      "变体 #1"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：跃迁配置/超传配置",
      "NG+ 迅捷/多重之杖 的不准确廉价构筑",
      "NG+ 迅捷/多重之杖 的不准确廉价构筑",
      "跃迁配置",
      "NG+ 迅捷/多重之杖 的不准确廉价构筑"
    ],
    "capacity": 9,
    "wand": {
      "name": "跃迁配置 · NG+ 迅捷/多重之杖 的不准确廉价构筑 #1",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_3",
      "HEAVY_SHOT",
      "TENTACLE_TIMER",
      "CASTER_CAST",
      "TELEPORT_PROJECTILE_CLOSER",
      "DIVIDE_3",
      "DIVIDE_10",
      "DIVIDE_10",
      "FLY_DOWNWARDS"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：跃迁配置/超传配置",
      "section": "NG+ 迅捷/多重之杖 的不准确廉价构筑"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：跃迁配置/超传配置 / NG+ 迅捷/多重之杖 的不准确廉价构筑。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>利用了迅捷之杖自带的 1.25 速度倍率的 NG 廉价跃迁配置，由 Ko0bEy 制作。这个配置无法通过线性弧或水平路径来校准，需要手动瞄准。等待时间约 0.4 秒，误差为 -334 像素（魔杖长度无影响）。</li><li>该配置利用了回绕，无法直接与魔杖刷新结合。如果没有无限法术，第一个一分为十的次数将会消耗 2 次，而第二个一分为十的次数将会消耗 4 次。这种情况下一分为三和第一个一分为十的顺序不能调换，否则第二个一分为十的次数会不够。</li><li>不能有激光瞄具、投射物加速、低后座力或回旋法术。如果有投射物吞噬扇面会影响向右跃迁。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-178",
    "name": "跃迁配置 · NG+ 迅捷/多重之杖 的不准确廉价构筑 #2",
    "subtitle": "Wiki 公式 · 易爆 + 定时触手 + 内在施法 + 抓取魔弹 + …",
    "category": "跃迁",
    "difficulty": 3,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "跃迁配置",
      "NG+ 迅捷/多重之杖 的不准确廉价",
      "变体 #2"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：跃迁配置/超传配置",
      "NG+ 迅捷/多重之杖 的不准确廉价构筑",
      "NG+ 迅捷/多重之杖 的不准确廉价构筑",
      "跃迁配置",
      "NG+ 迅捷/多重之杖 的不准确廉价构筑"
    ],
    "capacity": 9,
    "wand": {
      "name": "跃迁配置 · NG+ 迅捷/多重之杖 的不准确廉价构筑 #2",
      "shuffle": false,
      "spellsPerCast": 26,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "EXPLOSIVE_PROJECTILE",
      "TENTACLE_TIMER",
      "CASTER_CAST",
      "TELEPORT_PROJECTILE_CLOSER",
      "DIVIDE_10",
      "DIVIDE_4",
      "ADD_TRIGGER",
      "IF_HP",
      "FLY_DOWNWARDS"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：跃迁配置/超传配置",
      "section": "NG+ 迅捷/多重之杖 的不准确廉价构筑"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：跃迁配置/超传配置 / NG+ 迅捷/多重之杖 的不准确廉价构筑。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>利用了多重之杖自带的 1.5 速度倍率的 NG 廉价跃迁配置，由 Ko0bEy 制作。这个配置无法通过线性弧或水平路径来校准，需要手动瞄准。需在血量高于 25% 时使用，等待时间约 0.4 秒，误差为 -182 像素（魔杖长度无影响）。</li><li>该配置利用了回绕，无法直接与魔杖刷新结合。如果没有无限法术，一分为十的次数将会消耗。</li><li>追加触发可以更换为任意种类的追加触发类法术。</li><li>如果有激光瞄具、投射物加速、低后座力或回旋法术，需要在定时触手前添加一个追加定时触发，或者使用伽马来复制定时触手。如果有投射物吞噬扇面会影响向右跃迁。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-179",
    "name": "跃迁配置 · 无 追加触发 #1",
    "subtitle": "Wiki 公式 · 一分为二 + 一分为三 + 一分为四 + 相位 + …",
    "category": "跃迁",
    "difficulty": 3,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "跃迁配置",
      "无 追加触发",
      "变体 #1"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：跃迁配置/超传配置",
      "无 追加触发",
      "无 追加触发",
      "跃迁配置",
      "无 追加触发"
    ],
    "capacity": 9,
    "wand": {
      "name": "跃迁配置 · 无 追加触发 #1",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "DIVIDE_2",
      "DIVIDE_3",
      "DIVIDE_4",
      "PHASING_ARC",
      "LINE_ARC",
      "DELAYED_SPELL",
      "DAMAGE",
      "SWAPPER_PROJECTILE",
      "FISH"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：跃迁配置/超传配置",
      "section": "无 追加触发"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：跃迁配置/超传配置 / 无 追加触发。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>等待时间约 19 秒，在 NG 中有 -1624 像素的误差，在 NG+ 中则有 1448 像素的误差（不考虑魔杖长度）。</li><li>前两个一分为多可以更换为任意种类的一分为多法术。</li><li>如果没有无限法术，召唤鱼的次数将会消耗。</li><li>延迟施法可以替换为失效触发黑洞+二重施法，可以用字符法术复制失效触发黑洞。这样做也可以使 NG 中的误差减小到 -896~-532 像素，但相应地会增加 NG+ 中的误差。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-180",
    "name": "跃迁配置 · 无 追加触发 #2",
    "subtitle": "Wiki 公式 · 一分为二 + 一分为三 + 一分为四 + 相位 + …",
    "category": "跃迁",
    "difficulty": 4,
    "difficultyLabel": "高难",
    "tags": [
      "Wiki公式",
      "跃迁配置",
      "无 追加触发",
      "变体 #2"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：跃迁配置/超传配置",
      "无 追加触发",
      "无 追加触发",
      "跃迁配置",
      "无 追加触发"
    ],
    "capacity": 11,
    "wand": {
      "name": "跃迁配置 · 无 追加触发 #2",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "DIVIDE_2",
      "DIVIDE_3",
      "DIVIDE_4",
      "PHASING_ARC",
      "LINE_ARC",
      "BLACK_HOLE_DEATH_TRIGGER",
      "MINE_DEATH_TRIGGER",
      "BURST_2",
      "DAMAGE",
      "SWAPPER_PROJECTILE",
      "EXPLODING_DEER"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：跃迁配置/超传配置",
      "section": "无 追加触发"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：跃迁配置/超传配置 / 无 追加触发。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>考虑到无追加触发的情况下很多兼容交换鹿的方法都用不了，可以使用失效触发不稳晶体来兼容，但你有可能在跃迁后着火，建议提前浇水沾湿自己。</li><li>如果没有无限法术，失效触发不稳晶体和召唤鹿诱饵的次数将会消耗。失效触发黑洞的次数也会消耗，不过你可以用字符法术复制它。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-181",
    "name": "跃迁配置 · 无 相位 #1",
    "subtitle": "Wiki 公式 · 线性路径 + 逐渐加速 + 陶 + 一分为三 + …",
    "category": "跃迁",
    "difficulty": 3,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "跃迁配置",
      "无 相位",
      "变体 #1"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：跃迁配置/超传配置",
      "无 相位",
      "无 相位",
      "跃迁配置",
      "无 相位"
    ],
    "capacity": 10,
    "wand": {
      "name": "跃迁配置 · 无 相位 #1",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "LINE_ARC",
      "ACCELERATING_SHOT",
      "TAU",
      "DIVIDE_3",
      "ZERO_DAMAGE",
      "LONG_DISTANCE_CAST",
      "BURST_2",
      "DAMAGE",
      "SWAPPER_PROJECTILE",
      "FISH"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：跃迁配置/超传配置",
      "section": "无 相位"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：跃迁配置/超传配置 / 无 相位。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>等待时间约为 37 秒，在 NG 中有大约 1300 像素的误差，且有一定程度下坠。</li><li>如果没有无限法术，召唤鱼的次数将会消耗。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-182",
    "name": "跃迁配置 · 无 相位 #2",
    "subtitle": "Wiki 公式 · 线性路径 + 逐渐加速 + 陶 + 一分为三 + …",
    "category": "跃迁",
    "difficulty": 4,
    "difficultyLabel": "高难",
    "tags": [
      "Wiki公式",
      "跃迁配置",
      "无 相位",
      "变体 #2"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：跃迁配置/超传配置",
      "无 相位",
      "无 相位",
      "跃迁配置",
      "无 相位"
    ],
    "capacity": 11,
    "wand": {
      "name": "跃迁配置 · 无 相位 #2",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "LINE_ARC",
      "ACCELERATING_SHOT",
      "TAU",
      "DIVIDE_3",
      "ZERO_DAMAGE",
      "LONG_DISTANCE_CAST",
      "ADD_DEATH_TRIGGER",
      "EXPLODING_DEER",
      "BURST_2",
      "DAMAGE",
      "SWAPPER_PROJECTILE"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：跃迁配置/超传配置",
      "section": "无 相位"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：跃迁配置/超传配置 / 无 相位。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>上述配置的交换鹿版本，但你有可能在跃迁后着火，建议提前浇水沾湿自己。</li><li>该配置利用了回绕，无法直接与魔杖刷新结合。如果没有无限法术，召唤鹿诱饵的次数将会消耗 2 次。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-183",
    "name": "跃迁配置 · 相位轻盈+拉帕强烈汇聚之光+交换鹿 #1",
    "subtitle": "Wiki 公式 · 三重施法 + 追加失效触发 + 轨迹拉帕 + 线性路径 + …",
    "category": "跃迁",
    "difficulty": 5,
    "difficultyLabel": "终局",
    "tags": [
      "Wiki公式",
      "跃迁配置",
      "相位轻盈+拉帕强烈汇聚之光+交换鹿",
      "变体 #1"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：跃迁配置/超传配置",
      "相位轻盈+拉帕强烈汇聚之光+交换鹿",
      "相位轻盈+拉帕强烈汇聚之光+交换鹿",
      "跃迁配置",
      "相位轻盈+拉帕强烈汇聚之光+交换鹿"
    ],
    "capacity": 18,
    "wand": {
      "name": "跃迁配置 · 相位轻盈+拉帕强烈汇聚之光+交换鹿 #1",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_3",
      "ADD_DEATH_TRIGGER",
      "LARPA_CHAOS_2",
      "LINE_ARC",
      "MEGALASER",
      "BURST_2",
      "DAMAGE",
      "SWAPPER_PROJECTILE",
      "EXPLODING_DEER",
      "DIVIDE_10",
      "DIVIDE_10",
      "DIVIDE_4",
      "DIVIDE_2",
      "ADD_TRIGGER",
      "IF_HP",
      "PHASING_ARC",
      "LIGHT_SHOT",
      "RESET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：跃迁配置/超传配置",
      "section": "相位轻盈+拉帕强烈汇聚之光+交换鹿"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：跃迁配置/超传配置 / 相位轻盈+拉帕强烈汇聚之光+交换鹿。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>在血量高于 25% 时使用。等待时间约 3.3 秒，跃迁距离 10 个 NG 平行世界， 0 误差（不考虑魔杖长度的影响）。</li><li>只能使用强烈汇聚之光，不能替换为其他投射物。</li><li>追加触发可以更换为任意种类的追加触发类法术。</li><li>如果没有无限法术，第二个一分为十的次数将会消耗。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-184",
    "name": "跃迁配置 · 相位轻盈+拉帕强烈汇聚之光+交换鹿 #2",
    "subtitle": "Wiki 公式 · 四重施法 + 条件 - 间隔 + 追加失效触发 + 混沌拉帕 + …",
    "category": "跃迁",
    "difficulty": 5,
    "difficultyLabel": "终局",
    "tags": [
      "Wiki公式",
      "跃迁配置",
      "相位轻盈+拉帕强烈汇聚之光+交换鹿",
      "变体 #2"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：跃迁配置/超传配置",
      "相位轻盈+拉帕强烈汇聚之光+交换鹿",
      "相位轻盈+拉帕强烈汇聚之光+交换鹿",
      "跃迁配置",
      "相位轻盈+拉帕强烈汇聚之光+交换鹿"
    ],
    "capacity": 20,
    "wand": {
      "name": "跃迁配置 · 相位轻盈+拉帕强烈汇聚之光+交换鹿 #2",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_4",
      "IF_HALF",
      "ADD_DEATH_TRIGGER",
      "LARPA_CHAOS",
      "LINE_ARC",
      "MEGALASER",
      "BURST_2",
      "DAMAGE",
      "SWAPPER_PROJECTILE",
      "EXPLODING_DEER",
      "IF_END",
      "DIVIDE_10",
      "DIVIDE_4",
      "DIVIDE_3",
      "DIVIDE_2",
      "ADD_TRIGGER",
      "IF_HP",
      "PHASING_ARC",
      "LIGHT_SHOT",
      "RESET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：跃迁配置/超传配置",
      "section": "相位轻盈+拉帕强烈汇聚之光+交换鹿"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：跃迁配置/超传配置 / 相位轻盈+拉帕强烈汇聚之光+交换鹿。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>在血量高于 25% 时使用。等待时间约 6 秒，跃迁距离 9 个 NG 平行世界， 0 误差（不考虑魔杖长度的影响）。</li><li>混沌拉帕可以替换为向上拉帕或向下拉帕。</li><li>只能使用强烈汇聚之光，不能替换为其他投射物。</li><li>追加触发可以更换为任意种类的追加触发类法术。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-185",
    "name": "跃迁配置 · 相位轻盈逐渐减速+定时能量球+定时雾内在施法抓取",
    "subtitle": "Wiki 公式 · 阵型 - 五边形 + 条件 - 间隔 + 线性路径 + 投射物能量盾 + …",
    "category": "跃迁",
    "difficulty": 5,
    "difficultyLabel": "终局",
    "tags": [
      "Wiki公式",
      "跃迁配置",
      "相位轻盈逐渐减速+定时能量球+定时雾"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：跃迁配置/超传配置",
      "相位轻盈逐渐减速+定时能量球+定时雾内在施法抓取",
      "相位轻盈逐渐减速+定时能量球+定时雾内在施法抓取",
      "跃迁配置",
      "相位轻盈逐渐减速+定时能量球+定时雾内在施法抓取"
    ],
    "capacity": 21,
    "wand": {
      "name": "跃迁配置 · 相位轻盈逐渐减速+定时能量球+定时雾内在施法抓取",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "PENTAGRAM_SHAPE",
      "IF_HALF",
      "LINE_ARC",
      "ENERGY_SHIELD_SHOT",
      "SLOW_BULLET_TIMER",
      "ADD_TIMER",
      "MIST_SLIME",
      "CASTER_CAST",
      "TELEPORT_PROJECTILE_CLOSER",
      "POWERDIGGER",
      "IF_END",
      "DIVIDE_10",
      "DIVIDE_10",
      "DIVIDE_4",
      "DIVIDE_2",
      "ADD_TRIGGER",
      "IF_HP",
      "PHASING_ARC",
      "LIGHT_SHOT",
      "DECELERATING_SHOT",
      "RESET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：跃迁配置/超传配置",
      "section": "相位轻盈逐渐减速+定时能量球+定时雾内在施法抓取"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：跃迁配置/超传配置 / 相位轻盈逐渐减速+定时能量球+定时雾内在施法抓取。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>在血量高于 25% 时使用。等待时间约 2.1 秒，跃迁距离 10 个 NG 平行世界， 0 误差（不考虑魔杖长度的影响）。不能怼墙使用或在墙内使用。</li><li>阵型 - 五边形可替换为阵型 - 六边形，也可以替换为阵型 - 前后+四重施法。挖掘爆破只是为了提供一个投射物来配凑阵型角度，可以更换为火花弹、音符等提供单个投射物的法术。也可以把阵型换成四重施法并把挖掘爆破去掉，但这样射击方向与跃迁方向相反。</li><li>黏液雾可以更换为其他雾，如果使用酒雾要记得在再次跃迁前洗去身上的 状态以免影响瞄准。也可以更换为死亡十字或全知之眼等无初速无重力的法术。</li><li>追加触发可以更换为任意种类的追加触发类法术。</li><li>如果没有无限法术，第二个一分为十的次数将会消耗 2 次。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-186",
    "name": "跃迁配置 · 速度触手+内在施法抓取 #3",
    "subtitle": "Wiki 公式 · 线性路径 + 归零 + 失效触发黑洞 + 三重施法 + …",
    "category": "跃迁",
    "difficulty": 4,
    "difficultyLabel": "高难",
    "tags": [
      "Wiki公式",
      "跃迁配置",
      "速度触手+内在施法抓取",
      "变体 #3"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：跃迁配置/超传配置",
      "速度触手+内在施法抓取",
      "速度触手+内在施法抓取",
      "跃迁配置",
      "速度触手+内在施法抓取"
    ],
    "capacity": 13,
    "wand": {
      "name": "跃迁配置 · 速度触手+内在施法抓取 #3",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "LINE_ARC",
      "NOLLA",
      "BLACK_HOLE_DEATH_TRIGGER",
      "BURST_3",
      "TENTACLE_TIMER",
      "CASTER_CAST",
      "TELEPORT_PROJECTILE_CLOSER",
      "DIVIDE_10",
      "DIVIDE_3",
      "DIVIDE_2",
      "ADD_TRIGGER",
      "FLY_DOWNWARDS",
      "RESET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：跃迁配置/超传配置",
      "section": "速度触手+内在施法抓取"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：跃迁配置/超传配置 / 速度触手+内在施法抓取。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>快速且可靠的配置，等待时间约 0.4 秒，跃迁距离 15 个 NG 平行世界，误差 -2073 像素。</li><li>零时用于减少等待时间，可不使用。如果按照下面这条把失效触发黑洞替换为了别的东西，那么最好不要去掉零时，以免出现撞墙或速度过慢的问题。</li><li>失效触发黑洞可以替换为追加失效触发+无重力投射物，但这个无重力投射物不能是强烈汇聚之光，且替换后不能在墙内使用。也可以连带着三重施法替换为延迟施法，替换后同样不能在墙内使用。</li><li>追加触发可以更换为任意种类的追加触发类法术。</li><li>延时下坠可以替换为延时上冲。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-187",
    "name": "跃迁配置 · 速度触手+内在施法抓取 #4",
    "subtitle": "Wiki 公式 · 线性路径 + 归零 + 延迟施法 + 定时触手 + …",
    "category": "跃迁",
    "difficulty": 3,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "跃迁配置",
      "速度触手+内在施法抓取",
      "变体 #4"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：跃迁配置/超传配置",
      "速度触手+内在施法抓取",
      "速度触手+内在施法抓取",
      "跃迁配置",
      "速度触手+内在施法抓取"
    ],
    "capacity": 10,
    "wand": {
      "name": "跃迁配置 · 速度触手+内在施法抓取 #4",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "LINE_ARC",
      "NOLLA",
      "DELAYED_SPELL",
      "TENTACLE_TIMER",
      "CASTER_CAST",
      "TELEPORT_PROJECTILE_CLOSER",
      "DIVIDE_4",
      "DIVIDE_10",
      "DIVIDE_10",
      "FLY_DOWNWARDS"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：跃迁配置/超传配置",
      "section": "速度触手+内在施法抓取"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：跃迁配置/超传配置 / 速度触手+内在施法抓取。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>上述配置的低配版本，由 Ko0bEy 制作。</li><li>该配置利用了回绕，无法直接与魔杖刷新结合。如果没有无限法术，第一个一分为十的次数将会消耗 2 次而第二个一分为十的次数将会消耗 5 次。</li><li>不能有激光瞄具、投射物加速、低后座力或回旋法术。如果有投射物吞噬扇面会影响向右跃迁。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-188",
    "name": "跃迁配置 · 速度触手+内在施法抓取 从出生点到奶酪月 #1",
    "subtitle": "Wiki 公式 · 线性路径 + 归零 + 失效触发黑洞 + 三重施法 + …",
    "category": "跃迁",
    "difficulty": 4,
    "difficultyLabel": "高难",
    "tags": [
      "Wiki公式",
      "跃迁配置",
      "速度触手+内在施法抓取 从出生点到奶",
      "变体 #1"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：跃迁配置/超传配置",
      "速度触手+内在施法抓取 从出生点到奶酪月",
      "速度触手+内在施法抓取 从出生点到奶酪月",
      "跃迁配置",
      "速度触手+内在施法抓取 从出生点到奶酪月"
    ],
    "capacity": 14,
    "wand": {
      "name": "跃迁配置 · 速度触手+内在施法抓取 从出生点到奶酪月 #1",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "LINE_ARC",
      "NOLLA",
      "BLACK_HOLE_DEATH_TRIGGER",
      "BURST_3",
      "LIGHT_SHOT",
      "HEAVY_SHOT",
      "TENTACLE_TIMER",
      "CASTER_CAST",
      "TELEPORT_PROJECTILE_CLOSER",
      "DIVIDE_4",
      "DIVIDE_10",
      "DIVIDE_10",
      "FLY_DOWNWARDS",
      "RESET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：跃迁配置/超传配置",
      "section": "速度触手+内在施法抓取 从出生点到奶酪月"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：跃迁配置/超传配置 / 速度触手+内在施法抓取 从出生点到奶酪月。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>快速且可靠的配置，等待时间约 0.4 秒，在出生点朝上射击能跃迁到奶酪月上方。预留了一定距离，防止奶酪月上继承有新日时直接传到新日中。</li><li>零时用于减少等待时间，可不使用。如果按照下面这条把失效触发黑洞替换为了别的东西，那么最好不要去掉零时，以免出现撞墙或速度过慢的问题。</li><li>失效触发黑洞可以替换为追加失效触发+无重力投射物，但这个无重力投射物不能是强烈汇聚之光。也可以连带着三重施法替换为延迟施法。</li><li>延时下坠可以替换为延时上冲。</li><li>如果没有无限法术，第一个一分为十的次数将会消耗 1 次而第二个一分为十的次数将会消耗 4 次。这种情况下一分为四和第一个一分为十的顺序不能调换，否则第二个一分为十的次数会不够。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-189",
    "name": "跃迁配置 · 速度触手+内在施法抓取 从出生点到奶酪月 #2",
    "subtitle": "Wiki 公式 · 线性路径 + 归零 + 失效触发黑洞 + 三重施法 + …",
    "category": "跃迁",
    "difficulty": 4,
    "difficultyLabel": "高难",
    "tags": [
      "Wiki公式",
      "跃迁配置",
      "速度触手+内在施法抓取 从出生点到奶",
      "变体 #2"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：跃迁配置/超传配置",
      "速度触手+内在施法抓取 从出生点到奶酪月",
      "速度触手+内在施法抓取 从出生点到奶酪月",
      "跃迁配置",
      "速度触手+内在施法抓取 从出生点到奶酪月"
    ],
    "capacity": 14,
    "wand": {
      "name": "跃迁配置 · 速度触手+内在施法抓取 从出生点到奶酪月 #2",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "LINE_ARC",
      "NOLLA",
      "BLACK_HOLE_DEATH_TRIGGER",
      "BURST_3",
      "EXPLOSIVE_PROJECTILE",
      "SPEED",
      "TENTACLE_TIMER",
      "CASTER_CAST",
      "TELEPORT_PROJECTILE_CLOSER",
      "DIVIDE_10",
      "DIVIDE_4",
      "ADD_TRIGGER",
      "FLY_DOWNWARDS",
      "RESET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：跃迁配置/超传配置",
      "section": "速度触手+内在施法抓取 从出生点到奶酪月"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：跃迁配置/超传配置 / 速度触手+内在施法抓取 从出生点到奶酪月。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>同样快速且可靠的配置，等待时间约 0.4 秒，在出生点朝上射击能跃迁到奶酪月上方，和上面那个配置的跃迁距离一样。</li><li>零时用于减少等待时间，可不使用。如果按照下面这条把失效触发黑洞替换为了别的东西，那么最好不要去掉零时，以免出现撞墙或速度过慢的问题。</li><li>失效触发黑洞可以替换为追加失效触发+无重力投射物，但这个无重力投射物不能是强烈汇聚之光。也可以连带着三重施法替换为延迟施法。</li><li>追加触发可以更换为任意种类的追加触发类法术。</li><li>延时下坠可以替换为延时上冲。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-190",
    "name": "跃迁配置 · 速度触手+内在施法抓取 从出生点到暗月 #1",
    "subtitle": "Wiki 公式 · 线性路径 + 归零 + 失效触发黑洞 + 三重施法 + …",
    "category": "跃迁",
    "difficulty": 4,
    "difficultyLabel": "高难",
    "tags": [
      "Wiki公式",
      "跃迁配置",
      "速度触手+内在施法抓取 从出生点到暗",
      "变体 #1"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：跃迁配置/超传配置",
      "速度触手+内在施法抓取 从出生点到暗月",
      "速度触手+内在施法抓取 从出生点到暗月",
      "跃迁配置",
      "速度触手+内在施法抓取 从出生点到暗月"
    ],
    "capacity": 14,
    "wand": {
      "name": "跃迁配置 · 速度触手+内在施法抓取 从出生点到暗月 #1",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "LINE_ARC",
      "NOLLA",
      "BLACK_HOLE_DEATH_TRIGGER",
      "BURST_3",
      "LIGHT_SHOT",
      "LIGHT_SHOT",
      "TENTACLE_TIMER",
      "CASTER_CAST",
      "TELEPORT_PROJECTILE_CLOSER",
      "DIVIDE_3",
      "DIVIDE_10",
      "DIVIDE_10",
      "FLY_DOWNWARDS",
      "RESET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：跃迁配置/超传配置",
      "section": "速度触手+内在施法抓取 从出生点到暗月"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：跃迁配置/超传配置 / 速度触手+内在施法抓取 从出生点到暗月。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>快速且可靠的配置，等待时间约 0.4 秒，在出生点朝下射击能跃迁到暗月上方。预留了一定距离，防止暗月上继承有暗日时直接传到暗日中。</li><li>零时用于减少等待时间，可不使用。如果按照下面这条把失效触发黑洞替换为了别的东西，那么最好不要去掉零时，以免出现撞墙或速度过慢的问题。</li><li>失效触发黑洞可以替换为追加失效触发+无重力投射物，但这个无重力投射物不能是强烈汇聚之光。也可以连带着三重施法替换为延迟施法。</li><li>延时下坠可以替换为延时上冲。</li><li>如果没有无限法术，第一个一分为十的次数将会消耗 1 次而第二个一分为十的次数将会消耗 3 次。这种情况下一分为三和第一个一分为十的顺序不能调换，否则第二个一分为十的次数会不够。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-191",
    "name": "跃迁配置 · 速度触手+内在施法抓取 从出生点到暗月 #2",
    "subtitle": "Wiki 公式 · 线性路径 + 归零 + 失效触发黑洞 + 三重施法 + …",
    "category": "跃迁",
    "difficulty": 4,
    "difficultyLabel": "高难",
    "tags": [
      "Wiki公式",
      "跃迁配置",
      "速度触手+内在施法抓取 从出生点到暗",
      "变体 #2"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：跃迁配置/超传配置",
      "速度触手+内在施法抓取 从出生点到暗月",
      "速度触手+内在施法抓取 从出生点到暗月",
      "跃迁配置",
      "速度触手+内在施法抓取 从出生点到暗月"
    ],
    "capacity": 14,
    "wand": {
      "name": "跃迁配置 · 速度触手+内在施法抓取 从出生点到暗月 #2",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "LINE_ARC",
      "NOLLA",
      "BLACK_HOLE_DEATH_TRIGGER",
      "BURST_3",
      "EXPLOSIVE_PROJECTILE",
      "TENTACLE_TIMER",
      "CASTER_CAST",
      "TELEPORT_PROJECTILE_CLOSER",
      "DIVIDE_3",
      "DIVIDE_4",
      "DIVIDE_4",
      "DIVIDE_3",
      "FLY_DOWNWARDS",
      "RESET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：跃迁配置/超传配置",
      "section": "速度触手+内在施法抓取 从出生点到暗月"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：跃迁配置/超传配置 / 速度触手+内在施法抓取 从出生点到暗月。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>同样快速且可靠的配置，等待时间约 0.4 秒，在出生点朝下射击能跃迁到暗月上方，比上面那个配置的跃迁距离略短 100 像素左右。</li><li>零时用于减少等待时间，可不使用。如果按照下面这条把失效触发黑洞替换为了别的东西，那么最好不要去掉零时，以免出现撞墙或速度过慢的问题。</li><li>失效触发黑洞可以替换为追加失效触发+无重力投射物，但这个无重力投射物不能是强烈汇聚之光。也可以连带着三重施法替换为延迟施法。</li><li>最后的一分为三可以用一分为四代替。</li><li>延时下坠可以替换为延时上冲。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-192",
    "name": "跃迁配置 · 蛋bug 开局从出生点跃迁到结局房间",
    "subtitle": "Wiki 公式 · 召唤空心蛋 ×2 + 追加失效触发 + 归零 + 反重力 + …",
    "category": "跃迁",
    "difficulty": 5,
    "difficultyLabel": "终局",
    "tags": [
      "Wiki公式",
      "跃迁配置",
      "蛋bug 开局从出生点跃迁到结局房间"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：跃迁配置/超传配置",
      "蛋bug 开局从出生点跃迁到结局房间",
      "蛋bug 开局从出生点跃迁到结局房间",
      "跃迁配置",
      "蛋bug 开局从出生点跃迁到结局房间"
    ],
    "capacity": 21,
    "wand": {
      "name": "跃迁配置 · 蛋bug 开局从出生点跃迁到结局房间",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "SUMMON_HOLLOW_EGG",
      "SUMMON_HOLLOW_EGG",
      "ADD_DEATH_TRIGGER",
      "NOLLA",
      "GRAVITY_ANTI",
      "MIST_SLIME",
      "PENTAGRAM_SHAPE",
      "PHASING_ARC",
      "SPREAD_REDUCE",
      "FREEZING_GAZE",
      "BUCKSHOT",
      "TENTACLE_TIMER",
      "CASTER_CAST",
      "TELEPORT_PROJECTILE_CLOSER",
      "DIVIDE_3",
      "DIVIDE_4",
      "DIVIDE_4",
      "DIVIDE_4",
      "FLY_DOWNWARDS",
      "DIVIDE_2",
      "RESET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：跃迁配置/超传配置",
      "section": "蛋bug 开局从出生点跃迁到结局房间"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：跃迁配置/超传配置 / 蛋bug 开局从出生点跃迁到结局房间。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>适用于完成无伤、无杖（禁编）、无金、大脚、和平主义者、一分钟通关（五分钟通关）等奖励金像及成就石柱的配置。</li><li>前一局在出生点竖直朝天上使用，然后在不重启的情况下开始一局新游戏，会在新游戏的出生点上方留下一个蛋，接住这个蛋并砸开可以直接跃迁至伟大之作(结局)房间。</li><li>黏液雾可以替换为其他雾，阵型 - 五边形可替换为阵型 - 六边形。</li><li>最后的一分为四可以用一分为三代替，最后的一分为二可以用任意一分为多代替。</li><li>延时下坠可以替换为延时上冲。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-193",
    "name": "跃迁配置 · 速度触手+内在施法抓取 镜像世界",
    "subtitle": "Wiki 公式 · 线性路径 + 归零 + 失效触发黑洞 + 四重施法 + …",
    "category": "跃迁",
    "difficulty": 5,
    "difficultyLabel": "终局",
    "tags": [
      "Wiki公式",
      "跃迁配置",
      "速度触手+内在施法抓取 镜像世界"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：跃迁配置/超传配置",
      "速度触手+内在施法抓取 镜像世界",
      "速度触手+内在施法抓取 镜像世界",
      "跃迁配置",
      "速度触手+内在施法抓取 镜像世界"
    ],
    "capacity": 19,
    "wand": {
      "name": "跃迁配置 · 速度触手+内在施法抓取 镜像世界",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "LINE_ARC",
      "NOLLA",
      "BLACK_HOLE_DEATH_TRIGGER",
      "BURST_4",
      "PHASING_ARC",
      "LIGHT_SHOT",
      "TENTACLE_TIMER",
      "CASTER_CAST",
      "TELEPORT_PROJECTILE_CLOSER",
      "DIVIDE_4",
      "ADD_TRIGGER",
      "EXPLOSIVE_PROJECTILE",
      "BLOOD_MAGIC",
      "DIVIDE_10",
      "DIVIDE_3",
      "DIVIDE_2",
      "DIVIDE_3",
      "FLY_DOWNWARDS",
      "RESET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：跃迁配置/超传配置",
      "section": "速度触手+内在施法抓取 镜像世界"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：跃迁配置/超传配置 / 速度触手+内在施法抓取 镜像世界。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>快速且可靠的配置，由 Ko0bEy制作。等待时间约 0.4 秒，跃迁 1 个镜像世界的距离，误差 -35 像素（魔杖长度无影响）。</li><li>使用这个配置 ，如果你不知道镜像世界是什么，请不要使用这个配置！！</li><li>零时用于减少等待时间，可不使用。如果按照下面这条把失效触发黑洞替换为了别的东西，那么最好不要去掉零时，以免出现撞墙或速度过慢的问题。</li><li>失效触发黑洞可以替换为追加失效触发+无重力投射物，但这个无重力投射物不能是强烈汇聚之光，且替换后不能在墙内使用。</li><li>最后的一分为三可以用一分为四代替。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-194",
    "name": "跃迁配置 · 闪电弹小传 镜像世界 最廉价跃迁",
    "subtitle": "Wiki 公式 · 追加触发 + 无害化 + 逐渐加速 + 闪电 + …",
    "category": "跃迁",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "跃迁配置",
      "闪电弹小传 镜像世界 最廉价跃迁"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：跃迁配置/超传配置",
      "闪电弹小传 镜像世界 最廉价跃迁",
      "闪电弹小传 镜像世界 最廉价跃迁",
      "跃迁配置",
      "闪电弹小传 镜像世界 最廉价跃迁"
    ],
    "capacity": 6,
    "wand": {
      "name": "跃迁配置 · 闪电弹小传 镜像世界 最廉价跃迁",
      "shuffle": false,
      "spellsPerCast": 26,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "ADD_TRIGGER",
      "ZERO_DAMAGE",
      "ACCELERATING_SHOT",
      "LIGHTNING",
      "TELEPORT_PROJECTILE_SHORT",
      "LINE_ARC"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：跃迁配置/超传配置",
      "section": "闪电弹小传 镜像世界 最廉价跃迁"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：跃迁配置/超传配置 / 闪电弹小传 镜像世界 最廉价跃迁。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>不算很可靠且不精准的跃迁，利用了传送魔弹的bug和镜像世界bug，由一键山雏制作。距离随触发地形而定。</li><li>原理是将闪电弹送到镜像世界的位置，然后击中镜像世界地形触发小传进行传送。</li><li>对地形有很严格的要求，需要击中落点能触发传送魔弹且在空旷地形发射。</li><li>由于这个原因，你需要背后有地形能让闪电弹失效的同时传送魔弹可以生效，如果你要使用这个前往平行世界，我推荐在雪山祭坛左上的位置使用，相对稳定。</li><li>使用这个配置 ，如果你不知道镜像世界是什么，请不要使用这个配置！！</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-195",
    "name": "跃迁配置 · Apotheosis（神化mod）平行世界跃迁 #1",
    "subtitle": "Wiki 公式 · 水平路径 + 归零 + 延迟施法 + 追加触发 ×2 + …",
    "category": "跃迁",
    "difficulty": 4,
    "difficultyLabel": "高难",
    "tags": [
      "Wiki公式",
      "跃迁配置",
      "Apotheosis（神化mod）平",
      "变体 #1"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：跃迁配置/超传配置",
      "Apotheosis（神化mod）平行世界跃迁",
      "Apotheosis（神化mod）平行世界跃迁",
      "跃迁配置",
      "Apotheosis（神化mod）平行世界跃迁"
    ],
    "capacity": 16,
    "wand": {
      "name": "跃迁配置 · Apotheosis（神化mod）平行世界跃迁 …",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "HORIZONTAL_ARC",
      "NOLLA",
      "DELAYED_SPELL",
      "ADD_TRIGGER",
      "PHASING_ARC",
      "BLOOD_MAGIC",
      "HEAVY_SHOT",
      "TENTACLE_TIMER",
      "CASTER_CAST",
      "TELEPORT_PROJECTILE_CLOSER",
      "TAU",
      "DIVIDE_4",
      "DIVIDE_2",
      "DIVIDE_2",
      "ADD_TRIGGER",
      "FLY_UPWARDS"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：跃迁配置/超传配置",
      "section": "Apotheosis（神化mod）平行世界跃迁"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：跃迁配置/超传配置 / Apotheosis（神化mod）平行世界跃迁。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>(由 Ko0bEy制作)</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-196",
    "name": "跃迁配置 · Apotheosis（神化mod）平行世界跃迁 #2",
    "subtitle": "Wiki 公式 · 线性路径 + 归零 + 延迟施法 + 逐渐减速 + …",
    "category": "跃迁",
    "difficulty": 4,
    "difficultyLabel": "高难",
    "tags": [
      "Wiki公式",
      "跃迁配置",
      "Apotheosis（神化mod）平",
      "变体 #2"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：跃迁配置/超传配置",
      "Apotheosis（神化mod）平行世界跃迁",
      "Apotheosis（神化mod）平行世界跃迁",
      "跃迁配置",
      "Apotheosis（神化mod）平行世界跃迁"
    ],
    "capacity": 14,
    "wand": {
      "name": "跃迁配置 · Apotheosis（神化mod）平行世界跃迁 …",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "LINE_ARC",
      "NOLLA",
      "DELAYED_SPELL",
      "DECELERATING_SHOT",
      "HEAVY_SHOT",
      "TENTACLE_TIMER",
      "CASTER_CAST",
      "TELEPORT_PROJECTILE_CLOSER",
      "TAU",
      "DIVIDE_4",
      "DIVIDE_3",
      "ADD_TRIGGER",
      "ADD_TRIGGER",
      "FLY_UPWARDS"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：跃迁配置/超传配置",
      "section": "Apotheosis（神化mod）平行世界跃迁"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：跃迁配置/超传配置 / Apotheosis（神化mod）平行世界跃迁。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><p>原页面没有为这条公式提供独立的分段说明，请以 Wiki 原页面与法术数据为准。</p><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-197",
    "name": "跃迁配置 · Apotheosis（神化mod）平行世界跃迁 #3",
    "subtitle": "Wiki 公式 · 三重施法 + 线性路径 + 投射物能量盾 + 定时能量球 + …",
    "category": "跃迁",
    "difficulty": 4,
    "difficultyLabel": "高难",
    "tags": [
      "Wiki公式",
      "跃迁配置",
      "Apotheosis（神化mod）平",
      "变体 #3"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：跃迁配置/超传配置",
      "Apotheosis（神化mod）平行世界跃迁",
      "Apotheosis（神化mod）平行世界跃迁",
      "跃迁配置",
      "Apotheosis（神化mod）平行世界跃迁"
    ],
    "capacity": 15,
    "wand": {
      "name": "跃迁配置 · Apotheosis（神化mod）平行世界跃迁 …",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_3",
      "LINE_ARC",
      "ENERGY_SHIELD_SHOT",
      "SLOW_BULLET_TIMER",
      "CASTER_CAST",
      "TELEPORT_PROJECTILE_CLOSER",
      "TAU",
      "DIVIDE_10",
      "DIVIDE_2",
      "ADD_TRIGGER",
      "DIVIDE_4",
      "DIVIDE_4",
      "ADD_TRIGGER",
      "PHASING_ARC",
      "SPEED"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：跃迁配置/超传配置",
      "section": "Apotheosis（神化mod）平行世界跃迁"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：跃迁配置/超传配置 / Apotheosis（神化mod）平行世界跃迁。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>这些魔杖大约传送 52224 像素。</li><li>两个构筑都可以加入 魔杖刷新，无需进一步调整，并且显著减少法力消耗。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-198",
    "name": "跃迁配置 · 通用简单替换 #1",
    "subtitle": "Wiki 公式 · 二重施法 + 伤害增强 + 移形换位 + 召唤鱼",
    "category": "跃迁",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "跃迁配置",
      "通用简单替换",
      "变体 #1"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：跃迁配置/超传配置",
      "通用简单替换",
      "通用简单替换",
      "跃迁配置",
      "通用简单替换"
    ],
    "capacity": 4,
    "wand": {
      "name": "跃迁配置 · 通用简单替换 #1",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_2",
      "DAMAGE",
      "SWAPPER_PROJECTILE",
      "FISH"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：跃迁配置/超传配置",
      "section": "通用简单替换"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：跃迁配置/超传配置 / 通用简单替换。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>伤害增强可以替换为增加或减少伤害的修正。</li><li>如果使用定时能量球跃迁，需要在定时能量球前面添加一个无害化或者移除爆炸；如果使用定时触手跃迁，需要在定时触手前面添加一个追加失效触发。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-199",
    "name": "跃迁配置 · 通用简单替换 #2",
    "subtitle": "Wiki 公式 · 二重施法 + 嗜血 + 移形换位 + 召唤魔杖灵",
    "category": "跃迁",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "跃迁配置",
      "通用简单替换",
      "变体 #2"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：跃迁配置/超传配置",
      "通用简单替换",
      "通用简单替换",
      "跃迁配置",
      "通用简单替换"
    ],
    "capacity": 4,
    "wand": {
      "name": "跃迁配置 · 通用简单替换 #2",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_2",
      "BLOODLUST",
      "SWAPPER_PROJECTILE",
      "SUMMON_WANDGHOST"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：跃迁配置/超传配置",
      "section": "通用简单替换"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：跃迁配置/超传配置 / 通用简单替换。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>嗜血可以替换为穿刺魔弹，但不建议。</li><li>如果使用定时触手跃迁，需要在定时触手前面添加一个追加失效触发。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-200",
    "name": "跃迁配置 · 通用简单替换 #3",
    "subtitle": "Wiki 公式 · 追加失效触发 + 闪电 + 二重施法 + 伤害增强 + …",
    "category": "跃迁",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "跃迁配置",
      "通用简单替换",
      "变体 #3"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：跃迁配置/超传配置",
      "通用简单替换",
      "通用简单替换",
      "跃迁配置",
      "通用简单替换"
    ],
    "capacity": 6,
    "wand": {
      "name": "跃迁配置 · 通用简单替换 #3",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "ADD_DEATH_TRIGGER",
      "LIGHTNING",
      "BURST_2",
      "DAMAGE",
      "SWAPPER_PROJECTILE",
      "EXPLODING_DEER"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：跃迁配置/超传配置",
      "section": "通用简单替换"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：跃迁配置/超传配置 / 通用简单替换。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>伤害增强可以替换为增加或减少伤害的修正。</li><li>对于那些利用了回绕的配置，这个组合需要慎用。</li><li>如果使用定时触手跃迁，需要在定时触手前面添加一个追加失效触发。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-201",
    "name": "跃迁配置 · 通用简单替换 #4",
    "subtitle": "Wiki 公式 · 追加失效触发 + 全知之眼 + 二重施法 + 伤害增强 + …",
    "category": "跃迁",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "跃迁配置",
      "通用简单替换",
      "变体 #4"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：跃迁配置/超传配置",
      "通用简单替换",
      "通用简单替换",
      "跃迁配置",
      "通用简单替换"
    ],
    "capacity": 6,
    "wand": {
      "name": "跃迁配置 · 通用简单替换 #4",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "ADD_DEATH_TRIGGER",
      "X_RAY",
      "BURST_2",
      "DAMAGE",
      "SWAPPER_PROJECTILE",
      "EXPLODING_DEER"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：跃迁配置/超传配置",
      "section": "通用简单替换"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：跃迁配置/超传配置 / 通用简单替换。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>伤害增强可以替换为增加或减少伤害的修正。</li><li>对于那些利用了回绕的配置，这个组合需要慎用。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-202",
    "name": "跃迁配置 · 通用简单替换 #5",
    "subtitle": "Wiki 公式 · 内在施法 + 一分为二 + 回旋镖 + 抓取魔弹 + …",
    "category": "跃迁",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "跃迁配置",
      "通用简单替换",
      "变体 #5"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：跃迁配置/超传配置",
      "通用简单替换",
      "通用简单替换",
      "跃迁配置",
      "通用简单替换"
    ],
    "capacity": 5,
    "wand": {
      "name": "跃迁配置 · 通用简单替换 #5",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "CASTER_CAST",
      "DIVIDE_2",
      "HOMING_SHOOTER",
      "TELEPORT_PROJECTILE_CLOSER",
      "KANTELE_A"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：跃迁配置/超传配置",
      "section": "通用简单替换"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：跃迁配置/超传配置 / 通用简单替换。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>使用时周围要有一定空间。拥有投射物排斥领域时也可使用。</li><li>音符用于应对丢弃移位，可以替换成其他法术。</li><li>对于那些利用了回绕的配置，这个组合需要慎用。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-203",
    "name": "跃迁配置 · 通用简单替换 #6",
    "subtitle": "Wiki 公式 · 追加定时 + 黏液雾 + 内在施法 + 抓取魔弹",
    "category": "跃迁",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "跃迁配置",
      "通用简单替换",
      "变体 #6"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：跃迁配置/超传配置",
      "通用简单替换",
      "通用简单替换",
      "跃迁配置",
      "通用简单替换"
    ],
    "capacity": 4,
    "wand": {
      "name": "跃迁配置 · 通用简单替换 #6",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "ADD_TIMER",
      "MIST_SLIME",
      "CASTER_CAST",
      "TELEPORT_PROJECTILE_CLOSER"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：跃迁配置/超传配置",
      "section": "通用简单替换"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：跃迁配置/超传配置 / 通用简单替换。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>拥有投射物排斥领域时无法使用。</li><li>黏液雾可以更换为其他雾，但使用酒雾后记得洗去身上的 ，以免干扰瞄准。还可以替换为全知之眼、死亡十字（这个会炸自己，请小心行事）等。</li><li>对于那些利用了回绕的配置，这个组合需要慎用。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-204",
    "name": "跃迁配置 · 通用简单替换 #7",
    "subtitle": "Wiki 公式 · 行星环绕 + 环绕拉帕 + 沉重一击 + 抓取魔弹",
    "category": "跃迁",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "跃迁配置",
      "通用简单替换",
      "变体 #7"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：跃迁配置/超传配置",
      "通用简单替换",
      "通用简单替换",
      "跃迁配置",
      "通用简单替换"
    ],
    "capacity": 4,
    "wand": {
      "name": "跃迁配置 · 通用简单替换 #7",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "TRUE_ORBIT",
      "ORBIT_LARPA",
      "HEAVY_SHOT",
      "TELEPORT_PROJECTILE_CLOSER"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：跃迁配置/超传配置",
      "section": "通用简单替换"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：跃迁配置/超传配置 / 通用简单替换。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>使用时周围要有一定空间。拥有投射物排斥领域时也可使用。</li><li>沉重一击可以更换为逐渐加速。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-205",
    "name": "跃迁配置 · 通用简单替换 #8",
    "subtitle": "Wiki 公式 · 行星环绕 + 轨迹拉帕 + 沉重一击 + 抓取魔弹",
    "category": "跃迁",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "跃迁配置",
      "通用简单替换",
      "变体 #8"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：跃迁配置/超传配置",
      "通用简单替换",
      "通用简单替换",
      "跃迁配置",
      "通用简单替换"
    ],
    "capacity": 4,
    "wand": {
      "name": "跃迁配置 · 通用简单替换 #8",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "TRUE_ORBIT",
      "LARPA_CHAOS_2",
      "HEAVY_SHOT",
      "TELEPORT_PROJECTILE_CLOSER"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：跃迁配置/超传配置",
      "section": "通用简单替换"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：跃迁配置/超传配置 / 通用简单替换。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>使用时周围要有一定空间。拥有投射物排斥领域时无法使用。</li><li>沉重一击可以更换为逐渐加速。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-206",
    "name": "跃迁配置 · 通用简单替换 #9",
    "subtitle": "Wiki 公式 · 行星环绕 + 混沌转化 + 回旋镖 + 抓取魔弹",
    "category": "跃迁",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "跃迁配置",
      "通用简单替换",
      "变体 #9"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：跃迁配置/超传配置",
      "通用简单替换",
      "通用简单替换",
      "跃迁配置",
      "通用简单替换"
    ],
    "capacity": 4,
    "wand": {
      "name": "跃迁配置 · 通用简单替换 #9",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "TRUE_ORBIT",
      "TRANSMUTATION",
      "HOMING_SHOOTER",
      "TELEPORT_PROJECTILE_CLOSER"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：跃迁配置/超传配置",
      "section": "通用简单替换"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：跃迁配置/超传配置 / 通用简单替换。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>使用时周围要有一定空间且最好不要在液体里面使用。拥有投射物排斥领域时无法使用。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-207",
    "name": "跃迁理论 · 自绕抓取 #1",
    "subtitle": "Wiki 公式 · 二重施法 + 定时光剑 + 穿刺 + 回旋镖 + …",
    "category": "跃迁",
    "difficulty": 5,
    "difficultyLabel": "终局",
    "tags": [
      "Wiki公式",
      "跃迁理论",
      "自绕抓取",
      "变体 #1"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：如何理解跃迁魔杖",
      "自绕抓取",
      "自绕抓取",
      "跃迁理论",
      "自绕抓取"
    ],
    "capacity": 23,
    "wand": {
      "name": "跃迁理论 · 自绕抓取 #1",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_2",
      "LASER_LUMINOUS_DRILL",
      "PIERCING_SHOT",
      "HOMING_SHOOTER",
      "ZERO_DAMAGE",
      "BUBBLESHOT_TRIGGER",
      "VACUUM_ENTITIES",
      "LINE_ARC",
      "NOLLA",
      "BLACK_HOLE_DEATH_TRIGGER",
      "BURST_3",
      "ACCELERATING_SHOT",
      "EXPLOSIVE_PROJECTILE",
      "TENTACLE_TIMER",
      "TRUE_ORBIT",
      "TELEPORT_PROJECTILE_CLOSER",
      "DIVIDE_3",
      "DIVIDE_3",
      "DIVIDE_3",
      "DIVIDE_2",
      "DIVIDE_2",
      "FLY_UPWARDS",
      "RESET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：如何理解跃迁魔杖",
      "section": "自绕抓取"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：如何理解跃迁魔杖 / 自绕抓取。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>一个速度触手跃迁配置示例，通过定时光剑另开了一个施法块，使用了自触发真空场把行星环绕抓取魔弹吸到身上。 * 也可以看准时机手动释放真空场。</li><li>抓取魔弹有一个特性：抓取生物时，传送的目的地由这个生物半径 32 像素内 ID 最小的抓取魔弹决定。我们可以在释放行星环绕修正的抓取魔弹后再释放另一个能接到的抓取魔弹，利用这个特性让它把我们抓取到平行世界。这种方法要求较小的环绕半径，以使得抓取魔弹在玩家 32 像素以内。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-208",
    "name": "跃迁理论 · 自绕抓取 #2",
    "subtitle": "Wiki 公式 · 三重施法 + 追加失效触发 + 轨迹拉帕 + 线性路径 + …",
    "category": "跃迁",
    "difficulty": 4,
    "difficultyLabel": "高难",
    "tags": [
      "Wiki公式",
      "跃迁理论",
      "自绕抓取",
      "变体 #2"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：如何理解跃迁魔杖",
      "自绕抓取",
      "自绕抓取",
      "跃迁理论",
      "自绕抓取"
    ],
    "capacity": 16,
    "wand": {
      "name": "跃迁理论 · 自绕抓取 #2",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_3",
      "ADD_DEATH_TRIGGER",
      "LARPA_CHAOS_2",
      "LINE_ARC",
      "MEGALASER",
      "TRUE_ORBIT",
      "HEAVY_SHOT",
      "TELEPORT_PROJECTILE_CLOSER",
      "DIVIDE_10",
      "DIVIDE_4",
      "DIVIDE_2",
      "ADD_TIMER",
      "IF_HP",
      "PHASING_ARC",
      "SPEED",
      "RESET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：如何理解跃迁魔杖",
      "section": "自绕抓取"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：如何理解跃迁魔杖 / 自绕抓取。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><p>原页面没有为这条公式提供独立的分段说明，请以 Wiki 原页面与法术数据为准。</p><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-209",
    "name": "跃迁理论 · 自绕抓取 #3",
    "subtitle": "Wiki 公式 · 二重施法 + 抓取魔弹 + 小传送弹",
    "category": "跃迁",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "跃迁理论",
      "自绕抓取",
      "变体 #3"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：如何理解跃迁魔杖",
      "自绕抓取",
      "自绕抓取",
      "跃迁理论",
      "自绕抓取"
    ],
    "capacity": 3,
    "wand": {
      "name": "跃迁理论 · 自绕抓取 #3",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_2",
      "TELEPORT_PROJECTILE_CLOSER",
      "TELEPORT_PROJECTILE_SHORT"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：如何理解跃迁魔杖",
      "section": "自绕抓取"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：如何理解跃迁魔杖 / 自绕抓取。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>利用两把魔杖进行跃迁。先使用第一根魔杖，待行星环绕修正的抓取魔弹返回后再使用第二根魔杖，就会被抓取到平行世界。 * 如果使用低速定时载体（如速度触手跃迁），可以不使用沉重一击。也可以把沉重一击更换为逐渐加速或易爆等减少速度乘数的修正。</li><li>也可以使用各种拉帕法术生成抓取魔弹的复制品，这样就不需要手动释放另一个抓取魔弹了，环绕拉帕和复制轨迹生成的抓取魔弹复制品容易击中玩家，是这种思路的好选择。这种方法同样需要较小的环绕半径。</li><li>利用环绕拉帕产生环绕着抓取魔弹本体的抓取魔弹复制品。 * 拉帕类法术产生的复制品不会受到修正影响，即使添加穿刺魔弹这些复制品也会因为碰撞地形而失效。因此，使用这个组合时周围要有稍大一点的空间。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-210",
    "name": "跃迁理论 · 自绕抓取 #4",
    "subtitle": "Wiki 公式 · 三重施法 + 追加失效触发 + 轨迹拉帕 + 线性路径 + …",
    "category": "跃迁",
    "difficulty": 5,
    "difficultyLabel": "终局",
    "tags": [
      "Wiki公式",
      "跃迁理论",
      "自绕抓取",
      "变体 #4"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：如何理解跃迁魔杖",
      "自绕抓取",
      "自绕抓取",
      "跃迁理论",
      "自绕抓取"
    ],
    "capacity": 17,
    "wand": {
      "name": "跃迁理论 · 自绕抓取 #4",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_3",
      "ADD_DEATH_TRIGGER",
      "LARPA_CHAOS_2",
      "LINE_ARC",
      "MEGALASER",
      "TRUE_ORBIT",
      "ALPHA",
      "HEAVY_SHOT",
      "TELEPORT_PROJECTILE_CLOSER",
      "DIVIDE_10",
      "DIVIDE_4",
      "DIVIDE_2",
      "ADD_TIMER",
      "IF_HP",
      "PHASING_ARC",
      "SPEED",
      "RESET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：如何理解跃迁魔杖",
      "section": "自绕抓取"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：如何理解跃迁魔杖 / 自绕抓取。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>利用复制轨迹产生低速的抓取魔弹复制品。 * 复制轨迹是相位跃迁中常用的组件，这里利用追加失效触发的弃牌特性和阿尔法优先复制弃牌堆的特性，用阿尔法复制了它。</li><li>混沌转化有一个意义不明的隐藏效果，它会在第 3 帧时禁用投射物的第一个脚本效果，而行星环绕传送投射物的效果就是脚本实现的。因此，先为抓取魔弹添加行星环绕修正，再添加混沌转化修正（顺序很重要），就可以使抓取魔弹在第 2 帧时传送到玩家身边，第 3 帧时停止环绕玩家：</li><li>而行星环绕传送投射物的效果就是脚本实现的。因此，先为抓取魔弹添加行星环绕修正，再添加混沌转化修正（顺序很重要），就可以使抓取魔弹在第 2 帧时传送到玩家身边，第 3 帧时停止环绕玩家：</li><li>回旋镖修正可以不用，但那样需要你主动去接抓取魔弹。 * 行星环绕会为抓取魔弹增加少量伤害。</li><li>如果找不到施法者，那么行星环绕将停止环绕，利用变形或重启游戏都能达成这一点。不过，此时回旋镖修正也会因为找不到施法者而不能正常工作。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-211",
    "name": "跃迁理论 · 交换鹿、交换蠕虫",
    "subtitle": "Wiki 公式 · 线性路径 + 二重施法 ×2 + 一分为十 + 一分为二 ×2 + …",
    "category": "跃迁",
    "difficulty": 5,
    "difficultyLabel": "终局",
    "tags": [
      "Wiki公式",
      "跃迁理论",
      "交换鹿、交换蠕虫"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：如何理解跃迁魔杖",
      "交换鹿、交换蠕虫",
      "交换鹿、交换蠕虫",
      "跃迁理论",
      "交换鹿、交换蠕虫"
    ],
    "capacity": 21,
    "wand": {
      "name": "跃迁理论 · 交换鹿、交换蠕虫",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "LINE_ARC",
      "BURST_2",
      "DIVIDE_10",
      "DIVIDE_2",
      "DIVIDE_4",
      "ADD_TIMER",
      "IF_HP",
      "PHASING_ARC",
      "SPEED",
      "BLOOD_MAGIC",
      "ADD_DEATH_TRIGGER",
      "LARPA_CHAOS_2",
      "MEGALASER",
      "BURST_2",
      "SWAPPER_PROJECTILE",
      "HEXA_SHOT",
      "WORM_RAIN",
      "MANA_REDUCE",
      "MANA_REDUCE",
      "DIVIDE_2",
      "RESET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：如何理解跃迁魔杖",
      "section": "交换鹿、交换蠕虫"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：如何理解跃迁魔杖 / 交换鹿、交换蠕虫。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>一个交换蠕虫的跃迁配置示例，将一分为多复制相位的部分前置而把交换蠕虫部分后置。 * 如果有足够的蓝量，这里单单阵型复制和蠕虫雨的蓝耗就高达 1480 。但我们只需要一条大蠕虫，所以最少只需要 355 的蓝耗，先释放完其他法术，再用剩余蓝量用于交换蠕虫可以减少蓝量浪费。 * 这里的一分为十可以和一分为二交换位置以节约 165 蓝耗，但如果没有无限法术会导致一分为十消耗次数。 * 由于存在抽数问题，如果要适用于所有魔杖就不得不使用双蓝球+ D2 +刷新环的组合来防止刷新环回绕。不过，如果你会计算蓝耗的话也可以自己判断会发生的情况，从而进行应对。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-212",
    "name": "跃迁理论 · 交换载荷的其他注意事项 #1",
    "subtitle": "Wiki 公式 · 三重施法 + 追加失效触发 + 轨迹拉帕 + 线性路径 + …",
    "category": "跃迁",
    "difficulty": 5,
    "difficultyLabel": "终局",
    "tags": [
      "Wiki公式",
      "跃迁理论",
      "交换载荷的其他注意事项",
      "变体 #1"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：如何理解跃迁魔杖",
      "交换载荷的其他注意事项",
      "交换载荷的其他注意事项",
      "跃迁理论",
      "交换载荷的其他注意事项"
    ],
    "capacity": 17,
    "wand": {
      "name": "跃迁理论 · 交换载荷的其他注意事项 #1",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_3",
      "ADD_DEATH_TRIGGER",
      "LARPA_CHAOS_2",
      "LINE_ARC",
      "MEGALASER",
      "BURST_2",
      "DAMAGE",
      "SWAPPER_PROJECTILE",
      "EXPLODING_DEER",
      "DIVIDE_10",
      "DIVIDE_4",
      "DIVIDE_2",
      "ADD_TIMER",
      "IF_HP",
      "PHASING_ARC",
      "SPEED",
      "RESET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：如何理解跃迁魔杖",
      "section": "交换载荷的其他注意事项"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：如何理解跃迁魔杖 / 交换载荷的其他注意事项。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>由于涉及到了生物，有一些零碎的事项容易被遗漏。</li><li>要避免别的伤害来源在交换者之前就杀死被交换生物，这时常发生在定时载体交换鱼身上，有时也会发生在以延迟施法为载体的交换鹿上。注意：鱼具有 5 ♥，而鹿具有 20 ♥。</li><li>添加一个无害化防止定时能量球把鱼杀死。移除爆炸也是可以的（大量一分为多把能量球的投射物伤害减完了，只需要处理爆炸伤害）。</li><li>反面教材。 * 链锯加上伤害增强的总伤害达到 22.75 ，足以秒杀鹿，所以很可能在交换者击中鹿之前就把鹿杀死，导致交换失败。 * 正确做法是换一个伤害没那么高的投射物（如火花弹）或增伤没那么多的修正，又或者干脆使用不会造成伤害的投射物（如挖掘爆破）。</li><li>触手和实体有特殊交互，使用定时触手很可能把生物推走或杀死，导致交换者没能命中生物，最好使用失效触手或者让定时触手在定时结束前就失效，又或者包一层存在时间较长的失效触发投射物等触手失效后才把生物放出来（如上面的雨云交换鹿）。注意：定时触手的定时和追加定时触发的触手的定时都是 20 帧，而其自带的存在时间是 60 帧。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-213",
    "name": "跃迁理论 · 交换载荷的其他注意事项 #2",
    "subtitle": "Wiki 公式 · 四重施法 + 追加失效触发 + 轨迹拉帕 + 线性路径 + …",
    "category": "跃迁",
    "difficulty": 4,
    "difficultyLabel": "高难",
    "tags": [
      "Wiki公式",
      "跃迁理论",
      "交换载荷的其他注意事项",
      "变体 #2"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：如何理解跃迁魔杖",
      "交换载荷的其他注意事项",
      "交换载荷的其他注意事项",
      "跃迁理论",
      "交换载荷的其他注意事项"
    ],
    "capacity": 16,
    "wand": {
      "name": "跃迁理论 · 交换载荷的其他注意事项 #2",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_4",
      "ADD_DEATH_TRIGGER",
      "LARPA_CHAOS_2",
      "LINE_ARC",
      "MEGALASER",
      "BURST_2",
      "DAMAGE",
      "SWAPPER_PROJECTILE",
      "EXPLODING_DEER",
      "DIVIDE_10",
      "DIVIDE_4",
      "ADD_TIMER",
      "IF_HP",
      "PHASING_ARC",
      "SPEED",
      "RESET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：如何理解跃迁魔杖",
      "section": "交换载荷的其他注意事项"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：如何理解跃迁魔杖 / 交换载荷的其他注意事项。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>这两个配置的跃迁距离是一样的，下面的配置使用刷新环回绕节约了一半的 Dn 数（从 D80 减少为 D40 ），代价是近乎双倍的耗蓝。 * 使用刷新环回绕的配置必须为交换者换用更高伤害的增伤修正来确保一个交换者击中鹿时就将其秒杀，以免两个交换者同时击中鹿。也可以使用条件 - 间隔来只生成一只鹿。</li><li>对于定时载体，还需要以足够低的速度释放交换者才能保证击中鱼或魔杖灵。叠加大量相位的定时载体往往速度很低，能触发 0 速释放载荷的特性，所以一般不用担心这一点，只有某些相位实体复制杖因为难以平衡速度，无法保证载体低速才需要考虑此问题。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-214",
    "name": "跃迁理论 · 利用追加触发复制修正",
    "subtitle": "Wiki 公式 · 三重施法 + 线性路径 + 轨迹拉帕 + 失效触发黑洞 + …",
    "category": "跃迁",
    "difficulty": 4,
    "difficultyLabel": "高难",
    "tags": [
      "Wiki公式",
      "跃迁理论",
      "利用追加触发复制修正"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：如何理解跃迁魔杖",
      "利用追加触发复制修正",
      "利用追加触发复制修正",
      "跃迁理论",
      "利用追加触发复制修正"
    ],
    "capacity": 16,
    "wand": {
      "name": "跃迁理论 · 利用追加触发复制修正",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_3",
      "LINE_ARC",
      "LARPA_CHAOS_2",
      "BLACK_HOLE_DEATH_TRIGGER",
      "BURST_2",
      "DAMAGE",
      "SWAPPER_PROJECTILE",
      "EXPLODING_DEER",
      "DIVIDE_10",
      "DIVIDE_4",
      "DIVIDE_2",
      "ADD_TIMER",
      "IF_HP",
      "PHASING_ARC",
      "SPEED",
      "RESET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：如何理解跃迁魔杖",
      "section": "利用追加触发复制修正"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：如何理解跃迁魔杖 / 利用追加触发复制修正。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>D10 放第一位可以利用刷新环规避其次数消耗。如果你有无限法术，也可以换成 D2 - D10 - D4 的顺序，能省 165 的蓝量。</li><li>如果你要凑一个质数或者其他不是很好凑的数，可以猜测性地先将它减去一个能方便地凑出来的较大的数，再想办法凑剩下的较小的数。</li><li>比如上面我们计算得到基于 300 帧最大存在时间限制的计时器的跃迁要跃迁一个 NG 平行世界需要 53 个相位： 53=48+5=4×4×4×3+4+1（本体）</li><li>第二个追加触发可以不加，但是这样会有过度抽取和丢弃移位问题，需要使用 Dn 复制刷新环来规避，刷新环本身也可以让追加触发不抽牌也不弃牌。</li><li>不加第二个追加触发的版本。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-215",
    "name": "跃迁理论 · 利用 Tn 配凑特定数量的修正",
    "subtitle": "Wiki 公式 · 三重施法 + 线性路径 + 追加失效触发 + 混沌拉帕 + …",
    "category": "跃迁",
    "difficulty": 5,
    "difficultyLabel": "终局",
    "tags": [
      "Wiki公式",
      "跃迁理论",
      "利用 Tn 配凑特定数量的修正"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：如何理解跃迁魔杖",
      "利用 Tn 配凑特定数量的修正",
      "利用 Tn 配凑特定数量的修正",
      "跃迁理论",
      "利用 Tn 配凑特定数量的修正"
    ],
    "capacity": 18,
    "wand": {
      "name": "跃迁理论 · 利用 Tn 配凑特定数量的修正",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_3",
      "LINE_ARC",
      "ADD_DEATH_TRIGGER",
      "LARPA_CHAOS",
      "MEGALASER",
      "BURST_2",
      "DAMAGE",
      "SWAPPER_PROJECTILE",
      "EXPLODING_DEER",
      "ADD_TRIGGER",
      "TAU",
      "DIVIDE_4",
      "DIVIDE_3",
      "ADD_TIMER",
      "PHASING_ARC",
      "SPEED",
      "DIVIDE_2",
      "RESET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：如何理解跃迁魔杖",
      "section": "利用 Tn 配凑特定数量的修正"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：如何理解跃迁魔杖 / 利用 Tn 配凑特定数量的修正。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>如果你在配凑修正数量时发现需要两条 Dn 链进行加和，且第一条链中因子 A 出现两次且出现因子 B ，第二条中也出现因子 B ，并且不违反迭代极限，那么就可以利用这个技巧简化配置。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-216",
    "name": "跃迁理论 · 利用刷新环回绕配凑特定数量的修正",
    "subtitle": "Wiki 公式 · 四重施法 + 线性路径 + 投射物能量盾 + 定时能量球 + …",
    "category": "跃迁",
    "difficulty": 4,
    "difficultyLabel": "高难",
    "tags": [
      "Wiki公式",
      "跃迁理论",
      "利用刷新环回绕配凑特定数量的修正"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：如何理解跃迁魔杖",
      "利用刷新环回绕配凑特定数量的修正",
      "利用刷新环回绕配凑特定数量的修正",
      "跃迁理论",
      "利用刷新环回绕配凑特定数量的修正"
    ],
    "capacity": 14,
    "wand": {
      "name": "跃迁理论 · 利用刷新环回绕配凑特定数量的修正",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_4",
      "LINE_ARC",
      "ENERGY_SHIELD_SHOT",
      "SLOW_BULLET_TIMER",
      "CASTER_CAST",
      "TELEPORT_PROJECTILE_CLOSER",
      "DIVIDE_3",
      "DIVIDE_4",
      "DIVIDE_3",
      "DIVIDE_2",
      "ADD_TRIGGER",
      "PHASING_ARC",
      "SPEED",
      "RESET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：如何理解跃迁魔杖",
      "section": "利用刷新环回绕配凑特定数量的修正"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：如何理解跃迁魔杖 / 利用刷新环回绕配凑特定数量的修正。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>投射物能量盾修正是为了限制能量球的最大存在时间，防止跃迁完成后还遗留一个能量球一直在飞。使用物质吞噬者也是可以的。</li><li>D3 放 D4 前面是为了省蓝。</li><li>注意： Dn 会为施法块添加 5° 的阵型效果，这个效果在只有一个投射物时不会生效，但有多个投射物时就会有影响。而刷新环回绕会产生两份载体，这可能会干扰那些没有校准器的配置的瞄准。这种情况下可以通过条件 - 间隔来只释放一份载体和载荷。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-217",
    "name": "跃迁理论 · 常规类 #1",
    "subtitle": "Wiki 公式 · 四重施法 + 条件 - 间隔 + 追加失效触发 + 水平路径 + …",
    "category": "跃迁",
    "difficulty": 5,
    "difficultyLabel": "终局",
    "tags": [
      "Wiki公式",
      "跃迁理论",
      "常规类",
      "变体 #1"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：如何理解跃迁魔杖",
      "常规类",
      "常规类",
      "跃迁理论",
      "常规类"
    ],
    "capacity": 20,
    "wand": {
      "name": "跃迁理论 · 常规类 #1",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_4",
      "IF_HALF",
      "ADD_DEATH_TRIGGER",
      "HORIZONTAL_ARC",
      "HOMING_SHOOTER",
      "X_RAY",
      "BURST_2",
      "DAMAGE",
      "SWAPPER_PROJECTILE",
      "EXPLODING_DEER",
      "IF_END",
      "DIVIDE_4",
      "DIVIDE_4",
      "DIVIDE_4",
      "DIVIDE_2",
      "ADD_TIMER",
      "IF_HP",
      "PHASING_ARC",
      "DECELERATING_SHOT",
      "RESET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：如何理解跃迁魔杖",
      "section": "常规类"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：如何理解跃迁魔杖 / 常规类。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>使用回旋镖修正来为全知之眼提供速度，但提供的速度是反向的（朝向玩家），通过叠加大量逐渐减速将方向正过来。这里没有使用加速修正，因为全知的基础速度为 0 ，速度乘数对其没有影响。</li><li>需要 256 个相位，虽然是 128 的倍数，但这已经超出了迭代极限，所以使用刷新环回绕把相位数量翻倍。</li><li>使用了条件 - 间隔法术来只释放一次载体和载荷，这样可以节约蓝量，如果没有无限法术，也能减少全知之眼的次数消耗，同时它还能防止两个交换者击中同一只鹿。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-218",
    "name": "跃迁理论 · 常规类 #2",
    "subtitle": "Wiki 公式 · 二重施法 ×2 + 条件 - 间隔 + 归零 + 黑洞 + …",
    "category": "跃迁",
    "difficulty": 5,
    "difficultyLabel": "终局",
    "tags": [
      "Wiki公式",
      "跃迁理论",
      "常规类",
      "变体 #2"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：如何理解跃迁魔杖",
      "常规类",
      "常规类",
      "跃迁理论",
      "常规类"
    ],
    "capacity": 21,
    "wand": {
      "name": "跃迁理论 · 常规类 #2",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_2",
      "IF_HALF",
      "NOLLA",
      "BLACK_HOLE",
      "LASER_LUMINOUS_DRILL",
      "BURST_4",
      "ADD_DEATH_TRIGGER",
      "HORIZONTAL_ARC",
      "X_RAY",
      "BURST_2",
      "BLOODLUST",
      "SWAPPER_PROJECTILE",
      "EXPLODING_DEER",
      "IF_END",
      "DIVIDE_4",
      "DIVIDE_4",
      "DIVIDE_4",
      "DIVIDE_2",
      "DIVIDE_2",
      "PHASING_ARC",
      "RESET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：如何理解跃迁魔杖",
      "section": "常规类"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：如何理解跃迁魔杖 / 常规类。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>使用黑洞的引力来为其提供速度，由于定时光剑的飞行距离长于零时修正的黑洞，所以为全知之眼提供的速度是反向的。如果去掉零时则可以将其改为正向，但会导致全知之眼获得更大的速度，进而使跃迁误差增加。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-219",
    "name": "跃迁理论 · 量子分割",
    "subtitle": "Wiki 公式 · 三重施法 + 线性路径 + 追加失效触发 + 量子纠缠 + …",
    "category": "跃迁",
    "difficulty": 5,
    "difficultyLabel": "终局",
    "tags": [
      "Wiki公式",
      "跃迁理论",
      "量子分割"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：如何理解跃迁魔杖",
      "量子分割",
      "量子分割",
      "跃迁理论",
      "量子分割"
    ],
    "capacity": 17,
    "wand": {
      "name": "跃迁理论 · 量子分割",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_3",
      "LINE_ARC",
      "ADD_DEATH_TRIGGER",
      "QUANTUM_SPLIT",
      "LASER_EMITTER",
      "BURST_2",
      "DAMAGE",
      "SWAPPER_PROJECTILE",
      "FISH",
      "DIVIDE_10",
      "DIVIDE_4",
      "DIVIDE_4",
      "ADD_TRIGGER",
      "IF_HP",
      "PHASING_ARC",
      "SPEED",
      "RESET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：如何理解跃迁魔杖",
      "section": "量子分割"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：如何理解跃迁魔杖 / 量子分割。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>量子分割会在第 4 帧时为被修正的投射物创建两个复制品，复制品不受修正影响，也不带有载荷，当复制品失效时本体也会失效。</li><li>叠加相位会为投射物本体增加大量存在时间，但量子分割产生的复制品的存在时间却是正常的，存在时间结束时就会连带本体一起失效。这与那些基础存在时间固定的载体结合可以作为计时方式。</li><li>量子分割在第 4 帧产生的复制品的存在时间从第 5 帧才开始减少，所以投射物本体实际的存活时间为基础存在时间加 5 帧。同样地，由于这种情况下量子分割使投射物失效早于相位的跳跃，所以遇到整除情况同样需要减少 1 次相位的跳跃次数。</li><li>所以投射物本体实际的存活时间为基础存在时间加 5 帧。同样地，由于这种情况下量子分割使投射物失效早于相位的跳跃，所以遇到整除情况同样需要减少 1 次相位的跳跃次数。</li><li>这种方法不兼容交换鹿和交换蠕虫。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-220",
    "name": "跃迁理论 · 八角集束弹",
    "subtitle": "Wiki 公式 · 四重施法 + 追加失效触发 + 八角集束弹 + 水平路径 + …",
    "category": "跃迁",
    "difficulty": 5,
    "difficultyLabel": "终局",
    "tags": [
      "Wiki公式",
      "跃迁理论",
      "八角集束弹"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：如何理解跃迁魔杖",
      "八角集束弹",
      "八角集束弹",
      "跃迁理论",
      "八角集束弹"
    ],
    "capacity": 18,
    "wand": {
      "name": "跃迁理论 · 八角集束弹",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_4",
      "ADD_DEATH_TRIGGER",
      "ROCKET_OCTAGON",
      "HORIZONTAL_ARC",
      "DISC_BULLET",
      "BURST_2",
      "DAMAGE",
      "SWAPPER_PROJECTILE",
      "FISH",
      "DIVIDE_3",
      "DIVIDE_4",
      "DIVIDE_4",
      "ADD_TRIGGER",
      "ADD_TIMER",
      "IF_HP",
      "PHASING_ARC",
      "LIGHT_SHOT",
      "RESET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：如何理解跃迁魔杖",
      "section": "八角集束弹"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：如何理解跃迁魔杖 / 八角集束弹。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>八角形集束魔弹会在投射物速度低于 50 像素/秒时令投射物失效并生成 8 发紫色魔弹，这个效果从第 4 帧起每 3 帧判定一次，因此我们可以一改之前使载体保持低速的做法，使用高速的载体，利用投射物的速度和空气阻力来计时。</li><li>这是一种速度类配置，下面列出需要用到的公式，读者可以先阅读下面闪电弹跃迁的部分。</li><li>如果投射物没有因为负的阻力因子保持在最大速度，那么： 第 n 帧的速度=第 1 帧的速度⋅(1−阻力因子60)n−1 其中，如果投射物不涉及到速度上限： 第 1 帧的速度=初速度⋅(1−阻力因子60) 如果投射物初速度过大，在结算空气阻力后仍高于速度上限，那么： 第 1 帧的速度=速度上限 每一帧投射物飞跃的距离为下式（应当注意速度单位是像素/秒还是像素/帧）： 飞行距离=第 1 帧的速度⋅60阻力因子⋅[1−(1−阻力因子60)存在时间]</li><li>由此我们就能计算出八角集束弹会在何时使载体失效，从而计算出相位在此期间会跳跃几次。其中需要注意的是，相位的跳跃会早于八角集束弹，如果八角集束弹使投射物失效和相位的跳跃发生在同一帧，相位的跳跃次数是不会受影响的。</li><li>以能量球为例，它的阻力因子是 1 ，在速度乘数 20 的作用下初速度远超速度上限，因此其第 1 帧时的速度是 1000 像素/秒。 通过通项公式可以解出能量球速度低于 50 像素/秒的所需时间为 179 帧： 1000×(1−160)178=50.2 1000×(1−160)179=49.4 但是，八角集束弹的效果从第 4 帧起每 3 帧判定 1 次，这意味着投射物的失效时间必须满足 3n+1 (n∈Z+)。 179 帧后最近的一个满足条件的数是 181 ，所以能量球会在第 181 帧失效。 相位在此期间的跳跃次数为： 相位跳跃次数=⌊181−112⌋=15</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-221",
    "name": "跃迁理论 · 校准器",
    "subtitle": "Wiki 公式 · 追加失效触发 + 挖掘魔弹 + 阵型 - 六边形 + 康特勒琴 - 音符A + …",
    "category": "跃迁",
    "difficulty": 5,
    "difficultyLabel": "终局",
    "tags": [
      "Wiki公式",
      "跃迁理论",
      "校准器"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：如何理解跃迁魔杖",
      "校准器",
      "校准器",
      "跃迁理论",
      "校准器"
    ],
    "capacity": 20,
    "wand": {
      "name": "跃迁理论 · 校准器",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "ADD_DEATH_TRIGGER",
      "DIGGER",
      "CIRCLE_SHAPE",
      "KANTELE_A",
      "LIGHT_BULLET",
      "LIGHT_BULLET",
      "ENERGY_SHIELD_SHOT",
      "SLOW_BULLET_TIMER",
      "CASTER_CAST",
      "TELEPORT_PROJECTILE_CLOSER",
      "DIVIDE_10",
      "DIVIDE_4",
      "DIVIDE_4",
      "ADD_TIMER",
      "IF_HP",
      "PHASING_ARC",
      "SPEED",
      "RESET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：如何理解跃迁魔杖",
      "section": "校准器"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：如何理解跃迁魔杖 / 校准器。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>使用了特殊校准器的定时能量球内在施法抓取的 NG 精准相位跃迁配置。</li><li>把两个火花弹放置在定时能量球左边的两个空位（就是现在这样）则向左跃迁，放置在右边的两个空位则向右跃迁。</li><li>依然会受到投射物排斥领域的干扰。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-222",
    "name": "跃迁理论 · 保持最大速度",
    "subtitle": "Wiki 公式 · 追加失效触发 + 逐渐加速 + 轻盈一击 ×2 + 延长存在时间 + …",
    "category": "跃迁",
    "difficulty": 4,
    "difficultyLabel": "高难",
    "tags": [
      "Wiki公式",
      "跃迁理论",
      "保持最大速度"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：如何理解跃迁魔杖",
      "保持最大速度",
      "保持最大速度",
      "跃迁理论",
      "保持最大速度"
    ],
    "capacity": 11,
    "wand": {
      "name": "跃迁理论 · 保持最大速度",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "ADD_DEATH_TRIGGER",
      "ACCELERATING_SHOT",
      "LIGHT_SHOT",
      "LIGHT_SHOT",
      "LIFETIME",
      "LIFETIME_DOWN",
      "LIGHTNING",
      "BURST_2",
      "DAMAGE",
      "SWAPPER_PROJECTILE",
      "EXPLODING_DEER"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：如何理解跃迁魔杖",
      "section": "保持最大速度"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：如何理解跃迁魔杖 / 保持最大速度。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>这样的配置还是有些过于昂贵，而且对于这样的成本而言 -1024 像素的误差也很大。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-223",
    "name": "跃迁理论 · 考虑空气阻力",
    "subtitle": "Wiki 公式 · 追加失效触发 + 轻盈一击 + 延长存在时间 + 闪电 + …",
    "category": "跃迁",
    "difficulty": 3,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "跃迁理论",
      "考虑空气阻力"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：如何理解跃迁魔杖",
      "考虑空气阻力",
      "考虑空气阻力",
      "跃迁理论",
      "考虑空气阻力"
    ],
    "capacity": 8,
    "wand": {
      "name": "跃迁理论 · 考虑空气阻力",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "ADD_DEATH_TRIGGER",
      "LIGHT_SHOT",
      "LIFETIME",
      "LIGHTNING",
      "BURST_2",
      "DAMAGE",
      "SWAPPER_PROJECTILE",
      "EXPLODING_DEER"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：如何理解跃迁魔杖",
      "section": "考虑空气阻力"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：如何理解跃迁魔杖 / 考虑空气阻力。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>这个配置足够简单，作为简单的配置误差也可以接受，整体上令人满意。</li><li>但要注意的是，魔杖有隐藏的速度倍率，它作为根施法块的速度乘数的初始值，会影响跃迁的距离。只有速度倍率为 1.0 的魔杖的跃迁距离才与我们的计算结果相符。</li><li>可以在外面套一层载体以规避魔杖的速度倍率的影响。</li><li>如果闪电弹通过负的阻力因子（使用了逐渐加速）达到并保持在了最大速度，那么闪电弹飞行的距离需要在达到最大速度的前后分段进行计算。这样的算法更加繁琐，而且也没有简单优美的结果，此处不多赘述。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-224",
    "name": "跃迁理论 · 完成速度触手跃迁配置 #1",
    "subtitle": "Wiki 公式 · 线性路径 + 归零 + 失效触发黑洞 + 三重施法 + …",
    "category": "跃迁",
    "difficulty": 4,
    "difficultyLabel": "高难",
    "tags": [
      "Wiki公式",
      "跃迁理论",
      "完成速度触手跃迁配置",
      "变体 #1"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：如何理解跃迁魔杖",
      "完成速度触手跃迁配置",
      "完成速度触手跃迁配置",
      "跃迁理论",
      "完成速度触手跃迁配置"
    ],
    "capacity": 16,
    "wand": {
      "name": "跃迁理论 · 完成速度触手跃迁配置 #1",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "LINE_ARC",
      "NOLLA",
      "BLACK_HOLE_DEATH_TRIGGER",
      "BURST_3",
      "ACCELERATING_SHOT",
      "EXPLOSIVE_PROJECTILE",
      "TENTACLE_TIMER",
      "CASTER_CAST",
      "TELEPORT_PROJECTILE_CLOSER",
      "DIVIDE_3",
      "DIVIDE_3",
      "DIVIDE_3",
      "DIVIDE_2",
      "DIVIDE_2",
      "FLY_UPWARDS",
      "RESET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：如何理解跃迁魔杖",
      "section": "完成速度触手跃迁配置"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：如何理解跃迁魔杖 / 完成速度触手跃迁配置。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>计算完毕，现在让我们来制作完整的速度触手跃迁配置。</li><li>配凑上下飞数量的方法与上面配凑相位数量的方法是相通的，我们更多需要注意的是修正的顺序问题。</li><li>载荷方面，定时触手会以 0 速释放载荷，所以它与内在施法抓取搭配良好。</li><li>我们还会再使用校准器，不过我们不能直接给触手添加水平路径或线性弧，而是把它们添加到一个失效触发投射物上，再让触手继承其方向，从而间接校准触手。这样做还能规避魔杖本身隐藏的速度倍率的影响。</li><li>上，再让触手继承其方向，从而间接校准触手。这样做还能规避魔杖本身隐藏的速度倍率的影响。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-225",
    "name": "跃迁理论 · 完成速度触手跃迁配置 #2",
    "subtitle": "Wiki 公式 · 线性路径 + 归零 + 延迟施法 + 轻盈一击 ×2 + …",
    "category": "跃迁",
    "difficulty": 4,
    "difficultyLabel": "高难",
    "tags": [
      "Wiki公式",
      "跃迁理论",
      "完成速度触手跃迁配置",
      "变体 #2"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：如何理解跃迁魔杖",
      "完成速度触手跃迁配置",
      "完成速度触手跃迁配置",
      "跃迁理论",
      "完成速度触手跃迁配置"
    ],
    "capacity": 15,
    "wand": {
      "name": "跃迁理论 · 完成速度触手跃迁配置 #2",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "LINE_ARC",
      "NOLLA",
      "DELAYED_SPELL",
      "LIGHT_SHOT",
      "LIGHT_SHOT",
      "ACCELERATING_SHOT",
      "TENTACLE_TIMER",
      "CASTER_CAST",
      "TELEPORT_PROJECTILE_CLOSER",
      "DIVIDE_3",
      "DIVIDE_4",
      "DIVIDE_3",
      "DIVIDE_3",
      "FLY_UPWARDS",
      "RESET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：如何理解跃迁魔杖",
      "section": "完成速度触手跃迁配置"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：如何理解跃迁魔杖 / 完成速度触手跃迁配置。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><p>原页面没有为这条公式提供独立的分段说明，请以 Wiki 原页面与法术数据为准。</p><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-226",
    "name": "跃迁理论 · 天赋影响 #1",
    "subtitle": "Wiki 公式 · 线性路径 + 失效触发黑洞 + 三重施法 + 逐渐加速 + …",
    "category": "跃迁",
    "difficulty": 4,
    "difficultyLabel": "高难",
    "tags": [
      "Wiki公式",
      "跃迁理论",
      "天赋影响",
      "变体 #1"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：如何理解跃迁魔杖",
      "天赋影响",
      "天赋影响",
      "跃迁理论",
      "天赋影响"
    ],
    "capacity": 16,
    "wand": {
      "name": "跃迁理论 · 天赋影响 #1",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "LINE_ARC",
      "BLACK_HOLE_DEATH_TRIGGER",
      "BURST_3",
      "ACCELERATING_SHOT",
      "EXPLOSIVE_PROJECTILE",
      "TENTACLE_TIMER",
      "CASTER_CAST",
      "TELEPORT_PROJECTILE_CLOSER",
      "DIVIDE_3",
      "DIVIDE_3",
      "DIVIDE_3",
      "DIVIDE_2",
      "DIVIDE_2",
      "FLY_UPWARDS",
      "RESET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：如何理解跃迁魔杖",
      "section": "天赋影响"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：如何理解跃迁魔杖 / 天赋影响。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>影响投射物速度乘数的天赋也会影响触手的速度，进而影响跃迁距离。这些天赋实际上都是额外修正，所以我们可以使用规避额外修正的方法来规避它们，最简单的办法就是使用其他类法术调用触手。当然，依然建议长线启动后不再获取这些天赋。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-227",
    "name": "跃迁理论 · 天赋影响 #2",
    "subtitle": "Wiki 公式 · 线性路径 + 归零 + 失效触发黑洞 + 三重施法 + …",
    "category": "跃迁",
    "difficulty": 5,
    "difficultyLabel": "终局",
    "tags": [
      "Wiki公式",
      "跃迁理论",
      "天赋影响",
      "变体 #2"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：如何理解跃迁魔杖",
      "天赋影响",
      "天赋影响",
      "跃迁理论",
      "天赋影响"
    ],
    "capacity": 17,
    "wand": {
      "name": "跃迁理论 · 天赋影响 #2",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "LINE_ARC",
      "NOLLA",
      "BLACK_HOLE_DEATH_TRIGGER",
      "BURST_3",
      "ADD_TIMER",
      "ACCELERATING_SHOT",
      "EXPLOSIVE_PROJECTILE",
      "TENTACLE_TIMER",
      "CASTER_CAST",
      "TELEPORT_PROJECTILE_CLOSER",
      "DIVIDE_3",
      "DIVIDE_3",
      "DIVIDE_3",
      "DIVIDE_2",
      "DIVIDE_2",
      "FLY_UPWARDS",
      "RESET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：如何理解跃迁魔杖",
      "section": "天赋影响"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：如何理解跃迁魔杖 / 天赋影响。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>用追加定时触发调用触手。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-228",
    "name": "跃迁理论 · 天赋影响 #3",
    "subtitle": "Wiki 公式 · 线性路径 + 归零 + 失效触发黑洞 + 三重施法 + …",
    "category": "跃迁",
    "difficulty": 5,
    "difficultyLabel": "终局",
    "tags": [
      "Wiki公式",
      "跃迁理论",
      "天赋影响",
      "变体 #3"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：如何理解跃迁魔杖",
      "天赋影响",
      "天赋影响",
      "跃迁理论",
      "天赋影响"
    ],
    "capacity": 17,
    "wand": {
      "name": "跃迁理论 · 天赋影响 #3",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "LINE_ARC",
      "NOLLA",
      "BLACK_HOLE_DEATH_TRIGGER",
      "BURST_3",
      "ACCELERATING_SHOT",
      "EXPLOSIVE_PROJECTILE",
      "GAMMA",
      "CASTER_CAST",
      "TELEPORT_PROJECTILE_CLOSER",
      "DIVIDE_3",
      "DIVIDE_3",
      "DIVIDE_3",
      "DIVIDE_2",
      "DIVIDE_2",
      "FLY_UPWARDS",
      "RESET",
      "TENTACLE_TIMER"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：如何理解跃迁魔杖",
      "section": "天赋影响"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：如何理解跃迁魔杖 / 天赋影响。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>用伽马调用触手。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-229",
    "name": "跃迁理论 · 镜像世界",
    "subtitle": "Wiki 公式 · 线性路径 + 归零 + 失效触发黑洞 + 三重施法 + …",
    "category": "跃迁",
    "difficulty": 4,
    "difficultyLabel": "高难",
    "tags": [
      "Wiki公式",
      "跃迁理论",
      "镜像世界"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：如何理解跃迁魔杖",
      "镜像世界",
      "镜像世界",
      "跃迁理论",
      "镜像世界"
    ],
    "capacity": 16,
    "wand": {
      "name": "跃迁理论 · 镜像世界",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "LINE_ARC",
      "NOLLA",
      "BLACK_HOLE_DEATH_TRIGGER",
      "BURST_3",
      "TENTACLE_TIMER",
      "CASTER_CAST",
      "TELEPORT_PROJECTILE_CLOSER",
      "DIVIDE_3",
      "DIVIDE_3",
      "DIVIDE_3",
      "DIVIDE_2",
      "DIVIDE_2",
      "FLY_UPWARDS",
      "RESET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：如何理解跃迁魔杖",
      "section": "镜像世界"
    },
    "refs": [
      {
        "page": "专家攻略：如何理解跃迁魔杖",
        "section": "实体复制的其他注意事项"
      }
    ],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：如何理解跃迁魔杖 / 镜像世界。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>如果你在使用上面那个逐渐加速+易爆+ 54 个上下飞的速度触手时忘记装逐渐加速和易爆了，那么你将会跃迁到 4.17 个 NG 平行世界外，此时不能立刻跃迁回去，应该在重启游戏后再跃迁回去，否则游戏有极大概率会崩溃，原理见后文。</li><li>这是一个跃迁 4.17 个 NG 平行世界的速度触手跃迁杖，实际上就是上面的速度触手跃迁忘记装逐渐加速和易爆了。 * 往返跃迁一次有极大概率导致游戏崩溃。</li></ul><div class=\"rules\" style=\"font-size:10px;color:#7f9a9c\">其他收录来源：专家攻略：如何理解跃迁魔杖 / 实体复制的其他注意事项。</div><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-230",
    "name": "法术搭配 · 治疗弹 #1",
    "subtitle": "Wiki 公式 · 治疗魔弹",
    "category": "生存",
    "difficulty": 1,
    "difficultyLabel": "入门",
    "tags": [
      "Wiki公式",
      "法术搭配",
      "示例 17",
      "变体 #1"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "基础攻略：法术搭配",
      "治疗法术 / 示例 17：治疗弹",
      "治疗法术",
      "治疗弹",
      "法术搭配",
      "治疗弹"
    ],
    "capacity": 1,
    "wand": {
      "name": "法术搭配 · 治疗弹 #1",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "HEAL_BULLET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "基础攻略：法术搭配",
      "section": "治疗法术 / 示例 17：治疗弹"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>基础攻略：法术搭配 / 治疗法术 / 示例 17：治疗弹。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>最简单的方法是朝圣山的水池射击并跳进水里接住它。也可以丢给人形敌人让它们攻击你。</li><li>拥有 狂暴 能使它的治疗量翻倍。</li><li>减伤或增伤修正不能增加它的治疗量，因为你修改的是它的其他伤害类型的伤害，而没有修改它的 治疗伤害。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-231",
    "name": "法术搭配 · 治疗弹 #2",
    "subtitle": "Wiki 公式 · 二重施法 + 小传送弹 + 治疗魔弹",
    "category": "生存",
    "difficulty": 1,
    "difficultyLabel": "入门",
    "tags": [
      "Wiki公式",
      "法术搭配",
      "示例 17",
      "变体 #2"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "基础攻略：法术搭配",
      "治疗法术 / 示例 17：治疗弹",
      "治疗法术",
      "治疗弹",
      "法术搭配",
      "治疗弹"
    ],
    "capacity": 3,
    "wand": {
      "name": "法术搭配 · 治疗弹 #2",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_2",
      "TELEPORT_PROJECTILE_SHORT",
      "HEAL_BULLET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "基础攻略：法术搭配",
      "section": "治疗法术 / 示例 17：治疗弹"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>基础攻略：法术搭配 / 治疗法术 / 示例 17：治疗弹。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>最常用的吃治疗魔弹手段，和小传送魔弹一同使用，利用速度差吃到治疗魔弹。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-232",
    "name": "法术搭配 · 治疗弹 #3",
    "subtitle": "Wiki 公式 · 回旋镖 + 治疗魔弹",
    "category": "生存",
    "difficulty": 1,
    "difficultyLabel": "入门",
    "tags": [
      "Wiki公式",
      "法术搭配",
      "示例 17",
      "变体 #3"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "基础攻略：法术搭配",
      "治疗法术 / 示例 17：治疗弹",
      "治疗法术",
      "治疗弹",
      "法术搭配",
      "治疗弹"
    ],
    "capacity": 2,
    "wand": {
      "name": "法术搭配 · 治疗弹 #3",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "HOMING_SHOOTER",
      "HEAL_BULLET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "基础攻略：法术搭配",
      "section": "治疗法术 / 示例 17：治疗弹"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>基础攻略：法术搭配 / 治疗法术 / 示例 17：治疗弹。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>通过回旋镖修正让治疗魔弹飞回来，有时治疗魔弹速度太快不足以飞回来，也可以朝圣山水池中射击使它减速。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-233",
    "name": "法术搭配 · 治疗弹 #4",
    "subtitle": "Wiki 公式 · 穿刺 + 治疗魔弹",
    "category": "生存",
    "difficulty": 1,
    "difficultyLabel": "入门",
    "tags": [
      "Wiki公式",
      "法术搭配",
      "示例 17",
      "变体 #4"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "基础攻略：法术搭配",
      "治疗法术 / 示例 17：治疗弹",
      "治疗法术",
      "治疗弹",
      "法术搭配",
      "治疗弹"
    ],
    "capacity": 2,
    "wand": {
      "name": "法术搭配 · 治疗弹 #4",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "PIERCING_SHOT",
      "HEAL_BULLET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "基础攻略：法术搭配",
      "section": "治疗法术 / 示例 17：治疗弹"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>基础攻略：法术搭配 / 治疗法术 / 示例 17：治疗弹。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>穿刺魔弹会使投射物在击中敌人和地形时不失效，所以你可以把治疗魔弹射到平地上再走上去。不过，穿刺魔弹需要 1 帧来生效，不能怼墙射击。</li><li>此时治疗魔弹每帧会治疗你，可获得的治疗量大大提升。注意：游戏特性会使得静止的治疗魔弹因为和你的碰撞箱相互作用而不断向左侧移动，跟着它向左微移可以获取更多的治疗量。</li><li>延长存在时间的修正会很有用，但无害化不行，因为它会让 治疗伤害也归零。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-234",
    "name": "法术搭配 · 治疗弹 #5",
    "subtitle": "Wiki 公式 · 触发火花弹 + 治疗魔弹",
    "category": "生存",
    "difficulty": 1,
    "difficultyLabel": "入门",
    "tags": [
      "Wiki公式",
      "法术搭配",
      "示例 17",
      "变体 #5"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "基础攻略：法术搭配",
      "治疗法术 / 示例 17：治疗弹",
      "治疗法术",
      "治疗弹",
      "法术搭配",
      "治疗弹"
    ],
    "capacity": 2,
    "wand": {
      "name": "法术搭配 · 治疗弹 #5",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "LIGHT_BULLET_TRIGGER",
      "HEAL_BULLET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "基础攻略：法术搭配",
      "section": "治疗法术 / 示例 17：治疗弹"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>基础攻略：法术搭配 / 治疗法术 / 示例 17：治疗弹。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>用触发投射物朝水平或竖直的墙体射击，治疗魔弹会弹回来击中你。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-235",
    "name": "法术搭配 · 治疗弹 #6",
    "subtitle": "Wiki 公式 · 定时火花弹 + 阵型 - 前后 + 治疗魔弹 + 火花弹",
    "category": "生存",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "法术搭配",
      "示例 17",
      "变体 #6"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "基础攻略：法术搭配",
      "治疗法术 / 示例 17：治疗弹",
      "治疗法术",
      "治疗弹",
      "法术搭配",
      "治疗弹"
    ],
    "capacity": 4,
    "wand": {
      "name": "法术搭配 · 治疗弹 #6",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "LIGHT_BULLET_TIMER",
      "I_SHAPE",
      "HEAL_BULLET",
      "LIGHT_BULLET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "基础攻略：法术搭配",
      "section": "治疗法术 / 示例 17：治疗弹"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>基础攻略：法术搭配 / 治疗法术 / 示例 17：治疗弹。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>利用阵型机制让治疗弹反向发射击中你，使用时需要足够开阔的空间。</li><li>阵型 - 前后可以更换为阵型 - 五边形或阵型 - 六边形。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-236",
    "name": "法术搭配 · 治疗弹 #7",
    "subtitle": "Wiki 公式 · 穿刺 + 连锁 ×2 + 回旋镖 + 穿透射击 + …",
    "category": "生存",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "法术搭配",
      "示例 17",
      "变体 #7"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "基础攻略：法术搭配",
      "治疗法术 / 示例 17：治疗弹",
      "治疗法术",
      "治疗弹",
      "法术搭配",
      "治疗弹"
    ],
    "capacity": 6,
    "wand": {
      "name": "法术搭配 · 治疗弹 #7",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "PIERCING_SHOT",
      "CHAIN_SHOT",
      "CHAIN_SHOT",
      "HOMING_SHOOTER",
      "CLIPPING_SHOT",
      "HEAL_BULLET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "基础攻略：法术搭配",
      "section": "治疗法术 / 示例 17：治疗弹"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>基础攻略：法术搭配 / 治疗法术 / 示例 17：治疗弹。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><p>原页面没有为这条公式提供独立的分段说明，请以 Wiki 原页面与法术数据为准。</p><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-237",
    "name": "法术搭配 · 治疗弹 #8",
    "subtitle": "Wiki 公式 · 穿刺 + 穿透射击 + 回旋镖 + 二重施法 + …",
    "category": "生存",
    "difficulty": 3,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "法术搭配",
      "示例 17",
      "变体 #8"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "基础攻略：法术搭配",
      "治疗法术 / 示例 17：治疗弹",
      "治疗法术",
      "治疗弹",
      "法术搭配",
      "治疗弹"
    ],
    "capacity": 7,
    "wand": {
      "name": "法术搭配 · 治疗弹 #8",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "PIERCING_SHOT",
      "CLIPPING_SHOT",
      "HOMING_SHOOTER",
      "BURST_2",
      "HEAL_BULLET",
      "DRAW_RANDOM",
      "CHAIN_SHOT"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "基础攻略：法术搭配",
      "section": "治疗法术 / 示例 17：治疗弹"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>基础攻略：法术搭配 / 治疗法术 / 示例 17：治疗弹。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>射击时有1/15的概率产生一枚永久跟随、可以穿墙的治疗魔弹，这可以一直为你提供治疗。不过，你重启游戏时有很大概率失效。</li><li>使用了两个连锁法术修正来永久化治疗魔弹，数量不足时可以用复制随机法术来补足。</li><li>穿透射击可以不用，但那样它很容易卡地形。回旋镖也可以不用，但那样它不会跟着你，离开太远之后再回来它也有很大概率失效。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-238",
    "name": "法术搭配 · 治疗弹 #9",
    "subtitle": "Wiki 公式 · 复制随机法术 + 治疗魔弹",
    "category": "生存",
    "difficulty": 1,
    "difficultyLabel": "入门",
    "tags": [
      "Wiki公式",
      "法术搭配",
      "示例 17",
      "变体 #9"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "基础攻略：法术搭配",
      "治疗法术 / 示例 17：治疗弹",
      "治疗法术",
      "治疗弹",
      "法术搭配",
      "治疗弹"
    ],
    "capacity": 2,
    "wand": {
      "name": "法术搭配 · 治疗弹 #9",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "DRAW_RANDOM",
      "HEAL_BULLET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "基础攻略：法术搭配",
      "section": "治疗法术 / 示例 17：治疗弹"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>基础攻略：法术搭配 / 治疗法术 / 示例 17：治疗弹。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>如果你有汇聚法术、回旋法术或饥饿幽灵的buff，那么治疗魔弹会对你造成伤害，可以使用规避额外修正的方法来规避。</li><li>也可以使用减少伤害的修正（如轻盈一击和穿刺魔弹）减少伤害。</li><li>还可以使用神佑魔药来规避伤害，它不会阻挡 治疗伤害。</li><li>致命治愈（俗称红治疗）是一种更加复杂的治疗法术，需要启用友伤或者把它丢给人形敌人（席西治疗兵除外）来让它攻击你才能受到治疗，并且你还得想办法扛住它30的伤害。它通过 再生 buff百分比回血，每一层buff能在 2.8 秒内为你恢复 28% 的血量，最多叠加 6 层。</li><li>通常使用以下两种法术开启友伤：</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-239",
    "name": "法术搭配 · 安全吃到致命治愈 #1",
    "subtitle": "Wiki 公式 · 无害化 + 穿刺 + 致命治愈",
    "category": "生存",
    "difficulty": 1,
    "difficultyLabel": "入门",
    "tags": [
      "Wiki公式",
      "法术搭配",
      "示例 18",
      "变体 #1"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "基础攻略：法术搭配",
      "治疗法术 / 示例 18：安全吃到致命治愈",
      "治疗法术",
      "安全吃到致命治愈",
      "法术搭配",
      "安全吃到致命治愈"
    ],
    "capacity": 3,
    "wand": {
      "name": "法术搭配 · 安全吃到致命治愈 #1",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "ZERO_DAMAGE",
      "PIERCING_SHOT",
      "ANTIHEAL"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "基础攻略：法术搭配",
      "section": "治疗法术 / 示例 18：安全吃到致命治愈"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>基础攻略：法术搭配 / 治疗法术 / 示例 18：安全吃到致命治愈。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>无害化是可以使用的，致命治愈是通过buff为你提供治疗。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-240",
    "name": "法术搭配 · 安全吃到致命治愈 #2",
    "subtitle": "Wiki 公式 · 穿刺 ×2 + 致命治愈",
    "category": "生存",
    "difficulty": 1,
    "difficultyLabel": "入门",
    "tags": [
      "Wiki公式",
      "法术搭配",
      "示例 18",
      "变体 #2"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "基础攻略：法术搭配",
      "治疗法术 / 示例 18：安全吃到致命治愈",
      "治疗法术",
      "安全吃到致命治愈",
      "法术搭配",
      "安全吃到致命治愈"
    ],
    "capacity": 3,
    "wand": {
      "name": "法术搭配 · 安全吃到致命治愈 #2",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "PIERCING_SHOT",
      "PIERCING_SHOT",
      "ANTIHEAL"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "基础攻略：法术搭配",
      "section": "治疗法术 / 示例 18：安全吃到致命治愈"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>基础攻略：法术搭配 / 治疗法术 / 示例 18：安全吃到致命治愈。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><p>原页面没有为这条公式提供独立的分段说明，请以 Wiki 原页面与法术数据为准。</p><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-241",
    "name": "法术搭配 · 安全吃到致命治愈 #3",
    "subtitle": "Wiki 公式 · 二重施法 + 致命治愈 + 复制随机法术 + 穿刺",
    "category": "生存",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "法术搭配",
      "示例 18",
      "变体 #3"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "基础攻略：法术搭配",
      "治疗法术 / 示例 18：安全吃到致命治愈",
      "治疗法术",
      "安全吃到致命治愈",
      "法术搭配",
      "安全吃到致命治愈"
    ],
    "capacity": 4,
    "wand": {
      "name": "法术搭配 · 安全吃到致命治愈 #3",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_2",
      "ANTIHEAL",
      "DRAW_RANDOM",
      "PIERCING_SHOT"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "基础攻略：法术搭配",
      "section": "治疗法术 / 示例 18：安全吃到致命治愈"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>基础攻略：法术搭配 / 治疗法术 / 示例 18：安全吃到致命治愈。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>添加减少伤害的修正（如轻盈一击或另一个穿刺魔弹）也可以。</li><li>可以利用复制随机法术来获取第二个穿刺魔弹的减伤。复制随机法术可以更换为复制随机法术三次和复制三个随机法术。</li><li>同样可以使用神佑魔药来规避伤害，它不会阻挡buff的治疗效果。</li><li>活力之环（俗称治疗环）的类型是静态投射物，它不会自然生成在魔杖里（始终释放除外），通常只能从圣山、野外的法术商店或眼睛房间中获取，因此相对稀有。它的中心可以造成 治疗伤害，中心和环范围也可以提供 再生 buff百分比回血，能在 2.5 秒内为你恢复 25% 的血量，不能叠加。</li><li>如果站在环中心，那么环中心能反复为你刷新buff时长，最多为你恢复约2/3的血量。所以最好在平地上水平释放，再走到活力之环的中间，或者使用内在施法或回旋镖。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-242",
    "name": "法术搭配 · 延长黑洞的开路距离 #1",
    "subtitle": "Wiki 公式 · 轻盈一击 + 黑洞 ×2",
    "category": "功能",
    "difficulty": 1,
    "difficultyLabel": "入门",
    "tags": [
      "Wiki公式",
      "法术搭配",
      "示例 15",
      "变体 #1"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "基础攻略：法术搭配",
      "开路法术 / 示例 15：延长黑洞的开路距离",
      "开路法术",
      "延长黑洞的开路距离",
      "法术搭配",
      "延长黑洞的开路距离"
    ],
    "capacity": 3,
    "wand": {
      "name": "法术搭配 · 延长黑洞的开路距离 #1",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "LIGHT_SHOT",
      "BLACK_HOLE",
      "BLACK_HOLE"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "基础攻略：法术搭配",
      "section": "开路法术 / 示例 15：延长黑洞的开路距离"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>基础攻略：法术搭配 / 开路法术 / 示例 15：延长黑洞的开路距离。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>使用轻盈一击修正黑洞，有非常优秀的开路效果。</li><li>如果连续施法两次，那么会释放出一个有加速修正的黑洞和一个没加速修正的黑洞；而如果每次施法后切换到其他魔杖再切回来，那么每个黑洞都吃到加速修正，这就是手动切杖，是非常实用的技巧。</li><li>轻盈一击改为 1 到 2 个加速也可以，但速度略慢一些。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-243",
    "name": "法术搭配 · 延长黑洞的开路距离 #2",
    "subtitle": "Wiki 公式 · 逐渐加速 + 黑洞",
    "category": "功能",
    "difficulty": 1,
    "difficultyLabel": "入门",
    "tags": [
      "Wiki公式",
      "法术搭配",
      "示例 15",
      "变体 #2"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "基础攻略：法术搭配",
      "开路法术 / 示例 15：延长黑洞的开路距离",
      "开路法术",
      "延长黑洞的开路距离",
      "法术搭配",
      "延长黑洞的开路距离"
    ],
    "capacity": 2,
    "wand": {
      "name": "法术搭配 · 延长黑洞的开路距离 #2",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "ACCELERATING_SHOT",
      "BLACK_HOLE"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "基础攻略：法术搭配",
      "section": "开路法术 / 示例 15：延长黑洞的开路距离"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>基础攻略：法术搭配 / 开路法术 / 示例 15：延长黑洞的开路距离。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>使用逐渐加速也可以大幅度提高黑洞的开路距离，甚至比轻盈一击更长。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-244",
    "name": "法术搭配 · 延长黑洞的开路距离 #3",
    "subtitle": "Wiki 公式 · 无害化 + 延长存在时间 + 黑洞",
    "category": "功能",
    "difficulty": 1,
    "difficultyLabel": "入门",
    "tags": [
      "Wiki公式",
      "法术搭配",
      "示例 15",
      "变体 #3"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "基础攻略：法术搭配",
      "开路法术 / 示例 15：延长黑洞的开路距离",
      "开路法术",
      "延长黑洞的开路距离",
      "法术搭配",
      "延长黑洞的开路距离"
    ],
    "capacity": 3,
    "wand": {
      "name": "法术搭配 · 延长黑洞的开路距离 #3",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "ZERO_DAMAGE",
      "LIFETIME",
      "BLACK_HOLE"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "基础攻略：法术搭配",
      "section": "开路法术 / 示例 15：延长黑洞的开路距离"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>基础攻略：法术搭配 / 开路法术 / 示例 15：延长黑洞的开路距离。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>通过无害化、延长存在时间增加黑洞的存在时间，也能延长开路距离，但这样开路速度相对较慢。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-245",
    "name": "法术搭配 · 延长黑洞的开路距离 #4",
    "subtitle": "Wiki 公式 · 连锁 + 黑洞",
    "category": "功能",
    "difficulty": 1,
    "difficultyLabel": "入门",
    "tags": [
      "Wiki公式",
      "法术搭配",
      "示例 15",
      "变体 #4"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "基础攻略：法术搭配",
      "开路法术 / 示例 15：延长黑洞的开路距离",
      "开路法术",
      "延长黑洞的开路距离",
      "法术搭配",
      "延长黑洞的开路距离"
    ],
    "capacity": 2,
    "wand": {
      "name": "法术搭配 · 延长黑洞的开路距离 #4",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "CHAIN_SHOT",
      "BLACK_HOLE"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "基础攻略：法术搭配",
      "section": "开路法术 / 示例 15：延长黑洞的开路距离"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>基础攻略：法术搭配 / 开路法术 / 示例 15：延长黑洞的开路距离。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>使用连锁法术大幅增加黑洞的开路距离。连锁法术生效时也会在一定程度上补偿黑洞的速度，使黑洞越来越快。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-246",
    "name": "法术搭配 · 延长黑洞的开路距离 #5",
    "subtitle": "Wiki 公式 · 下方向拉帕 + 黑洞",
    "category": "功能",
    "difficulty": 1,
    "difficultyLabel": "入门",
    "tags": [
      "Wiki公式",
      "法术搭配",
      "示例 15",
      "变体 #5"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "基础攻略：法术搭配",
      "开路法术 / 示例 15：延长黑洞的开路距离",
      "开路法术",
      "延长黑洞的开路距离",
      "法术搭配",
      "延长黑洞的开路距离"
    ],
    "capacity": 2,
    "wand": {
      "name": "法术搭配 · 延长黑洞的开路距离 #5",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "LARPA_DOWNWARDS",
      "BLACK_HOLE"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "基础攻略：法术搭配",
      "section": "开路法术 / 示例 15：延长黑洞的开路距离"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>基础攻略：法术搭配 / 开路法术 / 示例 15：延长黑洞的开路距离。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>使用向下拉帕可以让黑洞向下射出高速的复制品。</li><li>如果向上开路，可以替换为向上拉帕。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-247",
    "name": "法术搭配 · 物质吞噬者 #1",
    "subtitle": "Wiki 公式 · 物质吞噬者 + 能量球",
    "category": "功能",
    "difficulty": 1,
    "difficultyLabel": "入门",
    "tags": [
      "Wiki公式",
      "法术搭配",
      "示例 16",
      "变体 #1"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "基础攻略：法术搭配",
      "开路法术 / 示例 16：物质吞噬者",
      "开路法术",
      "物质吞噬者",
      "法术搭配",
      "物质吞噬者"
    ],
    "capacity": 2,
    "wand": {
      "name": "法术搭配 · 物质吞噬者 #1",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "MATTER_EATER",
      "SLOW_BULLET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "基础攻略：法术搭配",
      "section": "开路法术 / 示例 16：物质吞噬者"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>基础攻略：法术搭配 / 开路法术 / 示例 16：物质吞噬者。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>物质吞噬者适合与弹速偏慢的投射物搭配，太快的投射物容易撞墙失效。</li><li>除了能量球，黏液球、火焰喷射器等也是不错的选择。</li><li>如果向下开路，休眠晶体、不稳晶体、召唤鹿诱饵等也可以用，但由于物质吞噬者会限制最大存在时间为 150 到 250 帧（ 2.5 到约 4.17 秒），所以不能无限向下开路。</li><li>物质吞噬者生效需要时间，怼墙使用很容易导致投射物在物质吞噬者生效之前就撞墙失效。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-248",
    "name": "法术搭配 · 物质吞噬者 #2",
    "subtitle": "Wiki 公式 · 物质吞噬者 + 远程施法",
    "category": "功能",
    "difficulty": 1,
    "difficultyLabel": "入门",
    "tags": [
      "Wiki公式",
      "法术搭配",
      "示例 16",
      "变体 #2"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "基础攻略：法术搭配",
      "开路法术 / 示例 16：物质吞噬者",
      "开路法术",
      "物质吞噬者",
      "法术搭配",
      "物质吞噬者"
    ],
    "capacity": 2,
    "wand": {
      "name": "法术搭配 · 物质吞噬者 #2",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "MATTER_EATER",
      "LONG_DISTANCE_CAST"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "基础攻略：法术搭配",
      "section": "开路法术 / 示例 16：物质吞噬者"
    },
    "refs": [
      {
        "page": "专家攻略：从手牌中弃牌",
        "section": "利用常规弃牌机制获得无限次数修正 / 示例 1"
      }
    ],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>基础攻略：法术搭配 / 开路法术 / 示例 16：物质吞噬者。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>游戏中有一个特性：如果一次施法中没有释放任何的投射物、静态投射物和材料类型的法术，那么本次施法的修正法术不会消耗次数。</li><li>利用实用类型的远距离施放白嫖物质吞噬者。</li></ul><div class=\"rules\" style=\"font-size:10px;color:#7f9a9c\">其他收录来源：专家攻略：从手牌中弃牌 / 利用常规弃牌机制获得无限次数修正 / 示例 1。</div><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-249",
    "name": "法术搭配 · 物质吞噬者 #3",
    "subtitle": "Wiki 公式 · 物质吞噬者 + 复制随机法术 + 能量球",
    "category": "功能",
    "difficulty": 1,
    "difficultyLabel": "入门",
    "tags": [
      "Wiki公式",
      "法术搭配",
      "示例 16",
      "变体 #3"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "基础攻略：法术搭配",
      "开路法术 / 示例 16：物质吞噬者",
      "开路法术",
      "物质吞噬者",
      "法术搭配",
      "物质吞噬者"
    ],
    "capacity": 3,
    "wand": {
      "name": "法术搭配 · 物质吞噬者 #3",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "MATTER_EATER",
      "DRAW_RANDOM",
      "SLOW_BULLET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "基础攻略：法术搭配",
      "section": "开路法术 / 示例 16：物质吞噬者"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>基础攻略：法术搭配 / 开路法术 / 示例 16：物质吞噬者。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>利用其他类型复制随机法术复制能量球，这样也不会消耗物质吞噬者的次数。</li><li>第一次施法会释放一个带有物质吞噬者的能量球，第二次则是不带有修正的能量球，你可以用上面提到的手动切杖的技巧来只发射带有物质吞噬者的能量球。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-250",
    "name": "法杖机制 · 非乱序和乱序法杖 #1",
    "subtitle": "Wiki 公式 · 能量球 + 弹跳绿豆 + 火花弹 + 魔法弹",
    "category": "机制",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "法杖机制",
      "非乱序和乱序法杖",
      "变体 #1"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "基础攻略：法杖机制指南",
      "非乱序和乱序法杖",
      "非乱序和乱序法杖",
      "法杖机制",
      "非乱序和乱序法杖"
    ],
    "capacity": 4,
    "wand": {
      "name": "法杖机制 · 非乱序和乱序法杖 #1",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "SLOW_BULLET",
      "RUBBER_BALL",
      "LIGHT_BULLET",
      "HEAVY_BULLET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "基础攻略：法杖机制指南",
      "section": "非乱序和乱序法杖"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>基础攻略：法杖机制指南 / 非乱序和乱序法杖。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>这样的法杖第一次施法会施放一个能量球，接下来三次分别是弹跳爆发、火花弹、魔法弹。随后法杖进入充能，重新装填所有法术，之后又从头开始。手持这根法杖时，切换到别的法杖或者物品再切回这根法杖也会立即重新装填它，并且不需要任何时间，用这个技巧可以规避法杖重新装填时所要消耗的充能时间。</li><li>而对于同样构筑的一根乱序法杖，则会在法杖装填时打乱所有的法术，意味着所有的法术都是按照随机的顺序施放的。所有法术都被施放后，法杖充能并重新开始：</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-251",
    "name": "法杖机制 · 非乱序和乱序法杖 #2",
    "subtitle": "Wiki 公式 · 能量球 + 弹跳绿豆 + 火花弹 + 魔法弹",
    "category": "机制",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "法杖机制",
      "非乱序和乱序法杖",
      "变体 #2"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "基础攻略：法杖机制指南",
      "非乱序和乱序法杖",
      "非乱序和乱序法杖",
      "法杖机制",
      "非乱序和乱序法杖"
    ],
    "capacity": 4,
    "wand": {
      "name": "法杖机制 · 非乱序和乱序法杖 #2",
      "shuffle": true,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "SLOW_BULLET",
      "RUBBER_BALL",
      "LIGHT_BULLET",
      "HEAVY_BULLET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "基础攻略：法杖机制指南",
      "section": "非乱序和乱序法杖"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>基础攻略：法杖机制指南 / 非乱序和乱序法杖。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><p>原页面没有为这条公式提供独立的分段说明，请以 Wiki 原页面与法术数据为准。</p><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-252",
    "name": "法杖机制 · 加入修正",
    "subtitle": "Wiki 公式 · 能量球 + 加速 + 弹跳绿豆 + 伤害增强 + …",
    "category": "机制",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "法杖机制",
      "加入修正"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "基础攻略：法杖机制指南",
      "加入修正",
      "加入修正",
      "法杖机制",
      "加入修正"
    ],
    "capacity": 6,
    "wand": {
      "name": "法杖机制 · 加入修正",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "SLOW_BULLET",
      "SPEED",
      "RUBBER_BALL",
      "DAMAGE",
      "FIRE_TRAIL",
      "LIGHT_BULLET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "基础攻略：法杖机制指南",
      "section": "加入修正"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>基础攻略：法杖机制指南 / 加入修正。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>在这个例子中（注意这是一根非乱序法杖），其施法顺序如下：</li><li>第一次施法，施放不带任何其它效果的能量球。</li><li>第二次施法，施放受加速修正影响的弹跳爆发。</li><li>最后一次施法，施放拥有伤害增强修正和火焰轨迹修正效果的火花弹。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-253",
    "name": "法杖机制 · 加入多重施法",
    "subtitle": "Wiki 公式 · 三重施法 + 弹性能量球 + 弹跳绿豆 + 火花弹",
    "category": "机制",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "法杖机制",
      "加入多重施法"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "基础攻略：法杖机制指南",
      "加入多重施法",
      "加入多重施法",
      "法杖机制",
      "加入多重施法"
    ],
    "capacity": 4,
    "wand": {
      "name": "法杖机制 · 加入多重施法",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_3",
      "BOUNCY_ORB",
      "RUBBER_BALL",
      "LIGHT_BULLET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "基础攻略：法杖机制指南",
      "section": "加入多重施法"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>基础攻略：法杖机制指南 / 加入多重施法。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>在这个例子中，非乱序法杖会从左至右施放，当施放三重施法后，便会将之后的三个法术一并施放（即同时施放能量球体、弹跳爆发和火花弹），随后魔杖充能并重新装填。</li><li>你也许注意到示例模板中的 “法术数/施放” 这个属性。它的作用与多重施法类似。如果其数值为2或更高，则每次施法都会同时施放多个法术。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-254",
    "name": "法杖机制 · 乱序的多重施法",
    "subtitle": "Wiki 公式 · 三重施法 + 能量球 + 弹跳绿豆 + 火花弹",
    "category": "机制",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "法杖机制",
      "乱序的多重施法"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "基础攻略：法杖机制指南",
      "乱序的多重施法",
      "乱序的多重施法",
      "法杖机制",
      "乱序的多重施法"
    ],
    "capacity": 4,
    "wand": {
      "name": "法杖机制 · 乱序的多重施法",
      "shuffle": true,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_3",
      "SLOW_BULLET",
      "RUBBER_BALL",
      "LIGHT_BULLET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "基础攻略：法杖机制指南",
      "section": "乱序的多重施法"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>基础攻略：法杖机制指南 / 乱序的多重施法。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>如果运气好，第一个法术刚好是三重施法，那么和非乱序杖的效果没有区别，因为三个法术是同时施放的。</li><li>多重法术弹跳爆发火花弹能量球</li><li>多重法术能量球火花弹弹跳爆发</li><li>如果三重施法不在第一位，那么情况就大不相同了。比如下面这个情况：</li><li>火花弹多重法术弹跳爆发能量球</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-255",
    "name": "法杖机制 · 触发与定时 #1",
    "subtitle": "Wiki 公式 · 能量球 + 触发火花弹 + 弹性能量球 + 分裂弹",
    "category": "机制",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "法杖机制",
      "触发与定时",
      "变体 #1"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "基础攻略：法杖机制指南",
      "触发与定时",
      "触发与定时",
      "法杖机制",
      "触发与定时"
    ],
    "capacity": 4,
    "wand": {
      "name": "法杖机制 · 触发与定时 #1",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "SLOW_BULLET",
      "LIGHT_BULLET_TRIGGER",
      "BOUNCY_ORB",
      "SPITTER"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "基础攻略：法杖机制指南",
      "section": "触发与定时"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>基础攻略：法杖机制指南 / 触发与定时。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>在这根非乱序法杖中，会以以下顺序施放法术：</li><li>第一次施法，施放能量球。</li><li>第二次施法，施放触发火花弹，寻找并记录这之后的弹性能量球法术（在触发火花弹击中敌人或者地形时，在触发火花弹击中的位置施放一个弹性能量球）。</li><li>最后，施放分裂弹。</li><li>法杖充能并重新装填。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-256",
    "name": "法杖机制 · 触发与定时 #2",
    "subtitle": "Wiki 公式 · 分裂弹 + 能量球 + 弹性能量球 + 触发火花弹",
    "category": "机制",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "法杖机制",
      "触发与定时",
      "变体 #2"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "基础攻略：法杖机制指南",
      "触发与定时",
      "触发与定时",
      "法杖机制",
      "触发与定时"
    ],
    "capacity": 4,
    "wand": {
      "name": "法杖机制 · 触发与定时 #2",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "SPITTER",
      "SLOW_BULLET",
      "BOUNCY_ORB",
      "LIGHT_BULLET_TRIGGER"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "基础攻略：法杖机制指南",
      "section": "触发与定时"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>基础攻略：法杖机制指南 / 触发与定时。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>施放分裂弹。</li><li>施放能量球体。</li><li>施放能量球。</li><li>施放触发火花弹。此时法杖所有法术都被施放过，触发火花弹寻找并记录已释放的一个随机法术（分裂弹、能量球体或能量球）。</li><li>法杖充能。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-257",
    "name": "法杖机制 · 将所有结合到一起 #1",
    "subtitle": "Wiki 公式 · 触发魔法箭 + 火焰轨迹 + 三重散射施法 + 泡泡火花 ×3",
    "category": "机制",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "法杖机制",
      "将所有结合到一起",
      "变体 #1"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "基础攻略：法杖机制指南",
      "将所有结合到一起",
      "将所有结合到一起",
      "法杖机制",
      "将所有结合到一起"
    ],
    "capacity": 6,
    "wand": {
      "name": "法杖机制 · 将所有结合到一起 #1",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BULLET_TRIGGER",
      "FIRE_TRAIL",
      "SCATTER_3",
      "BUBBLESHOT",
      "BUBBLESHOT",
      "BUBBLESHOT"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "基础攻略：法杖机制指南",
      "section": "将所有结合到一起"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>基础攻略：法杖机制指南 / 将所有结合到一起。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>这个魔杖和之前的有些小区别，其设计思路是在命中的区域内造成大量伤害。用这根魔杖射击的效果如下：</li><li>首先发射一个触发魔法箭，命中时施放三个分散的具有火焰轨迹修正的泡泡火花。三重散射施法增加10°散射（泡泡火花自身具有+23°散射），使泡泡火花向四周飞去。这个例子展现了触发与多重施法，修正与多重施法的互动。同时这是一种不错的早期构筑，拥有较低的法力消耗和客观的伤害。</li><li>然而，游戏早期往往难以找到有6格容量且属性较好的的非乱序法杖，你也可以在乱序法杖上使用这一种构筑：</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-258",
    "name": "法杖机制 · 将所有结合到一起 #2",
    "subtitle": "Wiki 公式 · 燃烧轨迹 + 二重施法 + 火花弹 ×2",
    "category": "机制",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "法杖机制",
      "将所有结合到一起",
      "变体 #2"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "基础攻略：法杖机制指南",
      "将所有结合到一起",
      "将所有结合到一起",
      "法杖机制",
      "将所有结合到一起"
    ],
    "capacity": 4,
    "wand": {
      "name": "法杖机制 · 将所有结合到一起 #2",
      "shuffle": true,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURN_TRAIL",
      "BURST_2",
      "LIGHT_BULLET",
      "LIGHT_BULLET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "基础攻略：法杖机制指南",
      "section": "将所有结合到一起"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>基础攻略：法杖机制指南 / 将所有结合到一起。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>这个法杖会同时发射两个带有燃烧轨迹的火花弹，或者有时发射一个有或无修正的火花弹。乱序法杖更难稳定达成你想要的效果，但是由于其通常比非乱序法杖拥有更高的射速和法力等属性，可以弥补不稳定的缺点，比如可以在第一层可经常发现的金色法杖。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-259",
    "name": "法杖机制 · 将所有结合到一起 #3",
    "subtitle": "Wiki 公式 · 燃烧轨迹 + 触发火花弹 + 三联魔弹 + 火花弹 ×2",
    "category": "机制",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "法杖机制",
      "将所有结合到一起",
      "变体 #3"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "基础攻略：法杖机制指南",
      "将所有结合到一起",
      "将所有结合到一起",
      "法杖机制",
      "将所有结合到一起"
    ],
    "capacity": 5,
    "wand": {
      "name": "法杖机制 · 将所有结合到一起 #3",
      "shuffle": true,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURN_TRAIL",
      "LIGHT_BULLET_TRIGGER",
      "BUCKSHOT",
      "LIGHT_BULLET",
      "LIGHT_BULLET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "基础攻略：法杖机制指南",
      "section": "将所有结合到一起"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>基础攻略：法杖机制指南 / 将所有结合到一起。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>这个法杖利用触发火花弹和燃烧轨迹减少了三联魔弹直接施放的概率。三联魔弹可能被触发施放，使得三发子弹都命中敌人，或者是使得燃烧轨迹作用于三联魔弹，使得三发子弹都带有燃烧轨迹。虽然这并不稳定，但是尽可能地利用了乱序魔杖。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-260",
    "name": "魔杖刷新 · 无限法术 #1",
    "subtitle": "Wiki 公式 · 三重施法 + 黑洞 + 活力之环 + 额外法力 + …",
    "category": "机制",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "魔杖刷新",
      "无限法术",
      "变体 #1"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "魔杖刷新",
      "无限法术",
      "无限法术",
      "魔杖刷新",
      "无限法术"
    ],
    "capacity": 5,
    "wand": {
      "name": "魔杖刷新 · 无限法术 #1",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_3",
      "BLACK_HOLE",
      "REGENERATION_FIELD",
      "MANA_REDUCE",
      "RESET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "魔杖刷新",
      "section": "无限法术"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>魔杖刷新 / 无限法术。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>此技巧对当前施法块的子施法块也生效，比如下面这个例子，大型火焰弹的次数消耗被规避了。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-261",
    "name": "魔杖刷新 · 无限法术 #2",
    "subtitle": "Wiki 公式 · 二重施法 + 定时大型分裂弹 + 大型火焰弹 + 额外法力 + …",
    "category": "机制",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "魔杖刷新",
      "无限法术",
      "变体 #2"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "魔杖刷新",
      "无限法术",
      "无限法术",
      "魔杖刷新",
      "无限法术"
    ],
    "capacity": 5,
    "wand": {
      "name": "魔杖刷新 · 无限法术 #2",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_2",
      "SPITTER_TIER_2_TIMER",
      "GRENADE_TIER_2",
      "MANA_REDUCE",
      "RESET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "魔杖刷新",
      "section": "无限法术"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>魔杖刷新 / 无限法术。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>下面这个例子消耗了黑洞的次数，而没有消耗物吞的次数。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-262",
    "name": "魔杖刷新 · 无限法术 #3",
    "subtitle": "Wiki 公式 · 条件 - 间隔 + 黑洞 + 二重施法 + 物质吞噬者 + …",
    "category": "机制",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "魔杖刷新",
      "无限法术",
      "变体 #3"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "魔杖刷新",
      "无限法术",
      "无限法术",
      "魔杖刷新",
      "无限法术"
    ],
    "capacity": 5,
    "wand": {
      "name": "魔杖刷新 · 无限法术 #3",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "IF_HALF",
      "BLACK_HOLE",
      "BURST_2",
      "MATTER_EATER",
      "RESET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "魔杖刷新",
      "section": "无限法术"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>魔杖刷新 / 无限法术。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>我们来看看发生了什么。假设当前条件 - 每隔的状态是跳过，并且所有的法术都有剩余次数：</li><li>法杖抽取条件法术，发现当前状态是跳过，转换状态，并跳过它之后的黑洞，然后抽取一次。</li><li>这次抽取抽到了二重施法。二重施法先抽到物质吞噬者，然后物吞抽刷新环，魔杖重新装填。物吞被重新洗回了牌库，它已经不在手牌中了。</li><li>二重施法还有一抽，它抽到了刚装回法杖的条件 - 每隔，这个时候条件 - 每隔的状态是不跳过，它直接抽取后面的黑洞。</li><li>结果就是，我们打出了一个带物吞的黑洞（虽然黑洞本身就有物吞），但是消耗了黑洞的次数，而没有消耗物吞的次数，这是因为物吞已经不在手牌中了，而黑洞在手牌中。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-263",
    "name": "魔杖刷新 · 构筑仓库",
    "subtitle": "Wiki 公式 · 三重施法 + 缩减存在时间 + 远程施法 + 归零 + …",
    "category": "机制",
    "difficulty": 4,
    "difficultyLabel": "高难",
    "tags": [
      "Wiki公式",
      "魔杖刷新",
      "构筑仓库"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "魔杖刷新",
      "构筑仓库",
      "构筑仓库",
      "魔杖刷新",
      "构筑仓库"
    ],
    "capacity": 26,
    "wand": {
      "name": "魔杖刷新 · 构筑仓库",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_3",
      "LIFETIME_DOWN",
      "LONG_DISTANCE_CAST",
      "NOLLA",
      "BURST_2",
      "GAMMA",
      "TELEPORT_PROJECTILE_STATIC",
      "CHAINSAW",
      "MANA_REDUCE",
      "RESET",
      "NUKE_GIGA",
      "NUKE_GIGA",
      "REGENERATION_FIELD"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "魔杖刷新",
      "section": "构筑仓库"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>魔杖刷新 / 构筑仓库。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>你可以在魔杖中使用魔杖刷新，让它右侧的剩余空间变成法术仓库位。这是因为在正常抽取到它们之前，魔杖就已经重新装填了。但要小心，法力不足以施放魔杖刷新时可能会出现难以预料的后果。</li><li>使用字母等法术也可以调用到仓库位中的法术，这可能是风险，但搭配得当可以加以利用。</li><li>下面是一个简易的带仓库的闪回传送+治疗二合一法杖，用伽马校正复制无限的活力之环，同时存储着两个无害的巨型核弹。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-264",
    "name": "魔杖刷新 · 刷新环“回绕”施法 #1",
    "subtitle": "Wiki 公式 · 二重施法 + 分裂弹 + 魔杖刷新",
    "category": "机制",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "魔杖刷新",
      "刷新环“回绕”施法",
      "变体 #1"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "魔杖刷新",
      "刷新环“回绕”施法",
      "刷新环“回绕”施法",
      "魔杖刷新",
      "刷新环“回绕”施法"
    ],
    "capacity": 4,
    "wand": {
      "name": "魔杖刷新 · 刷新环“回绕”施法 #1",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_2",
      "SPITTER",
      "RESET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "魔杖刷新",
      "section": "刷新环“回绕”施法"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>魔杖刷新 / 刷新环“回绕”施法。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>当抽取魔杖刷新后，仍有剩余的抽取数时，由于魔杖已经重新装填，仍然会正常地从头开始继续抽取法术，直觉上类似回绕，但不会强行进入充能，这个继续抽取的流程称为刷新环施法（也称刷新环回绕）。</li><li>例如这个法杖不会触发刷新环施法：</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-265",
    "name": "魔杖刷新 · 刷新环“回绕”施法 #2",
    "subtitle": "Wiki 公式 · 三重施法 + 分裂弹 + 魔杖刷新",
    "category": "机制",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "魔杖刷新",
      "刷新环“回绕”施法",
      "变体 #2"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "魔杖刷新",
      "刷新环“回绕”施法",
      "刷新环“回绕”施法",
      "魔杖刷新",
      "刷新环“回绕”施法"
    ],
    "capacity": 4,
    "wand": {
      "name": "魔杖刷新 · 刷新环“回绕”施法 #2",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_3",
      "SPITTER",
      "RESET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "魔杖刷新",
      "section": "刷新环“回绕”施法"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>魔杖刷新 / 刷新环“回绕”施法。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>“剩余的抽取数” 可以是魔杖提供的，这意味着，多重之杖配合刷新环可以轻易地触发刷新环施法。</li><li>若刷新环施法中再次抽取到魔杖刷新（也就是预载中执行了 2 个魔杖刷新），那么施法将强制结束，进入充能。显然这是为了防止魔杖刷新搭配其他法术无限循环地抽取自己。</li><li>如果在回绕过程中释放魔杖刷新，那么本次施法结束依然会强行进入充能。</li><li>刷新环施法的用途类似回绕，但是比回绕更强：因为正常只能被执行一次的法术因为刷新环而从手牌回到了牌库，从而在一次施法中能被执行两次。</li><li>通过刷新环施法，你可以构造出一些超越一帧施法一次限制的配置，如下面这个：</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-266",
    "name": "魔杖刷新 · 刷新环“回绕”施法 #3",
    "subtitle": "Wiki 公式 · 额外法力 + 四重施法 + 追加触发 + 短距离追踪 + …",
    "category": "机制",
    "difficulty": 3,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "魔杖刷新",
      "刷新环“回绕”施法",
      "变体 #3"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "魔杖刷新",
      "刷新环“回绕”施法",
      "刷新环“回绕”施法",
      "魔杖刷新",
      "刷新环“回绕”施法"
    ],
    "capacity": 9,
    "wand": {
      "name": "魔杖刷新 · 刷新环“回绕”施法 #3",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "MANA_REDUCE",
      "BURST_4",
      "ADD_TRIGGER",
      "HOMING_SHORT",
      "HOMING_AREA",
      "LANCE_HOLY",
      "CHAINSAW",
      "CHAINSAW",
      "RESET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "魔杖刷新",
      "section": "刷新环“回绕”施法"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>魔杖刷新 / 刷新环“回绕”施法。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>这个配置中，四重释放第三抽将会抽到刷新环，此时刷新环将所有的法术移回牌库，于是四重释放第四抽抽到了回蓝，回蓝抽到了第二个四重释放，第二个四重释放最终又会抽到刷新环，第二个刷新环被预载后强行进入充能时间。</li><li>其中，刷新环规避了被追加触发丢弃的修正和圣枪被回绕导致高耗蓝的问题，同时在一次施法中，释放了两根圣枪，并且完全没有释放延迟且减了4个链锯和两个刷新环的充能时间，可以一秒打出120个圣枪，相当于双倍满速机枪。</li><li>除此之外，刷新环施法还支持一些更速度更灵活的机枪的构筑，如下面这个例子：</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-267",
    "name": "魔杖刷新 · 刷新环“回绕”施法 #4",
    "subtitle": "Wiki 公式 · 额外法力 ×4 + 链锯 ×2 + 二重施法 + 追加触发 + …",
    "category": "机制",
    "difficulty": 5,
    "difficultyLabel": "终局",
    "tags": [
      "Wiki公式",
      "魔杖刷新",
      "刷新环“回绕”施法",
      "变体 #4"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "魔杖刷新",
      "刷新环“回绕”施法",
      "刷新环“回绕”施法",
      "魔杖刷新",
      "刷新环“回绕”施法"
    ],
    "capacity": 21,
    "wand": {
      "name": "魔杖刷新 · 刷新环“回绕”施法 #4",
      "shuffle": false,
      "spellsPerCast": 2,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "MANA_REDUCE",
      "MANA_REDUCE",
      "MANA_REDUCE",
      "MANA_REDUCE",
      "CHAINSAW",
      "BURST_2",
      "ADD_TRIGGER",
      "PIERCING_SHOT",
      "HOMING_AREA",
      "HOMING_SHORT",
      "LIGHT_BULLET",
      "ADD_TIMER",
      "HOMING",
      "LASER_EMITTER_CUTTER",
      "NOLLA",
      "LANCE_HOLY",
      "CHAINSAW",
      "IF_HALF",
      "RESET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "魔杖刷新",
      "section": "刷新环“回绕”施法"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>魔杖刷新 / 刷新环“回绕”施法。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>粗略的计算一下：这个配置一轮施法的蓝耗至少需要圣枪120+追加触发10+追加定时20=150。4个蓝球提供的120不支持其打满速，然打半速又会导致蓝球的蓝量浪费，所以这里可以通过刷新环配置出一个2/3速的机枪，即每三帧打出来两个有效输出投射物消耗300蓝量同时恢复120×3=360蓝。</li><li>注意以上仅为举例说明刷新环2/3速机枪的概念，实战不建议真的这样配杖，一方面刷新环施法可能会在抽取计算上造成困难，另一方面这么做收益其实并不大，因为大多数时候我们的攻击都已经是溢出的了，并不太在意用的是半速机枪还是比半速多了1/6速的机枪，如果打半速那甚至还能从这个配方里抠出来一个蓝球放到赶路法杖里。</li><li>通过相似的方式，也可以设计出1.5速机枪。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-268",
    "name": "魔杖刷新 · 复制始终施放法术",
    "subtitle": "Wiki 公式 · 二重施法 + 巨型核弹 + 魔杖刷新",
    "category": "机制",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "魔杖刷新",
      "复制始终施放法术"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "魔杖刷新",
      "复制始终施放法术",
      "复制始终施放法术",
      "魔杖刷新",
      "复制始终施放法术"
    ],
    "capacity": 3,
    "wand": {
      "name": "魔杖刷新 · 复制始终施放法术",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 100,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_2",
      "NUKE_GIGA",
      "RESET"
    ],
    "alwaysCast": [
      "MANA_REDUCE"
    ],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "魔杖刷新",
      "section": "复制始终施放法术"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>魔杖刷新 / 复制始终施放法术。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>在几发空枪之后，这根法杖最终能够打出巨型核弹。如果你在圣山中测试，你会发现背景板上的额外法力会越来越多。当你编辑它或者切到别的法杖再切回来，牌库就会回复正常。</li><li>值得注意的是，被刷新环放回牌库的始终释放法术会随机排列在第一个法术的左侧或右侧，这意味着使用刷新环复制始终在某些情况下不十分稳定(例如始终刷新环法杖由于上述原因并不适合作为仓库杖)</li><li>当然，过量的复制也有可能导致游戏崩溃，请多加注意。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-269",
    "name": "魔杖刷新 · 法术复制与刷新环",
    "subtitle": "Wiki 公式 · 全向散射 + 火花弹 + 光 + 法术复制 + …",
    "category": "机制",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "魔杖刷新",
      "示例 1"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：魔杖刷新",
      "刷新环：与某些法术的相互作用 / 示例 1：法术复制与刷新环",
      "刷新环：与某些法术的相互作用",
      "法术复制与刷新环",
      "魔杖刷新",
      "法术复制与刷新环"
    ],
    "capacity": 5,
    "wand": {
      "name": "魔杖刷新 · 法术复制与刷新环",
      "shuffle": false,
      "spellsPerCast": 2,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "HEAVY_SPREAD",
      "LIGHT_BULLET",
      "LIGHT",
      "DUPLICATE",
      "RESET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：魔杖刷新",
      "section": "刷新环：与某些法术的相互作用 / 示例 1：法术复制与刷新环"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：魔杖刷新 / 刷新环：与某些法术的相互作用 / 示例 1：法术复制与刷新环。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>在这个法杖的第一次施法中：</li><li>沉重施法 和 火花弹 及 光 先进入手牌，随后被抽取的 法术复制 所复制的 沉重施法 抽取了 刷新环 。</li><li>按照 刷新环 洗牌的观点，由于洗牌后的牌库为空， 法术复制 没有复制目标而结束复制，并抽取了洗牌后牌库中的 沉重散射 和 火花弹 。</li><li>从上文来看，这次施法应该释放 2 个 火花弹。</li><li>但当我们实际测试时，却会发现这个组合每次施法会向 4 个方向射出 火花弹 ，这是怎么回事呢？</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-270",
    "name": "魔杖刷新 · 终结与刷新环",
    "subtitle": "Wiki 公式 · 缪 + 光 + 火花弹 + 魔杖刷新",
    "category": "机制",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "魔杖刷新",
      "示例 2"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：魔杖刷新",
      "刷新环：与某些法术的相互作用 / 示例 2：终结与刷新环",
      "刷新环：与某些法术的相互作用",
      "终结与刷新环",
      "魔杖刷新",
      "终结与刷新环"
    ],
    "capacity": 4,
    "wand": {
      "name": "魔杖刷新 · 终结与刷新环",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "MU",
      "LIGHT",
      "LIGHT_BULLET",
      "RESET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：魔杖刷新",
      "section": "刷新环：与某些法术的相互作用 / 示例 2：终结与刷新环"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：魔杖刷新 / 刷新环：与某些法术的相互作用 / 示例 2：终结与刷新环。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>在这个案例中， 缪 、 光 和 火花弹 均在第一次施法弃牌时进入弃牌堆；当 终结 在第二次施法被抽取时，其复制的 缪 抽取了 二重施法(关于 缪 能无视 终结 禁止抽取效果的原因，请见专家攻略：终结#终结 与禁抽)。</li><li>此时弃牌堆、手牌、牌库如下图所示：</li><li>随后， 刷新环 被抽取进入手牌，而 终结 也会表现出与上文中 法术复制 相同的效果。</li><li>值得注意的是，当 终结 结束了对当前法术容器的复制，开始确认下一个目标法术容器时，它会正确地以覆盖后的新法术容器作为目标。</li><li>时，它会正确地以覆盖后的新法术容器作为目标。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-271",
    "name": "一分为多 · Dn 无抽取法术",
    "subtitle": "Wiki 公式 · 一分为十 + 火花弹",
    "category": "机制",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "一分为多",
      "示例 1"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：一分为多",
      "单 Dn / 示例 1：Dn 无抽取法术",
      "单 Dn",
      "Dn 无抽取法术",
      "一分为多",
      "Dn 无抽取法术"
    ],
    "capacity": 2,
    "wand": {
      "name": "一分为多 · Dn 无抽取法术",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "DIVIDE_10",
      "LIGHT_BULLET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：一分为多",
      "section": "单 Dn / 示例 1：Dn 无抽取法术"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：一分为多 / 单 Dn / 示例 1：Dn 无抽取法术。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>Dn 接续的是一个不带任何抽取的法术。根据行为描述，我们理清这个 D10 火花弹所做的事情如下：</li><li>记忆目标，这里是火花弹。</li><li>执行 1 次不带抽取的目标。</li><li>执行 9 次带抽取的目标，但是火花弹没有抽取，所以不会做别的事情。</li><li>它丢弃牌库的顶牌，即火花弹。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-272",
    "name": "一分为多 · 迭代初步",
    "subtitle": "Wiki 公式 · 一分为十 + 一分为四 + 火花弹",
    "category": "机制",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "一分为多",
      "示例 2"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：一分为多",
      "Dn 链与迭代 / 示例 2：迭代初步",
      "Dn 链与迭代",
      "迭代初步",
      "一分为多",
      "迭代初步"
    ],
    "capacity": 3,
    "wand": {
      "name": "一分为多 · 迭代初步",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "DIVIDE_10",
      "DIVIDE_4",
      "LIGHT_BULLET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：一分为多",
      "section": "Dn 链与迭代 / 示例 2：迭代初步"
    },
    "refs": [
      {
        "page": "专家攻略：一分为多",
        "section": "Dn 链与迭代 / 示例 3：迭代初步"
      },
      {
        "page": "专家攻略：一分为多",
        "section": "伤害和爆炸半径削减 / 示例 9：Dn 减伤"
      }
    ],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：一分为多 / Dn 链与迭代 / 示例 2：迭代初步。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>根据我们先前学到的东西来分析一下：</li><li>D10 记忆牌库顶的 D4 为目标。</li><li>执行一个不带抽的 D4。</li><li>D4 记忆牌库顶的 D4 为目标。</li><li>D4 记忆牌库顶的 D4 为目标……</li></ul><div class=\"rules\" style=\"font-size:10px;color:#7f9a9c\">其他收录来源：专家攻略：一分为多 / Dn 链与迭代 / 示例 3：迭代初步；专家攻略：一分为多 / 伤害和爆炸半径削减 / 示例 9：Dn 减伤。</div><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-273",
    "name": "一分为多 · Dn 修正过量抽取",
    "subtitle": "Wiki 公式 · 一分为十 + 伤害增强 + 火花弹",
    "category": "机制",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "一分为多",
      "示例 4"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：一分为多",
      "过量抽取 / 示例 4：Dn 修正过量抽取",
      "过量抽取",
      "Dn 修正过量抽取",
      "一分为多",
      "Dn 修正过量抽取"
    ],
    "capacity": 3,
    "wand": {
      "name": "一分为多 · Dn 修正过量抽取",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "DIVIDE_10",
      "DAMAGE",
      "LIGHT_BULLET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：一分为多",
      "section": "过量抽取 / 示例 4：Dn 修正过量抽取"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：一分为多 / 过量抽取 / 示例 4：Dn 修正过量抽取。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>首先记忆目标为伤害增强。</li><li>然后，执行 1 次禁抽的伤害增强。</li><li>接下来，执行第 1 个带抽取的伤害增强。</li><li>伤害增强作为修正拥有 1 次抽取，它会抽取 1 张牌库的顶牌，也就是伤害增强的本体。</li><li>伤害增强的本体被抽取后立即执行，它再进行自己的抽取，而此时牌库顶躺着的是火花弹。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-274",
    "name": "一分为多 · 丢弃移位",
    "subtitle": "Wiki 公式 · 二重施法 + 一分为二 + 伤害增强 + 火花弹 + …",
    "category": "机制",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "一分为多",
      "示例 5"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：一分为多",
      "丢弃移位 / 示例 5：丢弃移位",
      "丢弃移位",
      "丢弃移位",
      "一分为多",
      "丢弃移位"
    ],
    "capacity": 6,
    "wand": {
      "name": "一分为多 · 丢弃移位",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_2",
      "DIVIDE_2",
      "DAMAGE",
      "LIGHT_BULLET",
      "BULLET",
      "DISC_BULLET_BIGGER"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：一分为多",
      "section": "丢弃移位 / 示例 5：丢弃移位"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：一分为多 / 丢弃移位 / 示例 5：丢弃移位。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>按照直觉，第一次施法似乎应当打出各带 2 份伤害增强的火花弹和魔法箭各一个，终极锯片会乖乖地躺在牌库里。</li><li>但根据刚才的分析，我们知道 D2 复制的第 2 份伤害增强的副本会进行抽取，先是抽上了伤害增强本体，伤害增强本体又抽取了火花弹。</li><li>这个时候，我们的牌库是这样的：</li><li>接下来 D2 会执行弃牌，牌库顶牌……是魔法箭！</li><li>于是魔法箭被丢进了弃牌堆，而终极锯片被二重施法的第二抽抽了上来。我们的施法块里最后有 3 份伤害增强、1 个火花弹和 1 个终极锯片，而没有魔法箭。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-275",
    "name": "一分为多 · Dn 链跨链",
    "subtitle": "Wiki 公式 · 一分为三 + 一分为十 + 伤害增强 + 火花弹",
    "category": "机制",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "一分为多",
      "示例 6"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：一分为多",
      "跨链现象 / 示例 6：Dn 链跨链",
      "跨链现象",
      "Dn 链跨链",
      "一分为多",
      "Dn 链跨链"
    ],
    "capacity": 4,
    "wand": {
      "name": "一分为多 · Dn 链跨链",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "DIVIDE_3",
      "DIVIDE_10",
      "DAMAGE",
      "LIGHT_BULLET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：一分为多",
      "section": "跨链现象 / 示例 6：Dn 链跨链"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：一分为多 / 跨链现象 / 示例 6：Dn 链跨链。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>D3 (i=1) 记住并复制牌库顶的 D10，D10 (i=2) 记住并复制牌库第 2 位的伤害增强。当带抽取的伤害增强被执行，它会抽取牌库的顶牌。此时牌库是这样的：</li><li>真正的 D10 会被抽取。这相当于在一条 Dn 链里另起了一条 Dn 链，这条链的迭代数重新从 1 开始算。</li><li>这次施法最终复制了 20 份伤害增强，并抽上了伤害增强本体和火花弹，得到了被 21 份伤害增强修正的火花弹。具体的细节留给读者自行分析。</li><li>不禁抽的 Dn 链复制修正时获得的修正数量有如下规律，今后利用它可以省去繁杂的分析过程，读者可自行证明： 修正数量= Dn 链链长⋅链末 Dn 的复制数+1</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-276",
    "name": "一分为多 · Dn 链复制移位",
    "subtitle": "Wiki 公式 · 二重施法 + 一分为二 ×2 + 伤害增强 + 火花弹 + …",
    "category": "机制",
    "difficulty": 3,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "一分为多",
      "示例 7"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：一分为多",
      "复制移位 / 示例 7：Dn 链复制移位",
      "复制移位",
      "Dn 链复制移位",
      "一分为多",
      "Dn 链复制移位"
    ],
    "capacity": 9,
    "wand": {
      "name": "一分为多 · Dn 链复制移位",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_2",
      "DIVIDE_2",
      "DIVIDE_2",
      "DAMAGE",
      "LIGHT_BULLET",
      "SPITTER",
      "BULLET",
      "DISC_BULLET_BIGGER",
      "DIGGER"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：一分为多",
      "section": "复制移位 / 示例 7：Dn 链复制移位"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：一分为多 / 复制移位 / 示例 7：Dn 链复制移位。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>我们从火花弹被抽取后开始。</li><li>手牌中第二个 D2(i=1)应该弃牌 1 张，丢弃了分裂弹。</li><li>手牌中第一个 D2 (i=1) 不禁抽地复制了第二份 D2 。</li><li>第二份 D2 (i=2)记住牌库第 2 位的终极锯片。</li><li>第二份 D2 (i=2) 复制了终极锯片 2 次。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-277",
    "name": "一分为多 · 禁抽 D800",
    "subtitle": "Wiki 公式 · 二重施法 + 一分为十 ×2 + 一分为四 + 一分为二 ×2 + …",
    "category": "机制",
    "difficulty": 3,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "一分为多",
      "示例 8"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：一分为多",
      "利用迭代极限控制移位现象 / 示例 8：禁抽 D800",
      "利用迭代极限控制移位现象",
      "禁抽 D800",
      "一分为多",
      "禁抽 D800"
    ],
    "capacity": 9,
    "wand": {
      "name": "一分为多 · 禁抽 D800",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_2",
      "DIVIDE_10",
      "DIVIDE_10",
      "DIVIDE_4",
      "DIVIDE_2",
      "DIVIDE_2",
      "DAMAGE",
      "LIGHT_BULLET",
      "NUKE_GIGA"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：一分为多",
      "section": "利用迭代极限控制移位现象 / 示例 8：禁抽 D800"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：一分为多 / 利用迭代极限控制移位现象 / 示例 8：禁抽 D800。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>由于迭代极限的存在，一条 Dn 链能够复制的副本上限是 800 份（D10 - D10 - D4 - D2），这也就是我们常说的 D800。</li><li>在这里，我们在普通的 D800 之后再加一个 D2，使得这条链最后复制的所有伤害增加副本都禁抽。由于副本不带抽取，整个流程变得简单了许多：</li><li>二重施法抽到 Dn 链，复制了 800 份伤害增加，但是不做任何的抽取，然后第一个 D10 弃置 5 个法术。</li><li>接着，二重施法进行第二抽，抽到牌堆顶的火花弹。最后的效果是带 800 个伤害增强的火花弹。</li><li>与此同时你可以看到，巨型核弹在第一次施法时没有被施放出来。我们成功让 Dn 链变得高度可控了，每一次抽取都在我们的掌控之下。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-278",
    "name": "一分为多 · Dn 白圈",
    "subtitle": "Wiki 公式 · 一分为十 + 缩减充能时间 + 火花弹",
    "category": "机制",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "一分为多",
      "示例 10"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：一分为多",
      "施法延迟、充能时间和蓝耗 / 示例 10：Dn 白圈",
      "施法延迟、充能时间和蓝耗",
      "Dn 白圈",
      "一分为多",
      "Dn 白圈"
    ],
    "capacity": 3,
    "wand": {
      "name": "一分为多 · Dn 白圈",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "DIVIDE_10",
      "RECHARGE",
      "LIGHT_BULLET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：一分为多",
      "section": "施法延迟、充能时间和蓝耗 / 示例 10：Dn 白圈"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：一分为多 / 施法延迟、充能时间和蓝耗 / 示例 10：Dn 白圈。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>这里的 11 份白圈全部没有用，因为 D10 在复制结束后恢复了双充。</li><li>D10 复制的 10 份白圈全部不耗蓝，但白圈本体和火花弹是耗蓝的。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-279",
    "name": "一分为多 · Dn 规避延迟",
    "subtitle": "Wiki 公式 · 三重施法 + 一分为二 + 伽马 + 光剑 + …",
    "category": "机制",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "一分为多",
      "示例 11"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：一分为多",
      "施法延迟、充能时间和蓝耗 / 示例 11：Dn 规避延迟",
      "施法延迟、充能时间和蓝耗",
      "Dn 规避延迟",
      "一分为多",
      "Dn 规避延迟"
    ],
    "capacity": 6,
    "wand": {
      "name": "一分为多 · Dn 规避延迟",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_3",
      "DIVIDE_2",
      "GAMMA",
      "LUMINOUS_DRILL",
      "RESET",
      "BLACK_HOLE"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：一分为多",
      "section": "施法延迟、充能时间和蓝耗 / 示例 11：Dn 规避延迟"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：一分为多 / 施法延迟、充能时间和蓝耗 / 示例 11：Dn 规避延迟。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>以 D2 增加的少量延迟为代价，规避了伽马和黑洞增加的大量延迟。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-280",
    "name": "一分为多 · Dn 消耗次数",
    "subtitle": "Wiki 公式 · 一分为四 ×3 + 血",
    "category": "机制",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "一分为多",
      "示例 12"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：一分为多",
      "次数消耗 / 示例 12：Dn 消耗次数",
      "次数消耗",
      "Dn 消耗次数",
      "一分为多",
      "Dn 消耗次数"
    ],
    "capacity": 4,
    "wand": {
      "name": "一分为多 · Dn 消耗次数",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "DIVIDE_4",
      "DIVIDE_4",
      "DIVIDE_4",
      "MATERIAL_BLOOD"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：一分为多",
      "section": "次数消耗 / 示例 12：Dn 消耗次数"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：一分为多 / 次数消耗 / 示例 12：Dn 消耗次数。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>不带无限法术的情况下，这里会消耗 16 次血液(法术)的次数。这样的次数消耗不能被刷新环规避。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-281",
    "name": "一分为多 · Dn 的阵型属性",
    "subtitle": "Wiki 公式 · 二重施法 + 一分为二 + 降低散射 + 火花弹 ×2",
    "category": "机制",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "一分为多",
      "示例 13"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：一分为多",
      "阵型 / 示例 13：Dn 的阵型属性",
      "阵型",
      "Dn 的阵型属性",
      "一分为多",
      "Dn 的阵型属性"
    ],
    "capacity": 5,
    "wand": {
      "name": "一分为多 · Dn 的阵型属性",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_2",
      "DIVIDE_2",
      "SPREAD_REDUCE",
      "LIGHT_BULLET",
      "LIGHT_BULLET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：一分为多",
      "section": "阵型 / 示例 13：Dn 的阵型属性"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：一分为多 / 阵型 / 示例 13：Dn 的阵型属性。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>上面这个配置施放了 2 个被 3 个降低散射修正的火花弹，但这 2 个火花弹总是会偏离射击方向，因为 D2 为它们设置了阵型。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-282",
    "name": "一分为多 · 回绕 Dn",
    "subtitle": "Wiki 公式 · 三重施法 + 一分为十 + 一分为四 + 火花弹",
    "category": "机制",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "一分为多",
      "示例 14"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：一分为多",
      "弃牌与回绕 / 示例 14：回绕 Dn",
      "弃牌与回绕",
      "回绕 Dn",
      "一分为多",
      "回绕 Dn"
    ],
    "capacity": 4,
    "wand": {
      "name": "一分为多 · 回绕 Dn",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_3",
      "DIVIDE_10",
      "DIVIDE_4",
      "LIGHT_BULLET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：一分为多",
      "section": "弃牌与回绕 / 示例 14：回绕 Dn"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：一分为多 / 弃牌与回绕 / 示例 14：回绕 Dn。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>这里回绕了两次，最终打出了 45 个火花弹。</li><li>这也可以与阿尔法、欧米伽等优先读取弃牌堆的法术结合来控制它们的复制目标。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-283",
    "name": "一分为多 · Dn 与阿尔法",
    "subtitle": "Wiki 公式 · 伤害增强 + 二重施法 + 阿尔法 ×2 + 一分为二 + …",
    "category": "机制",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "一分为多",
      "示例 15"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：一分为多",
      "弃牌与回绕 / 示例 15：Dn 与阿尔法",
      "弃牌与回绕",
      "Dn 与阿尔法",
      "一分为多",
      "Dn 与阿尔法"
    ],
    "capacity": 6,
    "wand": {
      "name": "一分为多 · Dn 与阿尔法",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "DAMAGE",
      "BURST_2",
      "ALPHA",
      "DIVIDE_2",
      "LIGHT_BULLET",
      "ALPHA"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：一分为多",
      "section": "弃牌与回绕 / 示例 15：Dn 与阿尔法"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：一分为多 / 弃牌与回绕 / 示例 15：Dn 与阿尔法。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>第一个阿尔法复制了伤害增强，而第二个阿尔法却复制了火花弹。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-284",
    "name": "一分为多 · Dn 刷新环",
    "subtitle": "Wiki 公式 · 丙烷罐 + 一分为十 + 伤害增强 + 能量球 + …",
    "category": "机制",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "一分为多",
      "示例 16"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：一分为多",
      "Dn 刷新环 / 示例 16：Dn 刷新环",
      "Dn 刷新环",
      "Dn 刷新环",
      "一分为多",
      "Dn 刷新环"
    ],
    "capacity": 6,
    "wand": {
      "name": "一分为多 · Dn 刷新环",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "PROPANE_TANK",
      "DIVIDE_10",
      "DAMAGE",
      "SLOW_BULLET",
      "DIVIDE_2",
      "RESET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：一分为多",
      "section": "Dn 刷新环 / 示例 16：Dn 刷新环"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：一分为多 / Dn 刷新环 / 示例 16：Dn 刷新环。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>D2 刷新环强制结束了施法，防止过量抽取回绕弃牌堆中的丙烷罐。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-285",
    "name": "一分为多 · Dn 追加触发",
    "subtitle": "Wiki 公式 · 二重施法 + 火花弹 + 一分为十 + 一分为三 + …",
    "category": "机制",
    "difficulty": 3,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "一分为多",
      "示例 17"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：一分为多",
      "Dn 追加触发复制修正 / 示例 17：Dn 追加触发",
      "Dn 追加触发复制修正",
      "Dn 追加触发",
      "一分为多",
      "Dn 追加触发"
    ],
    "capacity": 8,
    "wand": {
      "name": "一分为多 · Dn 追加触发",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_2",
      "LIGHT_BULLET",
      "DIVIDE_10",
      "DIVIDE_3",
      "ADD_TRIGGER",
      "SPEED",
      "DAMAGE",
      "BLOOD_MAGIC"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：一分为多",
      "section": "Dn 追加触发复制修正 / 示例 17：Dn 追加触发"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：一分为多 / Dn 追加触发复制修正 / 示例 17：Dn 追加触发。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>血魔法没有相关投射物，它成为了追加触发的目标，于是追加触发既不抽牌也不弃牌。</li><li>这里释放了 1 个被 30 个加速和 30 个伤害增强修正的火花弹。加速和伤害增强本体还留在牌库中，下一次施法会抽到它们并产生回绕。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-286",
    "name": "一分为多 · Dn 缪",
    "subtitle": "Wiki 公式 · 二重施法 + 一分为十 ×2 + 一分为四 + 缪 + …",
    "category": "机制",
    "difficulty": 3,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "一分为多",
      "示例 18"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：一分为多",
      "禁抽变量冲突 / 示例 18：Dn 缪",
      "禁抽变量冲突",
      "Dn 缪",
      "一分为多",
      "Dn 缪"
    ],
    "capacity": 8,
    "wand": {
      "name": "一分为多 · Dn 缪",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_2",
      "DIVIDE_10",
      "DIVIDE_4",
      "DIVIDE_10",
      "MU",
      "DAMAGE",
      "LIGHT_BULLET",
      "NUKE_GIGA"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：一分为多",
      "section": "禁抽变量冲突 / 示例 18：Dn 缪"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：一分为多 / 禁抽变量冲突 / 示例 18：Dn 缪。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>即使我们利用了迭代极限禁抽，但所有的缪副本依然会正常抽 1 。因此，这个例子就像 Dn 链直接复制修正一样，最终只会获得 21 份缪的效果，并且巨型核弹也会被抽取。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-287",
    "name": "一分为多 · 字符调用 Dn",
    "subtitle": "Wiki 公式 · 一分为三 + 伽马 + 扩张能量球 + 箭矢 + …",
    "category": "机制",
    "difficulty": 3,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "一分为多",
      "示例 19"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：一分为多",
      "字符调用 Dn / 示例 19：字符调用 Dn",
      "字符调用 Dn",
      "字符调用 Dn",
      "一分为多",
      "字符调用 Dn"
    ],
    "capacity": 7,
    "wand": {
      "name": "一分为多 · 字符调用 Dn",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "DIVIDE_3",
      "GAMMA",
      "EXPANDING_ORB",
      "ARROW",
      "DEATH_CROSS_BIG",
      "BUBBLESHOT",
      "DIVIDE_10"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：一分为多",
      "section": "字符调用 Dn / 示例 19：字符调用 Dn"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：一分为多 / 字符调用 Dn / 示例 19：字符调用 Dn。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>第一次施法预载过程如下：</li><li>D3 复制三份伽马 - D10。</li><li>第 1 份对象是顶牌伽马（因为 D10 时 i=1），伽马 D10 反复套娃到达递归极限对施法块无影响（参见专家攻略：调用和递归），然后被 D10 弃掉。</li><li>第 2 和第 3 份分别是扩张之球和箭矢，正确地复制了 10 份并被弃掉。</li><li>最后 D3 弃 1，巨型死亡十字被弃掉。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-288",
    "name": "一分为多 · Tau800 #1",
    "subtitle": "Wiki 公式 · 二重施法 + 一分为十 ×2 + 一分为四 ×2 + 一分为二 ×2 + …",
    "category": "机制",
    "difficulty": 3,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "一分为多",
      "示例 20",
      "变体 #1"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：一分为多",
      "字符调用 Dn / 示例 20：Tau800",
      "字符调用 Dn",
      "Tau800",
      "一分为多",
      "Tau800"
    ],
    "capacity": 9,
    "wand": {
      "name": "一分为多 · Tau800 #1",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_2",
      "DIVIDE_10",
      "DIVIDE_10",
      "DIVIDE_4",
      "DIVIDE_2",
      "DIVIDE_2",
      "BLOODLUST",
      "DIVIDE_4",
      "LIGHT_BULLET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：一分为多",
      "section": "字符调用 Dn / 示例 20：Tau800"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：一分为多 / 字符调用 Dn / 示例 20：Tau800。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>而下面这根和上面所做的事情完全一样，不仅更加简洁美观，蓝耗还只有 90。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-289",
    "name": "一分为多 · Tau800 #2",
    "subtitle": "Wiki 公式 · 陶 + 一分为十 + 一分为四 + 一分为二 ×2 + …",
    "category": "机制",
    "difficulty": 3,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "一分为多",
      "示例 20",
      "变体 #2"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：一分为多",
      "字符调用 Dn / 示例 20：Tau800",
      "字符调用 Dn",
      "Tau800",
      "一分为多",
      "Tau800"
    ],
    "capacity": 9,
    "wand": {
      "name": "一分为多 · Tau800 #2",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "TAU",
      "DIVIDE_10",
      "DIVIDE_4",
      "DIVIDE_2",
      "DIVIDE_2",
      "BLOODLUST",
      "LIGHT_BULLET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：一分为多",
      "section": "字符调用 Dn / 示例 20：Tau800"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：一分为多 / 字符调用 Dn / 示例 20：Tau800。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>利用陶构建 D800 是一个常用的技巧，这样构建出来的 D800 也叫做 Tau800。</li><li>这个配置还可以进一步改进，比如用伽马调用陶来实现，这样蓝耗更少。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-290",
    "name": "随机复制 · 示例 #1",
    "subtitle": "Wiki 公式 · 三重施法 + 火花弹 + 分裂弹 + 复制随机法术 + …",
    "category": "机制",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "随机复制",
      "示例",
      "变体 #1"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：复制随机法术",
      "示例",
      "示例",
      "随机复制",
      "示例"
    ],
    "capacity": 5,
    "wand": {
      "name": "随机复制 · 示例 #1",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_3",
      "LIGHT_BULLET",
      "SPITTER",
      "DRAW_RANDOM",
      "CHAIN_BOLT"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：复制随机法术",
      "section": "示例"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：复制随机法术 / 示例。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>在这个例子中，火花弹和分裂弹在复制随机法术施放时已在当前手牌（即已经施放），这迫使复制随机法术始终复制连锁魔弹，因为它是魔杖上唯一的法术块中唯一剩余的法术。</li><li>结合切杖技巧，只需20点法力消耗即可施放连锁魔弹。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-291",
    "name": "随机复制 · 示例 #2",
    "subtitle": "Wiki 公式 · 火花弹 + 三重施法 + 分裂弹 + 复制随机法术 + …",
    "category": "机制",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "随机复制",
      "示例",
      "变体 #2"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：复制随机法术",
      "示例",
      "示例",
      "随机复制",
      "示例"
    ],
    "capacity": 5,
    "wand": {
      "name": "随机复制 · 示例 #2",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "LIGHT_BULLET",
      "BURST_3",
      "SPITTER",
      "DRAW_RANDOM",
      "BUBBLESHOT"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：复制随机法术",
      "section": "示例"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：复制随机法术 / 示例。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>在此示例中，由于火花弹不在手牌（在当前施法块中），因此“复制随机法术”将复制火花弹或泡泡火花。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-292",
    "name": "随机复制 · 复制投射物 27×",
    "subtitle": "Wiki 公式 · 复制三个随机法术 + 复制随机法术三次 + 火花弹",
    "category": "机制",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "随机复制",
      "复制投射物 27×"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：复制随机法术",
      "复制投射物 27×",
      "复制投射物 27×",
      "随机复制",
      "复制投射物 27×"
    ],
    "capacity": 3,
    "wand": {
      "name": "随机复制 · 复制投射物 27×",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "DRAW_3_RANDOM",
      "DRAW_RANDOM_X3",
      "LIGHT_BULLET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：复制随机法术",
      "section": "复制投射物 27×"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：复制随机法术 / 复制投射物 27×。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>从理论上讲，如果首先复制随机法术复制另一个，然后复制的法术复制自己，则可能导致最终目标法术的“27x”复制。27x火花弹有“5% x 27 = 135%”的暴击几率，但这也使它获得27倍的施法延迟。</li><li>平均而言，预期的复制数约为“14x”。使用两个复制随机法术三次有最高几率获得27个复制。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-293",
    "name": "随机复制 · 示例 #3",
    "subtitle": "Wiki 公式 · 二重施法 + 火花弹 + 复制随机法术 + 伤害增强",
    "category": "机制",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "随机复制",
      "示例",
      "变体 #3"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：复制随机法术",
      "示例",
      "示例",
      "随机复制",
      "示例"
    ],
    "capacity": 4,
    "wand": {
      "name": "随机复制 · 示例 #3",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_2",
      "LIGHT_BULLET",
      "DRAW_RANDOM",
      "DAMAGE"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：复制随机法术",
      "section": "示例"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：复制随机法术 / 示例。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>复制随机法术复制伤害增强，然后它抽取伤害增强，导致修正的效果加倍。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-294",
    "name": "随机复制 · 示例 #4",
    "subtitle": "Wiki 公式 · 二重施法 + 火花弹 + 复制随机法术三次 + 伤害增强",
    "category": "机制",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "随机复制",
      "示例",
      "变体 #4"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：复制随机法术",
      "示例",
      "示例",
      "随机复制",
      "示例"
    ],
    "capacity": 4,
    "wand": {
      "name": "随机复制 · 示例 #4",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_2",
      "LIGHT_BULLET",
      "DRAW_RANDOM_X3",
      "DAMAGE"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：复制随机法术",
      "section": "示例"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：复制随机法术 / 示例。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>复制随机法术三次复制伤害增强，然后它抽取伤害增强，导致“4x”修正的效果。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-295",
    "name": "随机复制 · 示例 #5",
    "subtitle": "Wiki 公式 · 二重施法 + 火花弹 + 复制三个随机法术 + 伤害增强",
    "category": "机制",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "随机复制",
      "示例",
      "变体 #5"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：复制随机法术",
      "示例",
      "示例",
      "随机复制",
      "示例"
    ],
    "capacity": 4,
    "wand": {
      "name": "随机复制 · 示例 #5",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_2",
      "LIGHT_BULLET",
      "DRAW_3_RANDOM",
      "DAMAGE"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：复制随机法术",
      "section": "示例"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：复制随机法术 / 示例。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>复制三个随机法术的工作原理与其他两个略有不同。它试图复制三种不同的法术，所以伤害增强的第一个复制在复制后会抽取剩余的伤害增强。由于伤害增强本身现在已经在当前手中（已经施放到当前施法块中），复制三个随机法术不再有任何可以复制的法术;在这种情况下，最终伤害增强只能复制一次。</li><li>尽管如此，还是有一种方法可以复制修正不止一次，复制三个随机法术。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-296",
    "name": "随机复制 · 示例 #6",
    "subtitle": "Wiki 公式 · 二重施法 + 复制三个随机法术 + 火花弹 + 伤害增强",
    "category": "机制",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "随机复制",
      "示例",
      "变体 #6"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：复制随机法术",
      "示例",
      "示例",
      "随机复制",
      "示例"
    ],
    "capacity": 4,
    "wand": {
      "name": "随机复制 · 示例 #6",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_2",
      "DRAW_3_RANDOM",
      "LIGHT_BULLET",
      "DAMAGE"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：复制随机法术",
      "section": "示例"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：复制随机法术 / 示例。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>如果复制三个随机法术复制伤害增强，它将抽取火花弹，但不是伤害增强。由于伤害增强尚未到手，复制三个随机法术可以再次复制伤害增强。通过这种方式，你有可能复制伤害增强两次，尽管有时它可能会直接复制火花弹而不是伤害增强。</li><li>因为复制三个随机法术在复制的每个修正之后都会抽取，所以如果你想使用多个复制随机法术，那么最好在复制三个随机法术之后放置三次随机法术。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-297",
    "name": "随机复制 · 示例 #7",
    "subtitle": "Wiki 公式 · 二重施法 + 火花弹 + 复制三个随机法术 + 复制随机法术三次 + …",
    "category": "机制",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "随机复制",
      "示例",
      "变体 #7"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：复制随机法术",
      "示例",
      "示例",
      "随机复制",
      "示例"
    ],
    "capacity": 5,
    "wand": {
      "name": "随机复制 · 示例 #7",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_2",
      "LIGHT_BULLET",
      "DRAW_3_RANDOM",
      "DRAW_RANDOM_X3",
      "DAMAGE"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：复制随机法术",
      "section": "示例"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：复制随机法术 / 示例。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>复制三个随机法术，然后复制随机法术三次，最终复制伤害增强五到七次。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-298",
    "name": "随机复制 · 示例 #8",
    "subtitle": "Wiki 公式 · 二重施法 + 火花弹 + 复制随机法术三次 + 复制三个随机法术 + …",
    "category": "机制",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "随机复制",
      "示例",
      "变体 #8"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：复制随机法术",
      "示例",
      "示例",
      "随机复制",
      "示例"
    ],
    "capacity": 5,
    "wand": {
      "name": "随机复制 · 示例 #8",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_2",
      "LIGHT_BULLET",
      "DRAW_RANDOM_X3",
      "DRAW_3_RANDOM",
      "DAMAGE"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：复制随机法术",
      "section": "示例"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：复制随机法术 / 示例。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>复制随机法术三次，然后复制3个随机法术，最终只复制三到五次伤害增强。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-299",
    "name": "随机复制 · 复制法术修正 27×",
    "subtitle": "Wiki 公式 · 触发火花弹 + 四重施法 + 三联魔弹 + 光剑 ×2 + …",
    "category": "机制",
    "difficulty": 3,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "随机复制",
      "复制法术修正 27×"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：复制随机法术",
      "复制法术修正 27×",
      "复制法术修正 27×",
      "随机复制",
      "复制法术修正 27×"
    ],
    "capacity": 8,
    "wand": {
      "name": "随机复制 · 复制法术修正 27×",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 100,
      "manaCharge": 500,
      "spread": 0
    },
    "deck": [
      "LIGHT_BULLET_TRIGGER",
      "BURST_4",
      "BUCKSHOT",
      "LUMINOUS_DRILL",
      "LUMINOUS_DRILL",
      "DRAW_3_RANDOM",
      "DRAW_RANDOM_X3",
      "DAMAGE"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：复制随机法术",
      "section": "复制法术修正 27×"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：复制随机法术 / 复制法术修正 27×。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>当试图抽取一个法术时，如果法杖没有足够的法力，该法术将被跳过。上面的法杖最大法力消耗只有 100，因此在复制三个随机法术时就已经空蓝了。</li><li>结果，复制修正造成的所有抽取都将被跳过，并且由于法力消耗不足，伤害增强本身将永远不会被实际抽取，因此可以复制伤害增强 27 次。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-300",
    "name": "随机复制 · 噩梦可用配置",
    "subtitle": "Wiki 公式 · 触发火花弹 + 复制三个随机法术 + 复制随机法术三次 + 连锁魔弹",
    "category": "机制",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "随机复制",
      "噩梦可用配置"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：复制随机法术",
      "噩梦可用配置",
      "噩梦可用配置",
      "随机复制",
      "噩梦可用配置"
    ],
    "capacity": 4,
    "wand": {
      "name": "随机复制 · 噩梦可用配置",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "LIGHT_BULLET_TRIGGER",
      "DRAW_3_RANDOM",
      "DRAW_RANDOM_X3",
      "CHAIN_BOLT"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：复制随机法术",
      "section": "噩梦可用配置"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：复制随机法术 / 噩梦可用配置。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>这个基础版足够通关噩梦模式，你可以添加一些修正来增强它。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-301",
    "name": "随机复制 · 135% 暴击",
    "subtitle": "Wiki 公式 · 触发火花弹 + 伤害增强 + 复制三个随机法术 + 复制随机法术三次 + …",
    "category": "机制",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "随机复制",
      "135% 暴击"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：复制随机法术",
      "135% 暴击",
      "135% 暴击",
      "随机复制",
      "135% 暴击"
    ],
    "capacity": 5,
    "wand": {
      "name": "随机复制 · 135% 暴击",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "LIGHT_BULLET_TRIGGER",
      "DAMAGE",
      "DRAW_3_RANDOM",
      "DRAW_RANDOM_X3",
      "LIGHT_BULLET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：复制随机法术",
      "section": "135% 暴击"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：复制随机法术 / 135% 暴击。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><p>原页面没有为这条公式提供独立的分段说明，请以 Wiki 原页面与法术数据为准。</p><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-302",
    "name": "随机复制 · 移除施法延迟",
    "subtitle": "Wiki 公式 · 伤害增强 + 复制三个随机法术 + 复制随机法术三次 + 弹跳绿豆",
    "category": "机制",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "随机复制",
      "移除施法延迟"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：复制随机法术",
      "移除施法延迟",
      "移除施法延迟",
      "随机复制",
      "移除施法延迟"
    ],
    "capacity": 4,
    "wand": {
      "name": "随机复制 · 移除施法延迟",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "DAMAGE",
      "DRAW_3_RANDOM",
      "DRAW_RANDOM_X3",
      "RUBBER_BALL"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：复制随机法术",
      "section": "移除施法延迟"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：复制随机法术 / 移除施法延迟。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>同时施放大量弹跳爆发有助于减少施法延迟。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-303",
    "name": "随机复制 · 复制易爆",
    "subtitle": "Wiki 公式 · 触发火花弹 + 四重散射施法 + 分裂弹 ×3 + 复制随机法术 + …",
    "category": "机制",
    "difficulty": 3,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "随机复制",
      "复制易爆"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：复制随机法术",
      "复制易爆",
      "复制易爆",
      "随机复制",
      "复制易爆"
    ],
    "capacity": 7,
    "wand": {
      "name": "随机复制 · 复制易爆",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "LIGHT_BULLET_TRIGGER",
      "SCATTER_4",
      "SPITTER",
      "SPITTER",
      "SPITTER",
      "DRAW_RANDOM",
      "EXPLOSIVE_PROJECTILE"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：复制随机法术",
      "section": "复制易爆"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：复制随机法术 / 复制易爆。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>复制易爆的投射物可以快速轻松地达到爆炸伤害阈值，造成 325 点爆炸伤害，这个机制详见易爆的投射物词条。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-304",
    "name": "随机复制 · 低蓝耗追踪",
    "subtitle": "Wiki 公式 · 追踪 + 额外法力 + 三重施法 + 泡泡火花 + …",
    "category": "机制",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "随机复制",
      "低蓝耗追踪"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：复制随机法术",
      "低蓝耗追踪",
      "低蓝耗追踪",
      "随机复制",
      "低蓝耗追踪"
    ],
    "capacity": 20,
    "wand": {
      "name": "随机复制 · 低蓝耗追踪",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.03,
      "rechargeTime": 0.02,
      "manaMax": 2,
      "manaCharge": 30,
      "spread": 0
    },
    "deck": [
      "HOMING",
      "MANA_REDUCE",
      "BURST_3",
      "BUBBLESHOT",
      "CHAINSAW",
      "DRAW_RANDOM"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：复制随机法术",
      "section": "低蓝耗追踪"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：复制随机法术 / 低蓝耗追踪。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>长笛和康特勒琴只有2最大法力，所以追踪一开始总是会被跳过。然后，复制随机法术复制追踪并将其添加到泡泡火花上。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-305",
    "name": "随机复制 · 规避天赋影响",
    "subtitle": "Wiki 公式 · 复制随机法术 + 传送魔弹",
    "category": "机制",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "随机复制",
      "规避天赋影响"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：复制随机法术",
      "规避天赋影响",
      "规避天赋影响",
      "随机复制",
      "规避天赋影响"
    ],
    "capacity": 2,
    "wand": {
      "name": "随机复制 · 规避天赋影响",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "DRAW_RANDOM",
      "TELEPORT_PROJECTILE"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：复制随机法术",
      "section": "规避天赋影响"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：复制随机法术 / 规避天赋影响。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>复制随机法术是“其他”类型，以额外修正形式生效的天赋（例如汇聚法术或回旋法术）不会影响“其他”类型的法术。这可以利用来避免将天赋中的额外修正添加到需要施放的投射物中。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-306",
    "name": "随机复制 · 无限次数修正",
    "subtitle": "Wiki 公式 · 物质吞噬者 + 复制随机法术 + 分裂弹",
    "category": "机制",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "随机复制",
      "无限次数修正"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：复制随机法术",
      "无限次数修正",
      "无限次数修正",
      "随机复制",
      "无限次数修正"
    ],
    "capacity": 3,
    "wand": {
      "name": "随机复制 · 无限次数修正",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "MATTER_EATER",
      "DRAW_RANDOM",
      "SPITTER"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：复制随机法术",
      "section": "无限次数修正"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：复制随机法术 / 无限次数修正。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>因为随机复制是“其他”法术，为该类型的法术添加修正不会消耗修正的剩余使用次数，因此这可以用来无限使用诸如化地为砂或物质吞噬者之类的修正。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-307",
    "name": "随机复制 · 27× 欧米茄",
    "subtitle": "Wiki 公式 · 二重施法 + 导弹 + 定时触手 + 三重施法 + …",
    "category": "机制",
    "difficulty": 3,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "随机复制",
      "27× 欧米茄"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：复制随机法术",
      "27× 欧米茄",
      "27× 欧米茄",
      "随机复制",
      "27× 欧米茄"
    ],
    "capacity": 9,
    "wand": {
      "name": "随机复制 · 27× 欧米茄",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_2",
      "MISSILE",
      "TENTACLE_TIMER",
      "BURST_3",
      "HEAVY_SHOT",
      "SPELLS_TO_POWER",
      "DRAW_3_RANDOM",
      "DRAW_RANDOM_X3",
      "OMEGA"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：复制随机法术",
      "section": "27× 欧米茄"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：复制随机法术 / 27× 欧米茄。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>这是递归法转力触手的一个变种，相比直接一分为十，该配置也能达到inf且卡顿更低。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-308",
    "name": "随机复制 · 稳定一分为多链 #1",
    "subtitle": "Wiki 公式 · 一分为十 ×2 + 电荷 + 火花弹 + 复制三个随机法术 + …",
    "category": "机制",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "随机复制",
      "稳定一分为多链",
      "变体 #1"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：复制随机法术",
      "稳定一分为多链",
      "稳定一分为多链",
      "随机复制",
      "稳定一分为多链"
    ],
    "capacity": 6,
    "wand": {
      "name": "随机复制 · 稳定一分为多链 #1",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "DIVIDE_10",
      "DIVIDE_10",
      "ELECTRIC_CHARGE",
      "LIGHT_BULLET",
      "DRAW_3_RANDOM",
      "RESET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：复制随机法术",
      "section": "稳定一分为多链"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：复制随机法术 / 稳定一分为多链。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>此配置会施放至少 121 个修正副本，最多 123 个。</li><li>以下配置基于相同原理，可复制 6 个修正和 2 个投射物。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-309",
    "name": "随机复制 · 稳定一分为多链 #2",
    "subtitle": "Wiki 公式 · 电荷 + 黑洞 + 二重施法 + 火花弹 + …",
    "category": "机制",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "随机复制",
      "稳定一分为多链",
      "变体 #2"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：复制随机法术",
      "稳定一分为多链",
      "稳定一分为多链",
      "随机复制",
      "稳定一分为多链"
    ],
    "capacity": 6,
    "wand": {
      "name": "随机复制 · 稳定一分为多链 #2",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "ELECTRIC_CHARGE",
      "BLACK_HOLE",
      "BURST_2",
      "LIGHT_BULLET",
      "DRAW_3_RANDOM",
      "RESET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：复制随机法术",
      "section": "稳定一分为多链"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：复制随机法术 / 稳定一分为多链。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><p>原页面没有为这条公式提供独立的分段说明，请以 Wiki 原页面与法术数据为准。</p><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-310",
    "name": "终结 · 行为的简单解释",
    "subtitle": "Wiki 公式 · 火花弹 + 触发火花弹 + 欧米伽 + 光 + …",
    "category": "机制",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "终结",
      "示例 1"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：终结",
      "终结 行为的简单解释 / 示例 1",
      "终结 行为的简单解释",
      "终结",
      "终结 行为的简单解释"
    ],
    "capacity": 6,
    "wand": {
      "name": "终结 · 行为的简单解释",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "LIGHT_BULLET",
      "LIGHT_BULLET_TRIGGER",
      "OMEGA",
      "LIGHT",
      "MATERIAL_WATER",
      "REGENERATION_FIELD"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：终结",
      "section": "终结 行为的简单解释 / 示例 1"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：终结 / 终结 行为的简单解释 / 示例 1。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>第一次施法抽取了 火花弹。</li><li>第二次施法抽取了 触发火花弹 ， 触发火花弹 抽取了 终结。</li><li>终结 依次禁抽复制弃牌堆的 火花弹 、手牌的 触发火花弹 以及牌库中的 光 、 水 和 活力之环。</li><li>所以第二次施法会发射一个带有上面所有法术的 触发火花弹。</li><li>由此可见终结的一般使用方法。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-311",
    "name": "终结 · 一分为多调用终结 #1",
    "subtitle": "Wiki 公式 · 伽马 + 火花弹 + 光 + 欧米伽",
    "category": "机制",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "终结",
      "示例 2",
      "变体 #1"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：终结",
      "使用法术调用 终结 / 示例 2：一分为多调用终结",
      "使用法术调用 终结",
      "一分为多调用终结",
      "终结",
      "一分为多调用终结"
    ],
    "capacity": 4,
    "wand": {
      "name": "终结 · 一分为多调用终结 #1",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "GAMMA",
      "LIGHT_BULLET",
      "LIGHT",
      "OMEGA"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：终结",
      "section": "使用法术调用 终结 / 示例 2：一分为多调用终结"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：终结 / 使用法术调用 终结 / 示例 2：一分为多调用终结。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>在第一次施法中，当 伽马 被抽取时， 终结 仍在牌库中，所以伽马所复制的 终结 可以复制牌库中的 终结 。 最终本次施法共释放了 2 个 光 和 2 个 火花弹 。</li><li>类似的，下面是一个使用一分为多法术复制终结的例子。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-312",
    "name": "终结 · 一分为多调用终结 #2",
    "subtitle": "Wiki 公式 · 二重施法 + 火花弹 + 一分为二 + 欧米伽",
    "category": "机制",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "终结",
      "示例 3",
      "变体 #2"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：终结",
      "使用法术调用 终结 / 示例 3：一分为多调用终结",
      "使用法术调用 终结",
      "一分为多调用终结",
      "终结",
      "一分为多调用终结"
    ],
    "capacity": 4,
    "wand": {
      "name": "终结 · 一分为多调用终结 #2",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_2",
      "LIGHT_BULLET",
      "DIVIDE_2",
      "OMEGA"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：终结",
      "section": "使用法术调用 终结 / 示例 3：一分为多调用终结"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：终结 / 使用法术调用 终结 / 示例 3：一分为多调用终结。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>注意，一分为多系列并不是递归法术(虽然它们复制递归法术仍会传递递归等级并使其增加 1 )。 这使得终结可以在手牌复制它们，加之终结没有因抽取进入手牌，使得整个过程中 终结 能被 一分为二 及 终结 的复制品作为目标法术复制。</li><li>最终，这次施法释放了 6 个 火花弹 。</li><li>从上述两个例子中可以发现，终结与其他高级法术混用时，结果往往与直觉不符，可能需要对法术行为过程进行一定的分析。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-313",
    "name": "终结 · 与禁抽",
    "subtitle": "Wiki 公式 · 欧米伽 + 缪 + 光 + 火花弹",
    "category": "机制",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "终结",
      "示例 4"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：终结",
      "终结 与禁抽 / 示例 4：终结与禁抽",
      "终结 与禁抽",
      "终结与禁抽",
      "终结",
      "终结与禁抽"
    ],
    "capacity": 4,
    "wand": {
      "name": "终结 · 与禁抽",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "OMEGA",
      "MU",
      "LIGHT",
      "LIGHT_BULLET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：终结",
      "section": "终结 与禁抽 / 示例 4：终结与禁抽"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：终结 / 终结 与禁抽 / 示例 4：终结与禁抽。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>我们看上面的序列， 终结 在复制 缪 时虽然打开了禁抽，但 缪 复制 光 时开启并在复制结束后关闭禁抽，因此 缪 自身的一次抽取仍能生效。</li><li>由此可见，能开关禁抽的法术这种“随手关灯”的习惯，会使得 终结 的禁抽并不总能保证生效。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-314",
    "name": "终结 · 复制法术",
    "subtitle": "Wiki 公式 · 条件 - 低生命值 + 条件 - 敌人数量 + 欧米伽 + 条件 - 投射物数量 + …",
    "category": "机制",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "终结",
      "示例 5"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：终结",
      "终结 复制法术 / 示例 5",
      "终结 复制法术",
      "终结",
      "终结 复制法术"
    ],
    "capacity": 5,
    "wand": {
      "name": "终结 · 复制法术",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "IF_HP",
      "IF_ENEMY",
      "OMEGA",
      "IF_PROJECTILE",
      "LIGHT_BULLET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：终结",
      "section": "终结 复制法术 / 示例 5"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：终结 / 终结 复制法术 / 示例 5。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>在这个案例中，我们默认上述所有条件的判定为满足条件，由于案例中不存在 条件-否则 和 条件-结束 ，我们可以把 条件-生命值 的行为简单视为：</li><li>丢弃牌库顶的法术。</li><li>进行一次抽取。</li><li>在单次施法过程中，我们发现，在 条件-生命值 将 条件-敌人数量 弃牌，并抽取 终结 后， 终结 先禁抽复制 条件-敌人数量 将 条件-投射物数量 弃牌 ，然后便进行了 条件-投射物数量 的复制。</li><li>（注：wiki自带的法术编辑器得到的施法流程与上述流程不完全一致，请以游戏内实际情况为准）</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-315",
    "name": "终结 · 的牌库位移",
    "subtitle": "Wiki 公式 · 欧米伽 + 追加触发 + 火花弹 + 分裂弹 + …",
    "category": "机制",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "终结",
      "示例 6"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：终结",
      "终结 的牌库位移 / 示例 6",
      "终结 的牌库位移",
      "终结",
      "终结 的牌库位移"
    ],
    "capacity": 5,
    "wand": {
      "name": "终结 · 的牌库位移",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "OMEGA",
      "ADD_TRIGGER",
      "LIGHT_BULLET",
      "SPITTER",
      "CHAINSAW"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：终结",
      "section": "终结 的牌库位移 / 示例 6"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：终结 / 终结 的牌库位移 / 示例 6。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>我们来看看第一次抽取发生了什么：</li><li>法杖抽取 终结 。</li><li>终结 跳过弃牌堆和手牌（没有符合条件的法术），开始复制牌库内法术。</li><li>终结 禁抽复制牌库第 1 个法术 追加触发。</li><li>追加触发 丢弃牌库中的 追加触发 和 火花弹 。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-316",
    "name": "终结 · 法转力触手",
    "subtitle": "Wiki 公式 · 定时触手 + 沉重一击 + 法术变力量 + 一分为四 + …",
    "category": "机制",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "终结",
      "示例 7"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：终结",
      "终结 的简单应用 / 示例 7：法转力触手",
      "终结 的简单应用",
      "法转力触手",
      "终结",
      "法转力触手"
    ],
    "capacity": 6,
    "wand": {
      "name": "终结 · 法转力触手",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "TENTACLE_TIMER",
      "HEAVY_SHOT",
      "SPELLS_TO_POWER",
      "DIVIDE_4",
      "OMEGA",
      "MISSILE"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：终结",
      "section": "终结 的简单应用 / 示例 7：法转力触手"
    },
    "refs": [
      {
        "page": "专家攻略：终极输出武器",
        "section": "递归之终结"
      }
    ],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：终结 / 终结 的简单应用 / 示例 7：法转力触手。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>这是一个经典的 终结 使用案例，通过 一分为多 和 终结 的相互调用，这个序列单次施法可以放出大量的 触手 、 导弹 及修正法术。</li><li>6格，仅需6格，此配置就能给61魔球的三眼一记重击。但是很明显，此配置的缺点非常多，比如因为欧米茄而不能在剩余法术槽里放法术。</li><li>想必你也看出来了，此配置的原理有D4+欧米茄组成的递归，让法术总量成倍翻，实现对法杖容量极致压缩的同时打出巨额伤害。</li></ul><div class=\"rules\" style=\"font-size:10px;color:#7f9a9c\">其他收录来源：专家攻略：终极输出武器 / 递归之终结。</div><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-317",
    "name": "终结 · omg800",
    "subtitle": "Wiki 公式 · 欧米伽 + 一分为十 + 一分为四 + 一分为二 ×2 + …",
    "category": "机制",
    "difficulty": 3,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "终结",
      "示例 9"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：终结",
      "两个案例：用 终结 实现无损主干 / 示例 9：omg800",
      "两个案例：用 终结 实现无损主干",
      "omg800",
      "终结",
      "omg800"
    ],
    "capacity": 10,
    "wand": {
      "name": "终结 · omg800",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "OMEGA",
      "DIVIDE_10",
      "DIVIDE_4",
      "DIVIDE_2",
      "ADD_TRIGGER",
      "IF_HP",
      "DIVIDE_2",
      "LIGHT",
      "LIGHT",
      "IF_END"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：终结",
      "section": "两个案例：用 终结 实现无损主干 / 示例 9：omg800"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：终结 / 两个案例：用 终结 实现无损主干 / 示例 9：omg800。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>在这个案例中，我们将序列分为类似于Tau800的两个部分：</li><li>激发组件：终结 。</li><li>复用组件：终结 后的法术序列，分为以下两部分。</li><li>复制序列：Dn链 - 追加触发,与Tau800中作用方式一致。</li><li>修正及弃牌序列：条件-生命值 - 一分为二 - 修正 - 条件-结束。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-318",
    "name": "终结 · omg1600 #1",
    "subtitle": "Wiki 公式 · 一分为十 ×3 + 火花弹 + 欧米伽 + 一分为四 ×2 + …",
    "category": "机制",
    "difficulty": 4,
    "difficultyLabel": "高难",
    "tags": [
      "Wiki公式",
      "终结",
      "示例 10",
      "变体 #1"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：终结",
      "两个案例：用 终结 实现无损主干 / 示例 10：omg1600",
      "两个案例：用 终结 实现无损主干",
      "omg1600",
      "终结",
      "omg1600"
    ],
    "capacity": 16,
    "wand": {
      "name": "终结 · omg1600 #1",
      "shuffle": false,
      "spellsPerCast": 26,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "DIVIDE_10",
      "LIGHT_BULLET",
      "OMEGA",
      "DIVIDE_10",
      "DIVIDE_4",
      "DIVIDE_2",
      "ADD_TRIGGER",
      "DIVIDE_10",
      "DIVIDE_4",
      "DIVIDE_2",
      "ADD_TRIGGER",
      "IF_HP",
      "DIVIDE_2",
      "LIGHT",
      "LIGHT",
      "IF_END"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：终结",
      "section": "两个案例：用 终结 实现无损主干 / 示例 10：omg1600"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：终结 / 两个案例：用 终结 实现无损主干 / 示例 10：omg1600。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>通过提前将一个 D10 放入手牌(或弃牌堆)的方式，我们可以通过一个 终结 形成两次D800。</li><li>对于这种结构，我们可以称其为终结1600或omega1600(简称omg1600)。</li><li>通过上述两个案例，我们就得到了以 终结 为核心实现的omg800与omg1600。</li><li>在实际使用中，我们可以通过使用其他法术调用的方式，将omg-dn的蓝耗控制在可以接受的范围内</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-319",
    "name": "终结 · omg1600 #2",
    "subtitle": "Wiki 公式 · 追加触发 ×3 + 一分为十 ×3 + 火花弹 + 伽马 + …",
    "category": "机制",
    "difficulty": 5,
    "difficultyLabel": "终局",
    "tags": [
      "Wiki公式",
      "终结",
      "示例 11",
      "变体 #2"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：终结",
      "两个案例：用 终结 实现无损主干 / 示例 11：omg1600",
      "两个案例：用 终结 实现无损主干",
      "omg1600",
      "终结",
      "omg1600"
    ],
    "capacity": 22,
    "wand": {
      "name": "终结 · omg1600 #2",
      "shuffle": false,
      "spellsPerCast": 26,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "ADD_TRIGGER",
      "DIVIDE_10",
      "LIGHT_BULLET",
      "GAMMA",
      "DIVIDE_10",
      "DIVIDE_4",
      "DIVIDE_2",
      "ADD_TRIGGER",
      "DIVIDE_10",
      "DIVIDE_4",
      "DIVIDE_2",
      "ADD_TRIGGER",
      "IF_HP",
      "LIGHT",
      "LIGHT",
      "BLOOD_MAGIC",
      "LANCE_HOLY",
      "DIVIDE_2",
      "IF_END",
      "DIVIDE_2",
      "RESET",
      "OMEGA"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：终结",
      "section": "两个案例：用 终结 实现无损主干 / 示例 11：omg1600"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：终结 / 两个案例：用 终结 实现无损主干 / 示例 11：omg1600。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>在这个案例中，我们用仅仅70的蓝耗就放出了一个触发火花弹，其中包含1602个光和一个圣枪。(序列并非最优，仅作为示范)</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-320",
    "name": "终结 · omg800回绕利用师范",
    "subtitle": "Wiki 公式 · 追加触发 ×2 + 欧米伽 ×2 + 火花弹 + 一分为十 + …",
    "category": "机制",
    "difficulty": 4,
    "difficultyLabel": "高难",
    "tags": [
      "Wiki公式",
      "终结",
      "示例 12"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：终结",
      "无损主干与回绕利用 / 示例 12：omg800回绕利用师范",
      "无损主干与回绕利用",
      "omg800回绕利用师范",
      "终结",
      "omg800回绕利用师范"
    ],
    "capacity": 13,
    "wand": {
      "name": "终结 · omg800回绕利用师范",
      "shuffle": false,
      "spellsPerCast": 26,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "ADD_TRIGGER",
      "OMEGA",
      "OMEGA",
      "LIGHT_BULLET",
      "DIVIDE_10",
      "DIVIDE_4",
      "DIVIDE_2",
      "ADD_TRIGGER",
      "IF_HP",
      "DIVIDE_2",
      "LIGHT",
      "LIGHT",
      "IF_END"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：终结",
      "section": "无损主干与回绕利用 / 示例 12：omg800回绕利用师范"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：终结 / 无损主干与回绕利用 / 示例 12：omg800回绕利用师范。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>如上图中的序列，在 终结 被全部抽取入手牌前，无损主干部分不会被抽取破坏，且每个被抽取的 终结 均能产生一次omg800。</li><li>类似地，我们也可以对omg1600的结构进行设计以达到反复利用的效果。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-321",
    "name": "终结 · omg1600回绕利用示范",
    "subtitle": "Wiki 公式 · 穷尽施法 + 条件 - 间隔 ×2 + 一分为十 ×3 + 欧米伽 ×2 + …",
    "category": "机制",
    "difficulty": 5,
    "difficultyLabel": "终局",
    "tags": [
      "Wiki公式",
      "终结",
      "示例 13"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：终结",
      "无损主干与回绕利用 / 示例 13：omg1600回绕利用示范",
      "无损主干与回绕利用",
      "omg1600回绕利用示范",
      "终结",
      "omg1600回绕利用示范"
    ],
    "capacity": 19,
    "wand": {
      "name": "终结 · omg1600回绕利用示范",
      "shuffle": false,
      "spellsPerCast": 26,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_X",
      "IF_HALF",
      "DIVIDE_10",
      "OMEGA",
      "OMEGA",
      "IF_END",
      "DIVIDE_10",
      "DIVIDE_4",
      "DIVIDE_2",
      "ADD_TRIGGER",
      "DIVIDE_10",
      "DIVIDE_4",
      "DIVIDE_2",
      "ADD_TRIGGER",
      "IF_ELSE",
      "LIGHT",
      "LIGHT",
      "IF_HALF"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：终结",
      "section": "无损主干与回绕利用 / 示例 13：omg1600回绕利用示范"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：终结 / 无损主干与回绕利用 / 示例 13：omg1600回绕利用示范。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>如上图中的序列，我们也可以采用条件法术丢弃激发组件的法术。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-322",
    "name": "追加触发 · 的工作原理",
    "subtitle": "Wiki 公式 · 一分为四 + 追加触发 + 火花弹 ×4 + 泡泡火花 ×4",
    "category": "机制",
    "difficulty": 3,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "追加触发",
      "追加触发的工作原理"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：追加触发系列",
      "追加触发的工作原理",
      "追加触发的工作原理",
      "追加触发",
      "追加触发的工作原理"
    ],
    "capacity": 10,
    "wand": {
      "name": "追加触发 · 的工作原理",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "DIVIDE_4",
      "ADD_TRIGGER",
      "LIGHT_BULLET",
      "BUBBLESHOT",
      "LIGHT_BULLET",
      "BUBBLESHOT",
      "LIGHT_BULLET",
      "BUBBLESHOT",
      "LIGHT_BULLET",
      "BUBBLESHOT"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：追加触发系列",
      "section": "追加触发的工作原理"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：追加触发系列 / 追加触发的工作原理。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>这个魔杖的施法流程如下所示：</li><li>一分为四复制追加触发。</li><li>第 1 个追加触发找到火花弹作为目标，泡泡火花作为载荷，但这个追加触发的副本被一分为四禁用了抽取，导致它只能施放一个火花弹，并丢弃追加触发和火花弹。</li><li>第 2 个追加触发检视牌库，找到泡泡火花作为目标，火花弹作为载荷，没有发生什么奇怪的事情，追加触发丢弃泡泡火花并准备发射带有触发的泡泡火花，携带一个火花弹。注意这里火花弹是作为触发的载荷被抽取的。</li><li>第 3 个和第 4 个工作方式与第 2 个相同。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-323",
    "name": "追加触发 · 廉价法术示例",
    "subtitle": "Wiki 公式 · 追加触发 + 物质吞噬者 + 神圣投枪",
    "category": "机制",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "追加触发",
      "示例 1"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：追加触发系列",
      "廉价无次数限制法术 / 示例 1：廉价法术示例",
      "廉价无次数限制法术",
      "廉价法术示例",
      "追加触发",
      "廉价法术示例"
    ],
    "capacity": 3,
    "wand": {
      "name": "追加触发 · 廉价法术示例",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "ADD_TRIGGER",
      "MATTER_EATER",
      "LANCE_HOLY"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：追加触发系列",
      "section": "廉价无次数限制法术 / 示例 1：廉价法术示例"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：追加触发系列 / 廉价无次数限制法术 / 示例 1：廉价法术示例。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>这根法杖可以以 10 点法力打出一个带物吞的神圣投枪。物吞不会消耗次数，但必须有次数才能生效。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-324",
    "name": "追加触发 · 搭配有效目标弃牌的回绕",
    "subtitle": "Wiki 公式 · 三重施法 + 追加触发 ×3 + 伤害增强 ×3 + 黏液球 + …",
    "category": "机制",
    "difficulty": 3,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "追加触发",
      "示例 2"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：追加触发系列",
      "利用有效目标回绕复用修正 / 示例 2：搭配有效目标弃牌的回绕",
      "利用有效目标回绕复用修正",
      "搭配有效目标弃牌的回绕",
      "追加触发",
      "搭配有效目标弃牌的回绕"
    ],
    "capacity": 9,
    "wand": {
      "name": "追加触发 · 搭配有效目标弃牌的回绕",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_3",
      "ADD_TRIGGER",
      "ADD_TRIGGER",
      "ADD_TRIGGER",
      "DAMAGE",
      "DAMAGE",
      "DAMAGE",
      "SLIMEBALL",
      "BLACK_HOLE"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：追加触发系列",
      "section": "利用有效目标回绕复用修正 / 示例 2：搭配有效目标弃牌的回绕"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：追加触发系列 / 利用有效目标回绕复用修正 / 示例 2：搭配有效目标弃牌的回绕。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>第一个追加触发被抽取时，它会找到粘液球并丢弃它们之间的所有法术（包括后两个追加触发），然后因为牌库无牌找不到载荷而终止。接着还有 2 次抽取，法杖发生了回绕，第 2 个、第 3 个追加触发也做了相似的事情。最终我们打出了 9 个伤害增强的 3 个粘液球。</li><li>这里黑洞的剩余次数为 0。如果没有这个黑洞，粘液球将对施法块应用加速度、散射角度和施放延迟的修改三次，但由于这个黑洞使有效载荷检查成功，所以没有应用这些修改。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-325",
    "name": "追加触发 · 多次复用",
    "subtitle": "Wiki 公式 · 四重施法 + 黏液球 + 追加触发 ×2 + 伤害增强 ×3",
    "category": "机制",
    "difficulty": 3,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "追加触发",
      "示例 3"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：追加触发系列",
      "利用无效目标复用修正 / 示例 3：多次复用",
      "利用无效目标复用修正",
      "多次复用",
      "追加触发",
      "多次复用"
    ],
    "capacity": 7,
    "wand": {
      "name": "追加触发 · 多次复用",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_4",
      "SLIMEBALL",
      "ADD_TRIGGER",
      "ADD_TRIGGER",
      "DAMAGE",
      "DAMAGE",
      "DAMAGE"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：追加触发系列",
      "section": "利用无效目标复用修正 / 示例 3：多次复用"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：追加触发系列 / 利用无效目标复用修正 / 示例 3：多次复用。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>在这里两个追加触发都没有找到合法的目标，因此它们各调用了 3 次伤害增强，没有弃置任何法术就结束了。最后仍然在牌库中的 3 个伤害增强被抽取。于是我们得到了一个被应用了 9 个伤害增强的粘液球。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-326",
    "name": "追加触发 · 禁抽 D800",
    "subtitle": "Wiki 公式 · 二重施法 + 一分为十 ×2 + 一分为四 + 一分为二 + …",
    "category": "机制",
    "difficulty": 4,
    "difficultyLabel": "高难",
    "tags": [
      "Wiki公式",
      "追加触发",
      "示例 4"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：追加触发系列",
      "利用无效目标复用修正 / 示例 4：禁抽 D800",
      "利用无效目标复用修正",
      "禁抽 D800",
      "追加触发",
      "禁抽 D800"
    ],
    "capacity": 11,
    "wand": {
      "name": "追加触发 · 禁抽 D800",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_2",
      "DIVIDE_10",
      "DIVIDE_10",
      "DIVIDE_4",
      "DIVIDE_2",
      "ADD_TRIGGER",
      "LIFETIME_DOWN",
      "LIFETIME",
      "BLOOD_MAGIC",
      "LIGHT_BULLET",
      "NUKE_GIGA"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：追加触发系列",
      "section": "利用无效目标复用修正 / 示例 4：禁抽 D800"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：追加触发系列 / 利用无效目标复用修正 / 示例 4：禁抽 D800。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>这个示例中，第一次施法会打出一个被 801 个红蓝表修正的火花弹，而巨型核弹仍然留在牌库中。一分为多链 - 追加触发 - 修正集群 - 血魔法是许多法杖中一个常见的模块，这个模块消耗一次抽取，能够施放 N+1 次修正集群（N 是一分链复制的总数）。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-327",
    "name": "追加触发 · 使用条件法术避免直接抽取修正",
    "subtitle": "Wiki 公式 · 三重施法 + 黏液球 + 追加触发 ×2 + 条件 - 间隔 ×2 + …",
    "category": "机制",
    "difficulty": 3,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "追加触发",
      "示例 5"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：追加触发系列",
      "利用无效目标复用修正 / 示例 5：使用条件法术避免直接抽取修正",
      "利用无效目标复用修正",
      "使用条件法术避免直接抽取修正",
      "追加触发",
      "使用条件法术避免直接抽取修正"
    ],
    "capacity": 10,
    "wand": {
      "name": "追加触发 · 使用条件法术避免直接抽取修正",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_3",
      "SLIMEBALL",
      "ADD_TRIGGER",
      "ADD_TRIGGER",
      "IF_HALF",
      "IF_HALF",
      "DAMAGE",
      "DAMAGE",
      "DAMAGE",
      "IF_END"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：追加触发系列",
      "section": "利用无效目标复用修正 / 示例 5：使用条件法术避免直接抽取修正"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：追加触发系列 / 利用无效目标复用修正 / 示例 5：使用条件法术避免直接抽取修正。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>这里使用了两个条件每隔来保证法杖不直接抽取伤害增强。这里不用魔杖刷新的原因是它是一个实用类法术。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-328",
    "name": "追加触发 · 使用多重施放来实现 #1",
    "subtitle": "Wiki 公式 · 追加定时 + 伤害增强 ×4 + 孢子球 + 二重施法 + …",
    "category": "机制",
    "difficulty": 3,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "追加触发",
      "示例 7",
      "变体 #1"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：追加触发系列",
      "多次回绕来制造触发链 / 示例 7：使用多重施放来实现",
      "多次回绕来制造触发链",
      "使用多重施放来实现",
      "追加触发",
      "使用多重施放来实现"
    ],
    "capacity": 8,
    "wand": {
      "name": "追加触发 · 使用多重施放来实现 #1",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "ADD_TIMER",
      "DAMAGE",
      "DAMAGE",
      "DAMAGE",
      "DAMAGE",
      "POLLEN",
      "BURST_2",
      "BUBBLESHOT"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：追加触发系列",
      "section": "多次回绕来制造触发链 / 示例 7：使用多重施放来实现"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：追加触发系列 / 多次回绕来制造触发链 / 示例 7：使用多重施放来实现。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>这根魔杖施放花粉的（相关）定时触发投射物，它的有效载荷包括泡泡火花和花粉；所有三个投射物都将有四个伤害增强修正。在这个魔杖设计中，魔杖回绕时伤害增强被抽取并施放；我们可以在追加定时触发和伤害增强修正中插入一个追加触发来避免这些花费。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-329",
    "name": "追加触发 · 使用多重施放来实现 #2",
    "subtitle": "Wiki 公式 · 追加定时 + 追加触发 + 伤害增强 ×4 + 孢子球 + …",
    "category": "机制",
    "difficulty": 3,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "追加触发",
      "示例 7",
      "变体 #2"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：追加触发系列",
      "多次回绕来制造触发链 / 示例 7：使用多重施放来实现",
      "多次回绕来制造触发链",
      "使用多重施放来实现",
      "追加触发",
      "使用多重施放来实现"
    ],
    "capacity": 9,
    "wand": {
      "name": "追加触发 · 使用多重施放来实现 #2",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "ADD_TIMER",
      "ADD_TRIGGER",
      "DAMAGE",
      "DAMAGE",
      "DAMAGE",
      "DAMAGE",
      "POLLEN",
      "BURST_2",
      "BUBBLESHOT"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：追加触发系列",
      "section": "多次回绕来制造触发链 / 示例 7：使用多重施放来实现"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：追加触发系列 / 多次回绕来制造触发链 / 示例 7：使用多重施放来实现。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>这实际上并不是在定时触发投射物的有效载荷内创建一个碰撞触发投射物，因为追加触发的有效载荷检测失败了（双重法术和泡泡火花都在手牌，所以追加触发的有效载荷搜索没有在牌库中找到任何留下的可以作为有效载荷的法术） 这个技巧可以和示例 B1相结合来使修正在定时触发器上应用一次并在它的有效载荷上应用多次，这位已经演示过这种类型的设计：demonstrated by AlexXsWx。</li><li>如果第一个目标投射物或某些修正不能作为有效载荷，可以使用一个音符。在第一个例子中应用的效果如下：</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-330",
    "name": "追加触发 · 使用多重施放来实现 #3",
    "subtitle": "Wiki 公式 · 追加触发 + 伤害增强 ×4 + 康特勒琴 - 音符A + 孢子球 + …",
    "category": "机制",
    "difficulty": 3,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "追加触发",
      "示例 7",
      "变体 #3"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：追加触发系列",
      "多次回绕来制造触发链 / 示例 7：使用多重施放来实现",
      "多次回绕来制造触发链",
      "使用多重施放来实现",
      "追加触发",
      "使用多重施放来实现"
    ],
    "capacity": 9,
    "wand": {
      "name": "追加触发 · 使用多重施放来实现 #3",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "ADD_TRIGGER",
      "DAMAGE",
      "DAMAGE",
      "DAMAGE",
      "KANTELE_A",
      "DAMAGE",
      "POLLEN",
      "BURST_2",
      "BUBBLESHOT"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：追加触发系列",
      "section": "多次回绕来制造触发链 / 示例 7：使用多重施放来实现"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：追加触发系列 / 多次回绕来制造触发链 / 示例 7：使用多重施放来实现。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>这产生了一个带有四个伤害增强修正的花粉的相关投射物，包含一个泡泡火花和一个音符作为有效载荷，每个只有三个伤害增强修正。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-331",
    "name": "追加触发 · 使用多投射物法术来实现 #1",
    "subtitle": "Wiki 公式 · 追加定时 ×2 + 环绕路径 + 球状闪电 + 黑洞",
    "category": "机制",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "追加触发",
      "示例 8",
      "变体 #1"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：追加触发系列",
      "多次回绕来制造触发链 / 示例 8：使用多投射物法术来实现",
      "多次回绕来制造触发链",
      "使用多投射物法术来实现",
      "追加触发",
      "使用多投射物法术来实现"
    ],
    "capacity": 5,
    "wand": {
      "name": "追加触发 · 使用多投射物法术来实现 #1",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "ADD_TIMER",
      "ADD_TIMER",
      "ORBIT_SHOT",
      "BALL_LIGHTNING",
      "BLACK_HOLE"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：追加触发系列",
      "section": "多次回绕来制造触发链 / 示例 8：使用多投射物法术来实现"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：追加触发系列 / 多次回绕来制造触发链 / 示例 8：使用多投射物法术来实现。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>黑洞的剩余使用次数为0。（这跟魔杖可以通过在前面添加额外的追加定时触发来随意地扩展（尽管如果击中任何东西将会产生大量延迟，见下面的讨论））</li><li>它的启动看起来（大体上，详见之后的描述）就像三个球状闪电在空中沿轨迹运行，除非它们击中任何东西，在这种情况下它可以迅速产生大量的投射物（潜在的延迟问题），因为球状闪电投射物自带穿刺魔弹效果，可以碰撞触发多次（即使这是追加定时触发）。每次施放时，牌库的运行看起来是这样的：</li><li>第一个追加定时触发调用盘旋魔弹，将球状闪电作为目标，并在看到黑洞后认为有效载荷测试“成功”。它将分别创建三个闪电球触发投射物，每个投射物都会尝试抽取有效载荷。</li><li>第一个追加定时触发的第一个球状闪电触发器丢弃0使用次数的黑洞，并停止在牌库末端，未能加载有效载荷。</li><li>第一个追加定时触发的第二个球状闪电触发器把弃牌堆移回牌库，抽取第二个追加定时触发作为有效载荷。第二个追加定时触发的工作方式与第一个相同，调用盘旋魔弹，找到目标和有效载荷。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-332",
    "name": "追加触发 · 使用多投射物法术来实现 #2",
    "subtitle": "Wiki 公式 · 追加定时 ×4 + 环绕路径 + 逐渐减速 + 三联魔弹 + …",
    "category": "机制",
    "difficulty": 3,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "追加触发",
      "示例 8",
      "变体 #2"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：追加触发系列",
      "多次回绕来制造触发链 / 示例 8：使用多投射物法术来实现",
      "多次回绕来制造触发链",
      "使用多投射物法术来实现",
      "追加触发",
      "使用多投射物法术来实现"
    ],
    "capacity": 8,
    "wand": {
      "name": "追加触发 · 使用多投射物法术来实现 #2",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "ADD_TIMER",
      "ADD_TIMER",
      "ADD_TIMER",
      "ADD_TIMER",
      "ORBIT_SHOT",
      "DECELERATING_SHOT",
      "BUCKSHOT",
      "BLACK_HOLE"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：追加触发系列",
      "section": "多次回绕来制造触发链 / 示例 8：使用多投射物法术来实现"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：追加触发系列 / 多次回绕来制造触发链 / 示例 8：使用多投射物法术来实现。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>黑洞的剩余使用次数为0。（这跟魔杖可以通过在前面添加额外的追加定时触发来随意地扩展）</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-333",
    "name": "抽取 · 法术预载 #1",
    "subtitle": "Wiki 公式 · 二重施法 + 火花弹 ×2",
    "category": "机制",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "抽取",
      "示例 1",
      "变体 #1"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：抽取",
      "法术预载 / 示例 1",
      "法术预载",
      "抽取",
      "法术预载"
    ],
    "capacity": 5,
    "wand": {
      "name": "抽取 · 法术预载 #1",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_2",
      "LIGHT_BULLET",
      "LIGHT_BULLET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：抽取",
      "section": "法术预载 / 示例 1"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：抽取 / 法术预载 / 示例 1。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>点击法杖，法杖的施法数为 1，于是法杖本身进行一次抽取。</li><li>二重施法被抽取，抽取数 +2，此时的净抽取数为 1-1+2=2。</li><li>第二第三个格子是空的，我们跳过，一直抽取到第一个火花弹，由于火花弹本身不带抽取属性，也就是抽取数不会 +1，此时的抽取数为 2-1=1。</li><li>接下来继续抽取到第二个火花弹，此时的抽取数为 1-1=0，抽取数归零。</li><li>此时我们已经无法再接着抽取法术了，预载结束，施法块中包含的就是两个火花弹（二重施法没有效果不计在内）。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-334",
    "name": "抽取 · 法术预载 #2",
    "subtitle": "Wiki 公式 · 伤害增强 + 二重施法 + 三重施法 + 火花弹 ×4 + …",
    "category": "机制",
    "difficulty": 3,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "抽取",
      "示例 2",
      "变体 #2"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：抽取",
      "法术预载 / 示例 2",
      "法术预载",
      "抽取",
      "法术预载"
    ],
    "capacity": 9,
    "wand": {
      "name": "抽取 · 法术预载 #2",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "DAMAGE",
      "BURST_2",
      "BURST_3",
      "LIGHT_BULLET",
      "LIGHT_BULLET",
      "LIGHT_BULLET",
      "SPEED",
      "LIGHT_BULLET",
      "NUKE"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：抽取",
      "section": "法术预载 / 示例 2"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：抽取 / 法术预载 / 示例 2。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>按照抽取来源，把第一次发射的预载的过程画成树，大概如右图所示。详细的预载过程如下：</li><li>法杖抽 1，抽到伤害增强，执行，抽取 +1。净抽取为 1。</li><li>伤害增强抽 1，抽到二重法术，执行，抽取 +2。净抽取为 2。</li><li>二重法术第一抽，先抽到三重法术，执行，抽取 +3。净抽取为 4。</li><li>三重法术连抽 3 次，都抽到火花弹，分别执行，抽取不增加。净抽取为 1。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-335",
    "name": "抽取 · 施法块",
    "subtitle": "Wiki 公式 · 三重施法 + 三联魔弹 + 光 + 火花弹 + …",
    "category": "机制",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "抽取",
      "示例 3"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：抽取",
      "施法块 / 示例 3：示例",
      "施法块",
      "示例",
      "抽取",
      "施法块"
    ],
    "capacity": 7,
    "wand": {
      "name": "抽取 · 施法块",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_3",
      "BUCKSHOT",
      "LIGHT",
      "LIGHT_BULLET",
      "DAMAGE"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：抽取",
      "section": "施法块 / 示例 3：示例"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：抽取 / 施法块 / 示例 3：示例。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>如果你之前只对施法序列有一个模糊的了解，你可能会误以为这个序列最终会射出一个无修正的三联魔弹和一个光修正的火花弹，而伤害增强没有发挥作用。事实上，这根法杖的施法结果是同时带有光修正和伤害增强的三联魔弹和火花弹。</li><li>根据施法块的概念，我们来对它进行一个拆解。</li><li>法杖抽三重施法，它提供三次抽取，自己本身不对施法块做任何事情。</li><li>然后，三联魔弹被抽取，它向施法块的投射物列表中追加了三颗三联魔弹的投射物。</li><li>接着光被抽取，它向施法块的施法状态中追加一个光效果，然后抽取 1 次。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-336",
    "name": "抽取 · 用触发分割施法块的示例",
    "subtitle": "Wiki 公式 · 二重施法 + 触发火花弹 + 三重施法 + 伤害增强 + …",
    "category": "机制",
    "difficulty": 3,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "抽取",
      "示例 4"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：抽取",
      "触发分隔施法块 / 示例 4：用触发分割施法块的示例",
      "触发分隔施法块",
      "用触发分割施法块的示例",
      "抽取",
      "用触发分割施法块的示例"
    ],
    "capacity": 8,
    "wand": {
      "name": "抽取 · 用触发分割施法块的示例",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_2",
      "LIGHT_BULLET_TRIGGER",
      "BURST_3",
      "DAMAGE",
      "DIGGER",
      "DIGGER",
      "DIGGER",
      "PIERCING_SHOT"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：抽取",
      "section": "触发分隔施法块 / 示例 4：用触发分割施法块的示例"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：抽取 / 触发分隔施法块 / 示例 4：用触发分割施法块的示例。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>法杖抽二重，二重抽触发火花弹，它们都在主施法块中。火花弹储存主施法块，并创建新的子施法块。</li><li>触发火花弹抽三重，三重抽红拳，红拳抽钻头，三重接着抽剩余的两个钻头，然后子施法块预载结束。从三重法术开始，它们都在子施法块中。</li><li>回到主施法块，此时我们完成了一个新的施法块的构建，它将成为触发火花弹的载荷。</li><li>二重法术还剩一个抽取，抽到穿刺。</li><li>穿刺无牌可抽，主施法块预载完成，施放法术。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-337",
    "name": "抽取 · 回绕示例",
    "subtitle": "Wiki 公式 · 二重施法 + 火花弹 ×3 + 光",
    "category": "机制",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "抽取",
      "示例 5"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：抽取",
      "回绕 / 示例 5：回绕示例",
      "回绕",
      "回绕示例",
      "抽取",
      "回绕示例"
    ],
    "capacity": 5,
    "wand": {
      "name": "抽取 · 回绕示例",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_2",
      "LIGHT_BULLET",
      "LIGHT_BULLET",
      "LIGHT_BULLET",
      "LIGHT"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：抽取",
      "section": "回绕 / 示例 5：回绕示例"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：抽取 / 回绕 / 示例 5：回绕示例。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>第 1 次施法：</li><li>法杖抽取二重法术。</li><li>二重法术抽取两个火花弹。</li><li>预载结束，发射两个火花弹，双重法术和火花弹被弃置，并应用施法延迟。</li><li>第 2 次施法：</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-338",
    "name": "抽取 · 法杖抽取本身不导致回绕",
    "subtitle": "Wiki 公式 · 火花弹 ×7",
    "category": "机制",
    "difficulty": 3,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "抽取",
      "示例 6"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：抽取",
      "回绕 / 示例 6：法杖抽取本身不导致回绕",
      "回绕",
      "法杖抽取本身不导致回绕",
      "抽取",
      "法杖抽取本身不导致回绕"
    ],
    "capacity": 7,
    "wand": {
      "name": "抽取 · 法杖抽取本身不导致回绕",
      "shuffle": false,
      "spellsPerCast": 3,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "LIGHT_BULLET",
      "LIGHT_BULLET",
      "LIGHT_BULLET",
      "LIGHT_BULLET",
      "LIGHT_BULLET",
      "LIGHT_BULLET",
      "LIGHT_BULLET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：抽取",
      "section": "回绕 / 示例 6：法杖抽取本身不导致回绕"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：抽取 / 回绕 / 示例 6：法杖抽取本身不导致回绕。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>法杖本身的施法数的情况加上多重施法后，施法序列会变得复杂起来，所以在进行学习时尽量使用施法数为 1 的法杖，以更清晰的梳理施法序列。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-339",
    "name": "抽取 · 无效抽取搭配回绕",
    "subtitle": "Wiki 公式 · 追踪 + 核弹 + 额外法力",
    "category": "机制",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "抽取",
      "示例 7"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：抽取",
      "无效抽取 / 示例 7：无效抽取搭配回绕",
      "无效抽取",
      "无效抽取搭配回绕",
      "抽取",
      "无效抽取搭配回绕"
    ],
    "capacity": 3,
    "wand": {
      "name": "抽取 · 无效抽取搭配回绕",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 240,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "HOMING",
      "NUKE",
      "MANA_REDUCE"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：抽取",
      "section": "无效抽取 / 示例 7：无效抽取搭配回绕"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：抽取 / 无效抽取 / 示例 7：无效抽取搭配回绕。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>法杖先抽取追踪，追踪想抽取核弹，此时法力为 240-70=170 点，无法施放 200 蓝耗的核弹，因此核弹进入弃牌堆。</li><li>于是追踪转而抽取下一个法术，也就是蓝球，此时法力变为 170-(-30)=200 点。</li><li>弃牌堆有法术，并且蓝球有多余的抽取，发生了回绕，此时法力刚好足以施放核弹。</li><li>结果就是，我们只进行了一次施法就发生了回绕，并且还进入了充能。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-340",
    "name": "抽取 · 始终施放",
    "subtitle": "Wiki 公式 · 加速 + 分裂弹 + 能量球",
    "category": "机制",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "抽取",
      "始终施放"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：抽取",
      "始终施放",
      "始终施放",
      "抽取",
      "始终施放"
    ],
    "capacity": 3,
    "wand": {
      "name": "抽取 · 始终施放",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "SPEED",
      "SPITTER",
      "SLOW_BULLET"
    ],
    "alwaysCast": [
      "LIGHT_BULLET_TRIGGER_2"
    ],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：抽取",
      "section": "始终施放"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：抽取 / 始终施放。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>这个例子中，双重触发火花弹由于带有 2 次抽取，它的抽取会正常工作。首先抽取到加速，由于仍在始终施放阶段，加速的抽取数是 1，它不会抽取；然后抽取分裂弹。最后法杖抽取能量球。于是法杖最终射出一个携带了加速分裂弹的双重触发火花弹，以及一个能量球。</li><li>施法结束进行弃牌时，手牌中的始终施放法术会直接被消除，并不会进入弃牌堆。但是有一些方法可以使得始终施放法术进入正常的牌堆，这会使得牌库内的法术增加。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-341",
    "name": "手牌弃牌 · 利用常规弃牌机制获得无限次数修正 #1",
    "subtitle": "Wiki 公式 · 物质吞噬者 + 康特勒琴 - 音符A",
    "category": "机制",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "手牌弃牌",
      "示例 1",
      "变体 #1"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：从手牌中弃牌",
      "利用常规弃牌机制获得无限次数修正 / 示例 1",
      "利用常规弃牌机制获得无限次数修正",
      "手牌弃牌",
      "利用常规弃牌机制获得无限次数修正"
    ],
    "capacity": 2,
    "wand": {
      "name": "手牌弃牌 · 利用常规弃牌机制获得无限次数修正 #1",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "MATTER_EATER",
      "KANTELE_A"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：从手牌中弃牌",
      "section": "利用常规弃牌机制获得无限次数修正 / 示例 1"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：从手牌中弃牌 / 利用常规弃牌机制获得无限次数修正 / 示例 1。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>搭配非投射物法术实现的无限次数的物质吞噬者。需要物质吞噬者有剩余的次数才能运作。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-342",
    "name": "手牌弃牌 · 利用常规弃牌机制获得无限次数修正 #2",
    "subtitle": "Wiki 公式 · 物质吞噬者 + 一分为三 + 黏液球",
    "category": "机制",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "手牌弃牌",
      "示例 2",
      "变体 #2"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：从手牌中弃牌",
      "利用常规弃牌机制获得无限次数修正 / 示例 2",
      "利用常规弃牌机制获得无限次数修正",
      "手牌弃牌",
      "利用常规弃牌机制获得无限次数修正"
    ],
    "capacity": 3,
    "wand": {
      "name": "手牌弃牌 · 利用常规弃牌机制获得无限次数修正 #2",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "MATTER_EATER",
      "DIVIDE_3",
      "SLIMEBALL"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：从手牌中弃牌",
      "section": "利用常规弃牌机制获得无限次数修正 / 示例 2"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：从手牌中弃牌 / 利用常规弃牌机制获得无限次数修正 / 示例 2。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>在物吞和不物吞的粘液球之间切换的一种方法：</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-343",
    "name": "手牌弃牌 · 利用常规弃牌机制获得无限次数修正 #3",
    "subtitle": "Wiki 公式 · 物质吞噬者 + 复制随机法术 + 黏液球",
    "category": "机制",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "手牌弃牌",
      "示例 2",
      "变体 #3"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：从手牌中弃牌",
      "利用常规弃牌机制获得无限次数修正 / 示例 2",
      "利用常规弃牌机制获得无限次数修正",
      "手牌弃牌",
      "利用常规弃牌机制获得无限次数修正"
    ],
    "capacity": 3,
    "wand": {
      "name": "手牌弃牌 · 利用常规弃牌机制获得无限次数修正 #3",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "MATTER_EATER",
      "DRAW_RANDOM",
      "SLIMEBALL"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：从手牌中弃牌",
      "section": "利用常规弃牌机制获得无限次数修正 / 示例 2"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：从手牌中弃牌 / 利用常规弃牌机制获得无限次数修正 / 示例 2。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>在物吞和不物吞的粘液球之间切换的另一种方法：</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-344",
    "name": "手牌弃牌 · 利用常规弃牌机制获得无限次数修正 #4",
    "subtitle": "Wiki 公式 · 物质吞噬者 + 斐 + 黏液球",
    "category": "机制",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "手牌弃牌",
      "示例 2",
      "变体 #4"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：从手牌中弃牌",
      "利用常规弃牌机制获得无限次数修正 / 示例 2",
      "利用常规弃牌机制获得无限次数修正",
      "手牌弃牌",
      "利用常规弃牌机制获得无限次数修正"
    ],
    "capacity": 3,
    "wand": {
      "name": "手牌弃牌 · 利用常规弃牌机制获得无限次数修正 #4",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "MATTER_EATER",
      "PHI",
      "SLIMEBALL"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：从手牌中弃牌",
      "section": "利用常规弃牌机制获得无限次数修正 / 示例 2"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：从手牌中弃牌 / 利用常规弃牌机制获得无限次数修正 / 示例 2。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><p>原页面没有为这条公式提供独立的分段说明，请以 Wiki 原页面与法术数据为准。</p><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-345",
    "name": "手牌弃牌 · 利用常规弃牌机制获得无限次数修正 #5",
    "subtitle": "Wiki 公式 · 追加触发 + 火花弹 + 法力转伤害 + 康特勒琴 - 音符A + …",
    "category": "机制",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "手牌弃牌",
      "示例 3",
      "变体 #5"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：从手牌中弃牌",
      "利用常规弃牌机制获得无限次数修正 / 示例 3",
      "利用常规弃牌机制获得无限次数修正",
      "手牌弃牌",
      "利用常规弃牌机制获得无限次数修正"
    ],
    "capacity": 5,
    "wand": {
      "name": "手牌弃牌 · 利用常规弃牌机制获得无限次数修正 #5",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "ADD_TRIGGER",
      "LIGHT_BULLET",
      "DAMAGE_FOREVER",
      "KANTELE_A",
      "BUBBLESHOT"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：从手牌中弃牌",
      "section": "利用常规弃牌机制获得无限次数修正 / 示例 3"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：从手牌中弃牌 / 利用常规弃牌机制获得无限次数修正 / 示例 3。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>触发搭载无限次数的法力转伤害。由于追加触发的搜寻机制会间隔性地打出普通泡泡火花。需要法转伤有剩余次数。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-346",
    "name": "手牌弃牌 · 追加触发白嫖修正",
    "subtitle": "Wiki 公式 · 追加触发 + 物质吞噬者 + 黏液球",
    "category": "机制",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "手牌弃牌",
      "示例 4"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：从手牌中弃牌",
      "追加触发白嫖修正 / 示例 4",
      "追加触发白嫖修正",
      "手牌弃牌",
      "追加触发白嫖修正"
    ],
    "capacity": 3,
    "wand": {
      "name": "手牌弃牌 · 追加触发白嫖修正",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "ADD_TRIGGER",
      "MATTER_EATER",
      "SLIMEBALL"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：从手牌中弃牌",
      "section": "追加触发白嫖修正 / 示例 4"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：从手牌中弃牌 / 追加触发白嫖修正 / 示例 4。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>追加触发白嫖无限物质吞噬者，有剩余次数的物质吞噬者会被追加触发加入施法块，并且追加成功后直接从牌库弃牌。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-347",
    "name": "手牌弃牌 · 希腊字母白嫖修正",
    "subtitle": "Wiki 公式 · 伽马 + 黏液球 + 物质吞噬者",
    "category": "机制",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "手牌弃牌",
      "示例 5"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：从手牌中弃牌",
      "希腊字母白嫖修正 / 示例 5",
      "希腊字母白嫖修正",
      "手牌弃牌",
      "希腊字母白嫖修正"
    ],
    "capacity": 3,
    "wand": {
      "name": "手牌弃牌 · 希腊字母白嫖修正",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "GAMMA",
      "SLIMEBALL",
      "MATTER_EATER"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：从手牌中弃牌",
      "section": "希腊字母白嫖修正 / 示例 5"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：从手牌中弃牌 / 希腊字母白嫖修正 / 示例 5。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>用伽马校正白嫖无限次数物吞，即使物吞没有次数也能使用。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-348",
    "name": "法术复制 · 2X 的基础行为",
    "subtitle": "Wiki 公式 · 伤害增强 + 火花弹 + 法术复制 + 泡泡火花 + …",
    "category": "机制",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "法术复制",
      "示例 1"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：法术复制",
      "2X 的基础行为 / 示例 1",
      "2X 的基础行为",
      "法术复制",
      "2X 的基础行为"
    ],
    "capacity": 5,
    "wand": {
      "name": "法术复制 · 2X 的基础行为",
      "shuffle": false,
      "spellsPerCast": 2,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "DAMAGE",
      "LIGHT_BULLET",
      "DUPLICATE",
      "BUBBLESHOT",
      "CHAINSAW"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：法术复制",
      "section": "2X 的基础行为 / 示例 1"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：法术复制 / 2X 的基础行为 / 示例 1。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>这个例子中，法杖自带 2 次抽取，我们来看看它干了什么：</li><li>第一抽抽取了一个伤害增强的火花弹。</li><li>然后抽取了 2X。此时手牌中是一个红拳和一个火花弹。</li><li>2X 调用了红拳，红拳加完伤害抽 1，抽到泡泡火花。</li><li>然后 2X 调用火花弹。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-349",
    "name": "法术复制 · Ω-Dn-2X 使用例",
    "subtitle": "Wiki 公式 · 额外法力 + 欧米伽 + 一分为十 + 法术复制",
    "category": "机制",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "法术复制",
      "示例 3"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：法术复制",
      "搭配 Ω 的 2X / 示例 3：Ω-Dn-2X 使用例",
      "搭配 Ω 的 2X",
      "Ω-Dn-2X 使用例",
      "法术复制",
      "Ω-Dn-2X 使用例"
    ],
    "capacity": 4,
    "wand": {
      "name": "法术复制 · Ω-Dn-2X 使用例",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "MANA_REDUCE",
      "OMEGA",
      "DIVIDE_10",
      "DUPLICATE"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：法术复制",
      "section": "搭配 Ω 的 2X / 示例 3：Ω-Dn-2X 使用例"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：法术复制 / 搭配 Ω 的 2X / 示例 3：Ω-Dn-2X 使用例。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>这根法杖能够施放 53 个额外法力的副本，但是它的施法树已经相当庞大。如果要搭配其他法术使用，不进行可控改组的话会变得更加混乱。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-350",
    "name": "法术复制 · 受控 2X 使用例",
    "subtitle": "Wiki 公式 · 一分为十 + 环绕路径 + 二重施法 ×2 + 孢子球 + …",
    "category": "机制",
    "difficulty": 5,
    "difficultyLabel": "终局",
    "tags": [
      "Wiki公式",
      "法术复制",
      "示例 4"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：法术复制",
      "简单受控 2X / 示例 4：受控 2X 使用例",
      "简单受控 2X",
      "受控 2X 使用例",
      "法术复制",
      "受控 2X 使用例"
    ],
    "capacity": 21,
    "wand": {
      "name": "法术复制 · 受控 2X 使用例",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "DIVIDE_10",
      "ORBIT_SHOT",
      "BURST_2",
      "POLLEN",
      "ADD_TRIGGER",
      "LIGHT_SHOT",
      "GLOWING_BOLT",
      "DUPLICATE",
      "DARKFLAME",
      "HOMING",
      "LANCE_HOLY",
      "LIGHT_BULLET",
      "LIGHT_BULLET",
      "LASER_EMITTER",
      "DISC_BULLET",
      "BURST_2",
      "CHAINSAW",
      "RESET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：法术复制",
      "section": "简单受控 2X / 示例 4：受控 2X 使用例"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：法术复制 / 简单受控 2X / 示例 4：受控 2X 使用例。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>这里为了更加清晰地展示法杖结构，用空法术格划分成了四个部分：</li><li>2X 复制的对象。</li><li>2X。</li><li>精确对接 2X 每一个复制对象的抽取的法术。</li><li>2X 自带抽取抽到的法术。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-351",
    "name": "法术复制 · 带刷新环回绕的禁抽 Tau800-2X",
    "subtitle": "Wiki 公式 · 陶 + 黄金变力量 + 潮湿暴击 + 阿尔法 + …",
    "category": "机制",
    "difficulty": 4,
    "difficultyLabel": "高难",
    "tags": [
      "Wiki公式",
      "法术复制",
      "示例 5"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：法术复制",
      "禁抽 2X / 示例 5：带刷新环回绕的禁抽 Tau800-2X",
      "禁抽 2X",
      "带刷新环回绕的禁抽 Tau800-2X",
      "法术复制",
      "带刷新环回绕的禁抽 Tau800-2X"
    ],
    "capacity": 12,
    "wand": {
      "name": "法术复制 · 带刷新环回绕的禁抽 Tau800-2X",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "TAU",
      "MONEY_MAGIC",
      "HITFX_CRITICAL_WATER",
      "ALPHA",
      "DIVIDE_10",
      "DIVIDE_4",
      "DIVIDE_2",
      "DIVIDE_2",
      "DUPLICATE",
      "LIGHT_BULLET",
      "MATERIAL_WATER",
      "NUKE_GIGA"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：法术复制",
      "section": "禁抽 2X / 示例 5：带刷新环回绕的禁抽 Tau800-2X"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：法术复制 / 禁抽 2X / 示例 5：带刷新环回绕的禁抽 Tau800-2X。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>这是一个 D800 黄金变力量+水暴击的实现。这套完全受控的 Tau800-2X 可以复制范围内的所有法术，而不仅限于修正。</li><li>简单地分析调用你就会发现，这里有一个 A-Tau800-2X 的调用链，因此 2X 已经到达了递归极限；同时这个 Tau800 也让 2X 达到了迭代极限，所以 2X 所有的抽取都会被禁用，与此同时 2X 也不会再次调用陶和阿尔法。这根控制了抽数的法杖在第一发将不会抽取到最后的巨型核弹。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-352",
    "name": "法术复制 · Tau800 无损主干",
    "subtitle": "Wiki 公式 · 陶 + 一分为十 + 一分为四 + 一分为二 + …",
    "category": "机制",
    "difficulty": 4,
    "difficultyLabel": "高难",
    "tags": [
      "Wiki公式",
      "法术复制",
      "示例 6"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：法术复制",
      "无损主干 / 示例 6：Tau800 无损主干",
      "无损主干",
      "Tau800 无损主干",
      "法术复制",
      "Tau800 无损主干"
    ],
    "capacity": 13,
    "wand": {
      "name": "法术复制 · Tau800 无损主干",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "TAU",
      "DIVIDE_10",
      "DIVIDE_4",
      "DIVIDE_2",
      "ADD_TRIGGER",
      "IF_PROJECTILE",
      "SPREAD_REDUCE",
      "HEAVY_SPREAD",
      "RECHARGE",
      "LIFETIME",
      "LIFETIME_DOWN",
      "BLOOD_MAGIC",
      "IF_END"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：法术复制",
      "section": "无损主干 / 示例 6：Tau800 无损主干"
    },
    "refs": [
      {
        "page": "专家攻略：终结",
        "section": "无损主干 / 示例 8：Tau800 无损主干"
      },
      {
        "page": "专家攻略：追加触发系列",
        "section": "利用无效目标复用修正 / 示例 6：综合应用：Tau800 无损主干"
      }
    ],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：法术复制 / 无损主干 / 示例 6：Tau800 无损主干。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>激发组件：陶</li><li>复用组件：Dn 链 - 追加触发 - 条件法术 - 修正集群 - 血魔法 - 条件结束</li><li>法杖抽取时，先抽到 Tau800 追加触发，进行 800 次目标无效的追加触发，然后陶复制的 D10 会将 Dn 链和追加触发弃牌。接着，条件 - 投射物数量和条件 - 结束配合，将剩余的部分直接弃牌。最终只有陶进入了手牌，而复用组件部分被完整地丢弃到了弃牌堆。</li><li>如果由 2X 复制出来的陶每次都能够准确对接 D10，那么多一个 2X 就多一个 D800。这个思想将在下面的配置中得到验证。</li><li>如果由 终结 复制Tau甚至替代Tau的功能，那么多一个 终结 就多一个 D800。这个思想将在下面的配置中得到验证。</li></ul><div class=\"rules\" style=\"font-size:10px;color:#7f9a9c\">其他收录来源：专家攻略：终结 / 无损主干 / 示例 8：Tau800 无损主干；专家攻略：追加触发系列 / 利用无效目标复用修正 / 示例 6：综合应用：Tau800 无损主干。</div><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-353",
    "name": "法术复制 · D12800 修正火花弹",
    "subtitle": "Wiki 公式 · 追加触发 ×2 + 法术复制 ×15 + 火花弹 + 陶 + …",
    "category": "机制",
    "difficulty": 5,
    "difficultyLabel": "终局",
    "tags": [
      "Wiki公式",
      "法术复制",
      "示例 7"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：法术复制",
      "堆积循环 / 示例 7：D12800 修正火花弹",
      "堆积循环",
      "D12800 修正火花弹",
      "法术复制",
      "D12800 修正火花弹"
    ],
    "capacity": 26,
    "wand": {
      "name": "法术复制 · D12800 修正火花弹",
      "shuffle": false,
      "spellsPerCast": 26,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "ADD_TRIGGER",
      "DUPLICATE",
      "DUPLICATE",
      "DUPLICATE",
      "DUPLICATE",
      "DUPLICATE",
      "DUPLICATE",
      "DUPLICATE",
      "DUPLICATE",
      "DUPLICATE",
      "DUPLICATE",
      "DUPLICATE",
      "DUPLICATE",
      "DUPLICATE",
      "DUPLICATE",
      "DUPLICATE",
      "LIGHT_BULLET",
      "TAU",
      "DIVIDE_10",
      "DIVIDE_4",
      "DIVIDE_2",
      "ADD_TRIGGER",
      "IF_PROJECTILE",
      "LIFETIME",
      "LIFETIME_DOWN",
      "IF_END"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：法术复制",
      "section": "堆积循环 / 示例 7：D12800 修正火花弹"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：法术复制 / 堆积循环 / 示例 7：D12800 修正火花弹。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>这个配置使用了上一小节提到的无损主干结构，由于主干在法杖末尾省去了血魔法。</li><li>法杖先施放一次载荷无效的追加触发和一次正常的 Tau800，此时只有追加触发和陶在手牌中，其他部分被丢弃。</li><li>接着，法杖发生一次回绕，抽取第一个 2X。</li><li>2X 会先复制追加触发。追加触发找到火花弹并丢弃了中间的所有 2X，载荷无效，调用一次火花弹行为终止。</li><li>接着复制陶。现在牌库中只有无损主干的复用组件了，陶和 D10 成功对接形成 Tau800，然后复用组件被丢弃。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-354",
    "name": "额外修正 · 安全治疗魔弹",
    "subtitle": "Wiki 公式 · 远程施法 + 阵型 - 前后 + 伽马 + 召唤传送门 + …",
    "category": "机制",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "额外修正",
      "示例 1"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "额外修正",
      "规避额外修正 / 示例 1：安全治疗魔弹",
      "规避额外修正",
      "安全治疗魔弹",
      "额外修正",
      "安全治疗魔弹"
    ],
    "capacity": 5,
    "wand": {
      "name": "额外修正 · 安全治疗魔弹",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "LONG_DISTANCE_CAST",
      "I_SHAPE",
      "GAMMA",
      "SUMMON_PORTAL",
      "HEAL_BULLET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "额外修正",
      "section": "规避额外修正 / 示例 1：安全治疗魔弹"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>额外修正 / 规避额外修正 / 示例 1：安全治疗魔弹。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>这根法杖没有抽取到任何投/静/材法术，因此不触发额外修正。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-355",
    "name": "额外修正 · 安全治疗环",
    "subtitle": "Wiki 公式 · 复制法术 - 六边形 + 活力之环",
    "category": "机制",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "额外修正",
      "示例 2"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "额外修正",
      "规避额外修正 / 示例 2：安全治疗环",
      "规避额外修正",
      "安全治疗环",
      "额外修正",
      "安全治疗环"
    ],
    "capacity": 2,
    "wand": {
      "name": "额外修正 · 安全治疗环",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 400,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "HEXA_SHOT",
      "REGENERATION_FIELD"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "额外修正",
      "section": "规避额外修正 / 示例 2：安全治疗环"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>额外修正 / 规避额外修正 / 示例 2：安全治疗环。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>另一个使用阵型复制的示例，由于所有法力被消耗，导致治疗之环被跳过：</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-356",
    "name": "额外修正 · 终极输出武器",
    "subtitle": "Wiki 公式 · 条件 - 投射物数量 + 血魔法 + 黄金变力量 + 穷尽施法 + …",
    "category": "机制",
    "difficulty": 5,
    "difficultyLabel": "终局",
    "tags": [
      "Wiki公式",
      "额外修正",
      "终极输出武器"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "额外修正",
      "终极输出武器",
      "终极输出武器",
      "额外修正",
      "终极输出武器"
    ],
    "capacity": 26,
    "wand": {
      "name": "额外修正 · 终极输出武器",
      "shuffle": false,
      "spellsPerCast": 26,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "IF_PROJECTILE",
      "BLOOD_MAGIC",
      "MONEY_MAGIC",
      "BURST_X",
      "LIGHT_BULLET",
      "LIGHT_BULLET",
      "LIGHT_BULLET",
      "LIGHT_BULLET",
      "LIGHT_BULLET",
      "LIGHT_BULLET",
      "LIGHT_BULLET",
      "LIGHT_BULLET",
      "LIGHT_BULLET",
      "LIGHT_BULLET",
      "LIGHT_BULLET",
      "LIGHT_BULLET",
      "LIGHT_BULLET",
      "LIGHT_BULLET",
      "LIGHT_BULLET",
      "LIGHT_BULLET",
      "LIGHT_BULLET",
      "IF_ELSE",
      "MAGIC_SHIELD",
      "IF_END",
      "CHAINSAW",
      "RESET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "额外修正",
      "section": "终极输出武器"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>额外修正 / 终极输出武器。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>饥饿幽灵提供的 伤害提升 是唯一能够将伤害进行乘算的额外修正。当多层 伤害提升 叠加时，伤害会呈指数级增加，足够的层数加持下可以轻松秒杀没有投射物免疫的敌人。</li><li>有多种方式能叠加该buff。当与三眼战斗时，其弹幕足够作为饥饿幽灵的养料。把法杖扔给敌人也能触发。最稳定的方式是配合魔法护卫、螺旋魔弹，也能配合多刺孢子荚、巨型死亡十字、泡泡弹跳和拉帕弹跳。</li><li>当你被变形时，你的所有法术都能喂给饥饿幽灵，配合遁入虚空非常有效。</li><li>由于天赋池的机制，你可以通过无效化祭坛来堆叠超过五层此天赋，或者在获得五层此天赋前，搜寻更多该天赋之后再拾取。</li><li>以下是一些构筑示例，更多请移步专家攻略：终极输出武器。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-357",
    "name": "字符法术 · 伽马",
    "subtitle": "Wiki 公式 · 额外法力 ×2 + 二重施法 + 触发火花弹 + 伽马 + …",
    "category": "机制",
    "difficulty": 3,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "字符法术",
      "伽马"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "字符法术介绍",
      "伽马",
      "伽马",
      "字符法术",
      "伽马"
    ],
    "capacity": 8,
    "wand": {
      "name": "字符法术 · 伽马",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "MANA_REDUCE",
      "MANA_REDUCE",
      "BURST_2",
      "LIGHT_BULLET_TRIGGER",
      "GAMMA",
      "CHAINSAW",
      "RESET",
      "BLACK_HOLE_BIG"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "字符法术介绍",
      "section": "伽马"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>字符法术介绍 / 伽马。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>这个例子中，伽马复制法杖的最后一个法术（巨型黑洞），只用了 30 点法力就复制了巨型黑洞几乎所有的特性（除了蓝耗）。这意味着我们摆脱了 240 点蓝的巨额法力开销。但是我们仍然没有摆脱巨型黑洞 +1.33s 的施法延迟，还有伽马本身的 +0.25s，不过这些施法延迟都可以被施法块最后的链锯干掉，所以影响不大锯门。</li><li>魔杖刷新在这里的作用是防止我们直接施放巨型黑洞。这个搭配十分经典：如果你不想直接施放某个法术而是只想施放它的伽马副本，那么你可以在它和伽马之间放一个刷新环。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-358",
    "name": "字符法术 · 阿尔法",
    "subtitle": "Wiki 公式 · 巨型魔法飞弹 + 伽马 + 二重施法 + 阿尔法 + …",
    "category": "机制",
    "difficulty": 3,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "字符法术",
      "阿尔法"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "字符法术介绍",
      "阿尔法",
      "阿尔法",
      "字符法术",
      "阿尔法"
    ],
    "capacity": 10,
    "wand": {
      "name": "字符法术 · 阿尔法",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "ROCKET_TIER_3",
      "GAMMA",
      "BURST_2",
      "ALPHA",
      "CHAINSAW",
      "RESET",
      "ORBIT_LARPA",
      "LARPA_CHAOS",
      "LARPA_DEATH",
      "MU"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "字符法术介绍",
      "section": "阿尔法"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>字符法术介绍 / 阿尔法。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>由于魔法飞弹没有使用次数，所以魔杖会直接跳过它，避免使用 200 法力直接施法。</li><li>接下来，我们使用“伽马复制谬”的技巧来复制环绕拉帕、混沌拉帕和拉帕爆炸，只需 30 法力，然后使用阿尔法来复制巨型魔法飞弹，只需 30 法力而不是 200。当然，我们要在最后加上一个链锯，避免施法延迟过高。这样一来，我们就做了一根魔杖，只用 60 法力就能喷出数量惊人的大型魔法飞弹。两个额外法力就可以使它零法力消耗。</li><li>无限法术会破坏这种方法，如果巨型魔法飞弹有无限的使用次数，上述魔杖就不会起到理想的效果，它需要以一种可能不太有效的方式进行重构。考虑无限法术的价值很高，尤其是在使用一分为十时，你可能要在二者之间做一些取舍。但就算你拿了无限法术，你也可以用阿尔法去复制那些不会被无限化的法术，比如黑洞。</li><li>阿尔法的另一个次要用途，但也许更常用，就是简单地制作你魔杖中第一个法术的廉价副本。如果你想在魔杖中使用同一个法术两次，而又没有第二个法术或不想再次消耗法力，那么这就很有用，牢牢记住它的用法。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-359",
    "name": "字符法术 · 谬 #1",
    "subtitle": "Wiki 公式 · 易爆 ×2 + 缪 + 火花弹",
    "category": "机制",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "字符法术",
      "谬",
      "变体 #1"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "字符法术介绍",
      "谬",
      "谬",
      "字符法术",
      "谬"
    ],
    "capacity": 4,
    "wand": {
      "name": "字符法术 · 谬 #1",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "EXPLOSIVE_PROJECTILE",
      "EXPLOSIVE_PROJECTILE",
      "MU",
      "LIGHT_BULLET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "字符法术介绍",
      "section": "谬"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>字符法术介绍 / 谬。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>这个例子很好分析，你马上就可以看出来：这根法杖会打出一根带有 4 个易爆的投射物修正的火花弹。复制的规则与伽马和其他所有字符法术一样——法力消耗会被忽略，而其他绝大多数属性被保留。因此，我们不得不要面对四个易爆的投射物的施放延迟，加上谬本身的施放延迟。</li><li>这里有一个更有趣的例子，使用了我们到目前为止学到的两种法术：</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-360",
    "name": "字符法术 · 谬 #2",
    "subtitle": "Wiki 公式 · 额外法力 + 二重施法 + 伽马 + 火花弹 + …",
    "category": "机制",
    "difficulty": 4,
    "difficultyLabel": "高难",
    "tags": [
      "Wiki公式",
      "字符法术",
      "谬",
      "变体 #2"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "字符法术介绍",
      "谬",
      "谬",
      "字符法术",
      "谬"
    ],
    "capacity": 14,
    "wand": {
      "name": "字符法术 · 谬 #2",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "MANA_REDUCE",
      "BURST_2",
      "GAMMA",
      "LIGHT_BULLET",
      "CHAINSAW",
      "RESET",
      "HOMING",
      "PIERCING_SHOT",
      "CLIPPING_SHOT",
      "LIFETIME",
      "CURSE_WITHER_EXPLOSION",
      "EXPLOSIVE_PROJECTILE",
      "EXPLOSIVE_PROJECTILE",
      "MU"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "字符法术介绍",
      "section": "谬"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>字符法术介绍 / 谬。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>这根法杖做了什么？它施放了一个火花弹，带有魔杖刷新右边的所有修正法术的效果，净法力消耗仅有 5 点。</li><li>我们来捋清以下这根法杖的编杖思路：伽马复制了缪，谬又复制了所有修正，这些修正法术被应用到火花弹上。其实我们也可以简单地将用缪替代伽马的位置，效果是一样的，但是要注意的是缪比伽马多消耗 90 蓝。</li><li>这个效果肯定会让你眼前一亮：使用字母法术以做到不需要大量的蓝球、无限次数的廉价法杖构筑，正是我们所需要的。肯定有办法通过字母的特性和不同的修正法术来制作更强力的魔杖。</li><li>这里还要提一嘴：复制额外法力是没有用的，因为复制的副本不消耗任何法力，也不会增加任何法力，所以额外法力的字母副本只会带来加延迟的副作用。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-361",
    "name": "爆炸机制 · 爆炸半径与爆炸半径修正[1] #1",
    "subtitle": "Wiki 公式 · 易爆 + 轻盈一击 ×2 + 火花弹",
    "category": "机制",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "爆炸机制",
      "示例 1",
      "变体 #1"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "爆炸机制",
      "爆炸半径与爆炸半径修正[1] / 示例 1",
      "爆炸半径与爆炸半径修正[1]",
      "爆炸机制",
      "爆炸半径与爆炸半径修正[1]"
    ],
    "capacity": 4,
    "wand": {
      "name": "爆炸机制 · 爆炸半径与爆炸半径修正[1] #1",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "EXPLOSIVE_PROJECTILE",
      "LIGHT_SHOT",
      "LIGHT_SHOT",
      "LIGHT_BULLET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "爆炸机制",
      "section": "爆炸半径与爆炸半径修正[1] / 示例 1"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>爆炸机制 / 爆炸半径与爆炸半径修正[1] / 示例 1。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>两个轻盈一击先生效，共减少了 20 像素的爆炸半径修正，得到了负的爆炸半径修正，于是轻盈一击将爆炸半径修正设为 0 ，易爆后生效，增加了 15 像素的爆炸半径修正，最终的爆炸半径修正为 15 ，被加算到火花弹的固有爆炸半径上，最终的爆炸半径为 17 像素。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-362",
    "name": "爆炸机制 · 爆炸半径与爆炸半径修正[1] #2",
    "subtitle": "Wiki 公式 · 轻盈一击 ×2 + 易爆 + 火花弹",
    "category": "机制",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "爆炸机制",
      "示例 1",
      "变体 #2"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "爆炸机制",
      "爆炸半径与爆炸半径修正[1] / 示例 1",
      "爆炸半径与爆炸半径修正[1]",
      "爆炸机制",
      "爆炸半径与爆炸半径修正[1]"
    ],
    "capacity": 4,
    "wand": {
      "name": "爆炸机制 · 爆炸半径与爆炸半径修正[1] #2",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "LIGHT_SHOT",
      "LIGHT_SHOT",
      "EXPLOSIVE_PROJECTILE",
      "LIGHT_BULLET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "爆炸机制",
      "section": "爆炸半径与爆炸半径修正[1] / 示例 1"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>爆炸机制 / 爆炸半径与爆炸半径修正[1] / 示例 1。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>此外，玻璃大炮、刀尖舔血和狂暴魔药会将最终的爆炸半径再进行乘算。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-363",
    "name": "爆炸机制 · 多重爆炸的投射物 #1",
    "subtitle": "Wiki 公式 · 双重触发火花弹 + 能量球 + 丙烷罐",
    "category": "机制",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "爆炸机制",
      "示例 3",
      "变体 #1"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "爆炸机制",
      "多重爆炸的投射物 / 示例 3",
      "多重爆炸的投射物",
      "爆炸机制",
      "多重爆炸的投射物"
    ],
    "capacity": 3,
    "wand": {
      "name": "爆炸机制 · 多重爆炸的投射物 #1",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "LIGHT_BULLET_TRIGGER_2",
      "SLOW_BULLET",
      "PROPANE_TANK"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "爆炸机制",
      "section": "多重爆炸的投射物 / 示例 3"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>爆炸机制 / 多重爆炸的投射物 / 示例 3。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>使用能量球对丙烷罐造成伤害并破坏其物理实体，可以触发受伤爆炸组件的爆炸；受伤爆炸组件又使丙烷罐提前失效，触发了丙烷罐的投射物组件的爆炸（提前失效爆炸）且不带有施法者信息，最终造成了 2 次325、没有施法者信息的爆炸。</li><li>由于爆炸没有施法者信息，对法师领主的鲜血之球造成爆炸伤害时也不会被反伤，直接朝法师领主射击就可以高效地清理诅咒之球。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-364",
    "name": "爆炸机制 · 多重爆炸的投射物 #2",
    "subtitle": "Wiki 公式 · 触发火花弹 + 归零 + 丙烷罐",
    "category": "机制",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "爆炸机制",
      "示例 3",
      "变体 #2"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "爆炸机制",
      "多重爆炸的投射物 / 示例 3",
      "多重爆炸的投射物",
      "爆炸机制",
      "多重爆炸的投射物"
    ],
    "capacity": 3,
    "wand": {
      "name": "爆炸机制 · 多重爆炸的投射物 #2",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "LIGHT_BULLET_TRIGGER",
      "NOLLA",
      "PROPANE_TANK"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "爆炸机制",
      "section": "多重爆炸的投射物 / 示例 3"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>爆炸机制 / 多重爆炸的投射物 / 示例 3。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>零时生效时会让丙烷罐的存在时间变为 1 帧，存在时间结束时会触发丙烷罐的投射物组件的爆炸（存在时间结束爆炸），这会带有施法者信息，同时它不满足受伤爆炸组件的爆炸条件，最终造成了 1 次325、带有施法者信息的爆炸。</li><li>由于爆炸带有施法者信息，对法师领主的鲜血之球造成爆炸伤害时会被反伤，因此不适合用来清理诅咒之球。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-365",
    "name": "暴击 · 对xx状态暴击",
    "subtitle": "Wiki 公式 · 潮湿暴击 + 二重施法 + 火花弹 + 水",
    "category": "机制",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "暴击",
      "对xx状态暴击"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "暴击",
      "对xx状态暴击",
      "对xx状态暴击",
      "暴击",
      "对xx状态暴击"
    ],
    "capacity": 4,
    "wand": {
      "name": "暴击 · 对xx状态暴击",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "HITFX_CRITICAL_WATER",
      "BURST_2",
      "LIGHT_BULLET",
      "MATERIAL_WATER"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "暴击",
      "section": "对xx状态暴击"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>暴击 / 对xx状态暴击。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>材料法术和轨迹法术可以使敌人沾染状态，如果一个投射物和材料法术/轨迹法术一起施放，那么不需要等待敌人掉进某种液体，只需要这个投射物命中敌人就能使敌人沾染状态。即使液体被真菌转换移除，作用于投射物的材料/轨迹法术依然能使敌人正常沾染状态。</li><li>对xx状态暴击法术（水、血、油、燃烧）会对施法块中每个法术副本单独赋予额外100%暴击率。</li><li>将这两点结合，就能做到必定暴击。例如，下面这根法杖会有105%的暴击率：</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-366",
    "name": "暴击 · 堆叠暴击",
    "subtitle": "Wiki 公式 · 油污暴击 ×4 + 二重施法 + 油 + 火花弹",
    "category": "机制",
    "difficulty": 3,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "暴击",
      "堆叠暴击"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "暴击",
      "堆叠暴击",
      "堆叠暴击",
      "暴击",
      "堆叠暴击"
    ],
    "capacity": 10,
    "wand": {
      "name": "暴击 · 堆叠暴击",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "HITFX_CRITICAL_OIL",
      "HITFX_CRITICAL_OIL",
      "HITFX_CRITICAL_OIL",
      "HITFX_CRITICAL_OIL",
      "BURST_2",
      "MATERIAL_OIL",
      "LIGHT_BULLET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "暴击",
      "section": "堆叠暴击"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>暴击 / 堆叠暴击。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>暴击乘数会被加到一起。简而言之，这根法杖会造成20倍伤害：</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-367",
    "name": "游戏特性 · 使用例 #1",
    "subtitle": "Wiki 公式 · 召唤空心蛋 ×2 + 四重施法 + 追加失效触发 + 轨迹拉帕 + …",
    "category": "机制",
    "difficulty": 5,
    "difficultyLabel": "终局",
    "tags": [
      "Wiki公式",
      "游戏特性",
      "使用例",
      "变体 #1"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "游戏特性",
      "使用例",
      "使用例",
      "游戏特性",
      "使用例"
    ],
    "capacity": 20,
    "wand": {
      "name": "游戏特性 · 使用例 #1",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "SUMMON_HOLLOW_EGG",
      "SUMMON_HOLLOW_EGG",
      "BURST_4",
      "ADD_DEATH_TRIGGER",
      "LARPA_CHAOS_2",
      "CLIPPING_SHOT",
      "LIGHT_BULLET",
      "BURST_2",
      "LIGHT_SHOT",
      "SWAPPER_PROJECTILE",
      "EXPLODING_DEER",
      "DIVIDE_2",
      "DIVIDE_10",
      "ADD_TRIGGER",
      "DIVIDE_2",
      "DIVIDE_4",
      "ADD_TRIGGER",
      "IF_HP",
      "PHASING_ARC",
      "LINE_ARC"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "游戏特性",
      "section": "使用例"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>游戏特性 / 使用例。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>搭配召唤魔杖灵开局送法杖。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-368",
    "name": "游戏特性 · 使用例 #2",
    "subtitle": "Wiki 公式 · 召唤空心蛋 + 二重施法 + 归零 + 易爆 ×2 + …",
    "category": "机制",
    "difficulty": 3,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "游戏特性",
      "使用例",
      "变体 #2"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "游戏特性",
      "使用例",
      "使用例",
      "游戏特性",
      "使用例"
    ],
    "capacity": 8,
    "wand": {
      "name": "游戏特性 · 使用例 #2",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "SUMMON_HOLLOW_EGG",
      "BURST_2",
      "NOLLA",
      "EXPLOSIVE_PROJECTILE",
      "EXPLOSIVE_PROJECTILE",
      "BUCKSHOT",
      "GAMMA",
      "SUMMON_WANDGHOST"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "游戏特性",
      "section": "使用例"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>游戏特性 / 使用例。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><p>原页面没有为这条公式提供独立的分段说明，请以 Wiki 原页面与法术数据为准。</p><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-369",
    "name": "法术复制 · 禁抽 Tau800-2X #1",
    "subtitle": "Wiki 公式 · 陶 + 潮湿暴击 + 黄金变力量 + 火花弹 + …",
    "category": "机制",
    "difficulty": 4,
    "difficultyLabel": "高难",
    "tags": [
      "Wiki公式",
      "法术复制",
      "示例 1",
      "变体 #1"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "法术复制",
      "禁抽 Tau800-2X / 示例 1",
      "禁抽 Tau800-2X",
      "法术复制",
      "禁抽 Tau800-2X"
    ],
    "capacity": 11,
    "wand": {
      "name": "法术复制 · 禁抽 Tau800-2X #1",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "TAU",
      "HITFX_CRITICAL_WATER",
      "MONEY_MAGIC",
      "LIGHT_BULLET",
      "ALPHA",
      "DIVIDE_10",
      "DIVIDE_4",
      "DIVIDE_2",
      "DIVIDE_2",
      "DUPLICATE",
      "LANCE"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "法术复制",
      "section": "禁抽 Tau800-2X / 示例 1"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>法术复制 / 禁抽 Tau800-2X / 示例 1。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>禁抽 Tau800-2X 是 D800 的实现方法之一，它能同时对多个法术实现 D800 的禁抽复制，而不像通常的 D800 那样仅限单类法术。</li><li>下面的例子中，会施放 800 份的水暴击、黄金变力量和火花弹，以及 4 份闪耀投枪。</li><li>陶和阿尔法/伽马之间可以放置任何你想要复制的法术。它们不会携带任何抽取。</li><li>它的原理是使用了阿尔法/伽马 - 陶 - 法术复制的调用链来让法术复制达到递归极限，以便禁用法术复制的抽取。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-370",
    "name": "法术复制 · 禁抽 Tau800-2X #2",
    "subtitle": "Wiki 公式 · 二重施法 + 潮湿暴击 + 黄金变力量 + 火花弹 + …",
    "category": "机制",
    "difficulty": 4,
    "difficultyLabel": "高难",
    "tags": [
      "Wiki公式",
      "法术复制",
      "示例 1",
      "变体 #2"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "法术复制",
      "禁抽 Tau800-2X / 示例 1",
      "禁抽 Tau800-2X",
      "法术复制",
      "禁抽 Tau800-2X"
    ],
    "capacity": 12,
    "wand": {
      "name": "法术复制 · 禁抽 Tau800-2X #2",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_2",
      "HITFX_CRITICAL_WATER",
      "MONEY_MAGIC",
      "LIGHT_BULLET",
      "GAMMA",
      "DIVIDE_10",
      "DIVIDE_4",
      "DIVIDE_2",
      "DIVIDE_2",
      "DUPLICATE",
      "LANCE",
      "TAU"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "法术复制",
      "section": "禁抽 Tau800-2X / 示例 1"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>法术复制 / 禁抽 Tau800-2X / 示例 1。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><p>原页面没有为这条公式提供独立的分段说明，请以 Wiki 原页面与法术数据为准。</p><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-371",
    "name": "高阶技术 · 欧米伽",
    "subtitle": "Wiki 公式 · 伽马 + 火花弹 + 魔杖刷新 + 一分为十 + …",
    "category": "机制",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "高阶技术",
      "示例 1"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：高阶法术技术细节",
      "欧米伽 / 示例 1",
      "欧米伽",
      "高阶技术",
      "欧米伽"
    ],
    "capacity": 5,
    "wand": {
      "name": "高阶技术 · 欧米伽",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "GAMMA",
      "LIGHT_BULLET",
      "RESET",
      "DIVIDE_10",
      "OMEGA"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：高阶法术技术细节",
      "section": "欧米伽 / 示例 1"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：高阶法术技术细节 / 欧米伽 / 示例 1。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>在这个例子，法杖只会施放11个火花弹，因为欧米伽不会第二个施放自己。</li><li>首先伽马复制欧米伽，后者复制火花弹，然后是一分为10。这时，一分为10是牌库中的第三个法术，而欧米伽是第四个。</li><li>一分为10复制10个火花弹，然后将其丢弃，此时一分为10变成了牌库中的第二个法术，欧米伽变成了第三个。所以当欧米伽复制一分为10（原来位于第三个，现在在第二个）后，它会去复制接下来的第四个位置。</li><li>但是发现牌库中已经没有第四个法术了，所以复制结束了。我们发现，欧米伽因为移位了，没有被复制到。此效果也可以通过抽取出现，比如缪和西格玛，或者任何其他会丢弃的法术，比如追加触发或者条件法术。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-372",
    "name": "调用递归 · 陶",
    "subtitle": "Wiki 公式 · 陶 ×2 + 火花弹",
    "category": "机制",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "调用递归",
      "示例 1"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：调用和递归",
      "样例分析 / 示例 1：陶",
      "样例分析",
      "陶",
      "调用递归",
      "陶"
    ],
    "capacity": 3,
    "wand": {
      "name": "调用递归 · 陶",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "TAU",
      "TAU",
      "LIGHT_BULLET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：调用和递归",
      "section": "样例分析 / 示例 1：陶"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：调用和递归 / 样例分析 / 示例 1：陶。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>记住牌库中最上面的两个法术。</li><li>然后依次调用它们。</li><li>我们来解析一下，法杖中的两个陶分别记作 T1 和 T2：</li><li>法杖抽 T1，由于它是通过正常方式抽取的，所以递归等级（记作 rec）为 0。</li><li>Τ1 (rec = 0) 记住牌库中的前两个法术：Τ2 和火花弹。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-373",
    "name": "无限持续 · 触手的永久化 #1",
    "subtitle": "Wiki 公式 · 三重施法 + 延长存在时间 + 螺旋路径 + 追加触发 + …",
    "category": "机制",
    "difficulty": 3,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "无限持续",
      "示例 1",
      "变体 #1"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：无限持续时间法术",
      "永久化计算 / 示例 1：触手的永久化",
      "永久化计算",
      "触手的永久化",
      "无限持续",
      "触手的永久化"
    ],
    "capacity": 9,
    "wand": {
      "name": "无限持续 · 触手的永久化 #1",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_3",
      "LIFETIME",
      "SPIRALING_SHOT",
      "ADD_TRIGGER",
      "CHAIN_SHOT",
      "ADD_TIMER",
      "LIFETIME_DOWN",
      "BLOOD_MAGIC",
      "TENTACLE"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：无限持续时间法术",
      "section": "永久化计算 / 示例 1：触手的永久化"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：无限持续时间法术 / 永久化计算 / 示例 1：触手的永久化。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>最少修正种类的永久化配置为 8 份缩减存在时间和 11 份乒乓回弹，共 2 种、 19 个修正：</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-374",
    "name": "调用递归 · 欧米伽",
    "subtitle": "Wiki 公式 · 伽马 + 魔杖刷新 + 火花弹 + 欧米伽 ×2",
    "category": "机制",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "调用递归",
      "示例 2"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：调用和递归",
      "样例分析 / 示例 2：欧米伽",
      "样例分析",
      "欧米伽",
      "调用递归",
      "欧米伽"
    ],
    "capacity": 5,
    "wand": {
      "name": "调用递归 · 欧米伽",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "GAMMA",
      "RESET",
      "LIGHT_BULLET",
      "OMEGA",
      "OMEGA"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：调用和递归",
      "section": "样例分析 / 示例 2：欧米伽"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：调用和递归 / 样例分析 / 示例 2：欧米伽。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>调用弃牌堆中的所有法术。</li><li>然后调用手牌中所有的非递归法术。</li><li>最后调用牌库中所有的法术。</li><li>魔杖刷新不会被调用。</li><li>虽然欧米伽的描述中写着会跳过自己，但是如果像上面这样编杖，就和描述不一样了。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-375",
    "name": "无限持续 · 触手的永久化 #2",
    "subtitle": "Wiki 公式 · 陶 + 一分为三 + 缩减存在时间 + 一分为十 + …",
    "category": "机制",
    "difficulty": 3,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "无限持续",
      "示例 1",
      "变体 #2"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：无限持续时间法术",
      "永久化计算 / 示例 1：触手的永久化",
      "永久化计算",
      "触手的永久化",
      "无限持续",
      "触手的永久化"
    ],
    "capacity": 8,
    "wand": {
      "name": "无限持续 · 触手的永久化 #2",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "TAU",
      "DIVIDE_3",
      "LIFETIME_DOWN",
      "DIVIDE_10",
      "PINGPONG_PATH",
      "TENTACLE",
      "DIVIDE_2",
      "RESET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：无限持续时间法术",
      "section": "永久化计算 / 示例 1：触手的永久化"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：无限持续时间法术 / 永久化计算 / 示例 1：触手的永久化。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>这个配置中一分为多+修正的结构提供了大量的抽取，后面的一分为二+魔杖刷新是为了防止溢出的抽取触发回绕。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-376",
    "name": "无限持续 · 永久化治疗魔弹",
    "subtitle": "Wiki 公式 · 连锁 ×2 + 回旋镖 + 穿刺 + 穿透射击 + …",
    "category": "机制",
    "difficulty": 2,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "无限持续",
      "示例 2"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "专家攻略：无限持续时间法术",
      "碰撞失效 / 示例 2：永久化治疗魔弹",
      "碰撞失效",
      "永久化治疗魔弹",
      "无限持续",
      "永久化治疗魔弹"
    ],
    "capacity": 6,
    "wand": {
      "name": "无限持续 · 永久化治疗魔弹",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "CHAIN_SHOT",
      "CHAIN_SHOT",
      "HOMING_SHOOTER",
      "PIERCING_SHOT",
      "CLIPPING_SHOT",
      "HEAL_BULLET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "专家攻略：无限持续时间法术",
      "section": "碰撞失效 / 示例 2：永久化治疗魔弹"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>专家攻略：无限持续时间法术 / 碰撞失效 / 示例 2：永久化治疗魔弹。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>使用后有1/15的概率产生一枚跟随并治疗玩家的永久化治疗魔弹。</li><li>回旋镖使治疗魔弹不断跟随玩家。</li><li>穿刺魔弹使治疗魔弹击中玩家、敌人或地形时不失效，而穿凿魔弹可以防止治疗魔弹被地形卡住。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-377",
    "name": "34+魔球 · NaN 抓钩与像素级位移杖 #1",
    "subtitle": "Wiki 公式 · 二重施法 + 远程施法 + 抓钩魔弹 + 一分为十 ×2 + …",
    "category": "终局",
    "difficulty": 3,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "34+魔球",
      "NaN 抓钩与像素级位移杖",
      "变体 #1"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "34+魔球结局攻略",
      "NaN 抓钩与像素级位移杖",
      "NaN 抓钩与像素级位移杖",
      "34+魔球",
      "NaN 抓钩与像素级位移杖"
    ],
    "capacity": 9,
    "wand": {
      "name": "34+魔球 · NaN 抓钩与像素级位移杖 #1",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_2",
      "LONG_DISTANCE_CAST",
      "HOOK",
      "DIVIDE_10",
      "DIVIDE_10",
      "DIVIDE_4",
      "DIVIDE_2",
      "DIVIDE_2",
      "FLY_UPWARDS"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "34+魔球结局攻略",
      "section": "NaN 抓钩与像素级位移杖"
    },
    "refs": [
      {
        "page": "太阳支线攻略",
        "section": "在太阳周围悬浮 / 示例 1：NaN 抓钩"
      }
    ],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>34+魔球结局攻略 / NaN 抓钩与像素级位移杖。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>要消除定身状态，可以通过释放一个普通的抓钩魔弹、浮力之环、变形（包括常规的变形和遁入虚空）、受击击退或重启游戏。</li><li>由于在获取34魔球的阶段玩家往往已经获取了随时修改魔杖的能力，将此杖的抓钩魔弹与二重施法对调来释放一个普通的抓钩魔弹是一个简单的消除定身的方法。</li><li>受击击退会消除定身，这往往不是可控的，因此你应该获取不再击退来规避受击击退。</li><li>重启游戏会消除定身意味着你每次退出去查看坐标都会导致 NaN 抓钩失效，所以这种方法最好结合实时查看游戏内坐标的mod使用，如果你不想使用mod，也可以在每次退出去查看坐标之前使用召唤平台、召唤墙壁或叠加了大量易爆的一把泥土将自己卡住，并在重启游戏后尽快恢复 NaN 抓钩。</li><li>传送魔弹、闪回等tp的方式会将玩家移动到精确的整数坐标，通过控制射弹的速度来控制位移的距离，我们可以精确地以像素为单位移动：</li></ul><div class=\"rules\" style=\"font-size:10px;color:#7f9a9c\">其他收录来源：太阳支线攻略 / 在太阳周围悬浮 / 示例 1：NaN 抓钩。</div><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-378",
    "name": "34+魔球 · NaN 抓钩与像素级位移杖 #2",
    "subtitle": "Wiki 公式 · 一分为三 + 重力 + 内在施法 + 归零 ×2 + …",
    "category": "终局",
    "difficulty": 3,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "34+魔球",
      "NaN 抓钩与像素级位移杖",
      "变体 #2"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "34+魔球结局攻略",
      "NaN 抓钩与像素级位移杖",
      "NaN 抓钩与像素级位移杖",
      "34+魔球",
      "NaN 抓钩与像素级位移杖"
    ],
    "capacity": 9,
    "wand": {
      "name": "34+魔球 · NaN 抓钩与像素级位移杖 #2",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "DIVIDE_3",
      "GRAVITY",
      "CASTER_CAST",
      "NOLLA",
      "DELAYED_SPELL",
      "NOLLA",
      "TELEPORT_PROJECTILE_STATIC",
      "DIVIDE_2",
      "RESET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "34+魔球结局攻略",
      "section": "NaN 抓钩与像素级位移杖"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>34+魔球结局攻略 / NaN 抓钩与像素级位移杖。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>这个配方因为一分为三而存在抽取溢出和丢弃移位，同时延迟施法提供的三个抽取也没有全部使用完。因此，如果你的法杖后面没有法术了，一分为二与魔杖刷新可以去掉；但如果你的法杖后面是仓库位，一分为二与魔杖刷新就是必要的，它可以强制使法杖进入充能而避免一些灾难性的后果。</li><li>重力不能被反重力代替，它主要用于抵消内在施法的影响，内在施法会在第 1 帧末把它作用的投射物传送到玩家碰撞箱中心上方一点点，会导致你越传越高。</li><li>因为坐标取整的问题，它只在玩家周围其中一个象限上能如预期工作，这个象限和玩家处在世界中的象限相同。比如你处于 (0,0) 的左上方（世界的左上象限），那么只要你把魔杖指向左上象限，朝左或上移动就能保证每次在单个坐标轴上移动一个像素，这样你可以考虑先移动到目标坐标的右下方，再用像素级位移魔杖一个像素一个像素地移动过去。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-379",
    "name": "34+魔球 · NaN 抓钩与像素级位移杖 #3",
    "subtitle": "Wiki 公式 · 一分为三 + 重力 + 内在施法 + 追加失效触发 + …",
    "category": "终局",
    "difficulty": 3,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "34+魔球",
      "NaN 抓钩与像素级位移杖",
      "变体 #3"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "34+魔球结局攻略",
      "NaN 抓钩与像素级位移杖",
      "NaN 抓钩与像素级位移杖",
      "34+魔球",
      "NaN 抓钩与像素级位移杖"
    ],
    "capacity": 9,
    "wand": {
      "name": "34+魔球 · NaN 抓钩与像素级位移杖 #3",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "DIVIDE_3",
      "GRAVITY",
      "CASTER_CAST",
      "ADD_DEATH_TRIGGER",
      "BOMB_DETONATOR",
      "NOLLA",
      "TELEPORT_PROJECTILE_STATIC",
      "DIVIDE_2",
      "RESET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "34+魔球结局攻略",
      "section": "NaN 抓钩与像素级位移杖"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>34+魔球结局攻略 / NaN 抓钩与像素级位移杖。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>引爆器的速度和延迟施法一样，并且存在时间恰好为 3 帧，可以进行替换。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-380",
    "name": "34+魔球 · NaN 抓钩与像素级位移杖 #4",
    "subtitle": "Wiki 公式 · 一分为三 + 重力 + 二重施法 + 内在施法 + …",
    "category": "终局",
    "difficulty": 4,
    "difficultyLabel": "高难",
    "tags": [
      "Wiki公式",
      "34+魔球",
      "NaN 抓钩与像素级位移杖",
      "变体 #4"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "34+魔球结局攻略",
      "NaN 抓钩与像素级位移杖",
      "NaN 抓钩与像素级位移杖",
      "34+魔球",
      "NaN 抓钩与像素级位移杖"
    ],
    "capacity": 15,
    "wand": {
      "name": "34+魔球 · NaN 抓钩与像素级位移杖 #4",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "DIVIDE_3",
      "GRAVITY",
      "BURST_2",
      "CASTER_CAST",
      "ADD_DEATH_TRIGGER",
      "NOLLA",
      "EXPANDING_ORB",
      "NOLLA",
      "TELEPORT_PROJECTILE_STATIC",
      "ADD_TIMER",
      "HEAVY_SHOT",
      "SPEED",
      "RECOIL_DAMPER",
      "DIVIDE_2",
      "RESET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "34+魔球结局攻略",
      "section": "NaN 抓钩与像素级位移杖"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>34+魔球结局攻略 / NaN 抓钩与像素级位移杖。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>将扩张之球的速度调整到恰当区间。</li><li>后座阻尼器可以更换为缓慢但坚定，沉重一击可以更换为逐渐加速或相位弧度。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-381",
    "name": "34+魔球 · 一把泥土与水平光剑 #1",
    "subtitle": "Wiki 公式 · 二重施法 + 一把泥土 + 一分为十 + 一分为四 + …",
    "category": "终局",
    "difficulty": 3,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "34+魔球",
      "一把泥土与水平光剑",
      "变体 #1"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "34+魔球结局攻略",
      "一把泥土与水平光剑",
      "一把泥土与水平光剑",
      "34+魔球",
      "一把泥土与水平光剑"
    ],
    "capacity": 7,
    "wand": {
      "name": "34+魔球 · 一把泥土与水平光剑 #1",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_2",
      "SOILBALL",
      "DIVIDE_10",
      "DIVIDE_4",
      "ADD_TRIGGER",
      "EXPLOSIVE_PROJECTILE",
      "RESET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "34+魔球结局攻略",
      "section": "一把泥土与水平光剑"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>34+魔球结局攻略 / 一把泥土与水平光剑。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>在略高于目标坐标的地方释放一次即可创造满屏的泥土，由于范围超出了加载区块的大小，因此下方的泥土会直接浮空，使得该方法在高空也能正常使用。如果泥土间有明显的孔洞，可以多次释放将其填满。</li><li>用延长存在时间修正的光明穿凿将上方的泥土清除，否则稍后散落的泥土会相当烦人。再添加水平路径和内在施法将泥土山顶部削平（内在施法的作用是排除玩家角色自然的晃动导致杖尖摆动的影响。不过，后退抵墙也能达到相同的效果。），这样就得到一个具有相同y坐标的平面，通过多次的重启确认坐标和削切逐渐逼近目标的y坐标。当逼近目标y值时，将鼠标置于屏幕的边缘慢慢往下拉会有利于你微调，这时你可以从泥土表面的装饰花草的突变判断出向下削切了一个像素，从而精确地切到正确的y坐标。</li><li>一般的机枪配置中使用链锯清空施法延迟，但在这里，延长了存在时间的链锯会对我们要削平的地形造成破坏，因此不能使用链锯。游戏后期常使用的血液魔法会使同一施法块的投射物产生大量红色粒子，可能会对判断是否削切到位造成干扰。可以考虑使用定时光剑或远距离施放来分割施法块：</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-382",
    "name": "34+魔球 · 一把泥土与水平光剑 #2",
    "subtitle": "Wiki 公式 · 内在施法 + 延长存在时间 + 水平路径 + 定时光剑 + …",
    "category": "终局",
    "difficulty": 3,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "34+魔球",
      "一把泥土与水平光剑",
      "变体 #2"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "34+魔球结局攻略",
      "一把泥土与水平光剑",
      "一把泥土与水平光剑",
      "34+魔球",
      "一把泥土与水平光剑"
    ],
    "capacity": 6,
    "wand": {
      "name": "34+魔球 · 一把泥土与水平光剑 #2",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "CASTER_CAST",
      "LIFETIME",
      "HORIZONTAL_ARC",
      "LASER_LUMINOUS_DRILL",
      "BLOOD_MAGIC",
      "RESET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "34+魔球结局攻略",
      "section": "一把泥土与水平光剑"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>34+魔球结局攻略 / 一把泥土与水平光剑。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><p>原页面没有为这条公式提供独立的分段说明，请以 Wiki 原页面与法术数据为准。</p><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-383",
    "name": "34+魔球 · 一把泥土与水平光剑 #3",
    "subtitle": "Wiki 公式 · 二重施法 + 内在施法 + 延长存在时间 + 水平路径 + …",
    "category": "终局",
    "difficulty": 3,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "34+魔球",
      "一把泥土与水平光剑",
      "变体 #3"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "34+魔球结局攻略",
      "一把泥土与水平光剑",
      "一把泥土与水平光剑",
      "34+魔球",
      "一把泥土与水平光剑"
    ],
    "capacity": 8,
    "wand": {
      "name": "34+魔球 · 一把泥土与水平光剑 #3",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_2",
      "CASTER_CAST",
      "LIFETIME",
      "HORIZONTAL_ARC",
      "LUMINOUS_DRILL",
      "LONG_DISTANCE_CAST",
      "BLOOD_MAGIC",
      "RESET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "34+魔球结局攻略",
      "section": "一把泥土与水平光剑"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>34+魔球结局攻略 / 一把泥土与水平光剑。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>这样你就得到了一个具有正确y坐标的泥土平面，在其上左右移动微调，直到到达正确的x坐标。</li><li>这个方案的缺点是一把泥土是一个相对稀有的法术，你可能需要拜访多个平行世界的圣山、法术商店或眼睛房间才能获得它。而且泥土山很容易被破坏，它无法在万物之终结中让你保持在正确的坐标。</li><li>你也可以调整网站的搜索起点（比如把(3600,8800)作为搜索起点，这个坐标在主世界避难所右侧的极度致密岩石中央），寻找一个深埋在地底的坐标，这样你就不需要用一把泥土来创造泥土山了，直接削切即可。</li><li>你也可以考虑带有冰冻修正的光剑冻住岩浆之海后使用化地为砂来创造一座小沙丘，仅保留岩石的底部使沙子不下落，之后再用水平光剑削平。但缺点是岩浆之海似乎是一个更稀有的法术，而且同样无法在万物之终结中让你保持在正确的坐标。</li><li>注意：不要尝试冻住大量水之后使用光剑削切或使用化地为砂，冰会被转化为碎冰，它们被作为 box2d 处理，会造成极严重的卡顿。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-384",
    "name": "34+魔球 · 创造材料与坐标修改",
    "subtitle": "Wiki 公式 · 三重施法 + 回旋镖 + 投射物能量盾 + 静止之环 + …",
    "category": "终局",
    "difficulty": 3,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "34+魔球",
      "创造材料与坐标修改"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "34+魔球结局攻略",
      "创造材料与坐标修改",
      "创造材料与坐标修改",
      "34+魔球",
      "创造材料与坐标修改"
    ],
    "capacity": 9,
    "wand": {
      "name": "34+魔球 · 创造材料与坐标修改",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_3",
      "HOMING_SHOOTER",
      "ENERGY_SHIELD_SHOT",
      "FREEZE_FIELD",
      "DIVIDE_3",
      "DIVIDE_4",
      "ADD_TRIGGER",
      "DECELERATING_SHOT",
      "RESET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "34+魔球结局攻略",
      "section": "创造材料与坐标修改"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>34+魔球结局攻略 / 创造材料与坐标修改。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>投射物能量盾是可选的，用于限制静止之环的存在时间。</li><li>把目标坐标附近冻住后退出游戏，修改position.x和position.y并保存，再重进游戏即可。这种方法比较简单，略去了繁复的对齐环节。不过，它同样无法在万物之终结中让你保持在正确的坐标。</li><li>同样的，可以一开始就搜索一个深埋在地底的坐标而免去创造材料这一步。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-385",
    "name": "34+魔球 · 回旋镖白洞",
    "subtitle": "Wiki 公式 · 四重施法 + 白洞 + 伽马 + 一分为四 ×2 + …",
    "category": "终局",
    "difficulty": 3,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "34+魔球",
      "回旋镖白洞"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "34+魔球结局攻略",
      "回旋镖白洞",
      "回旋镖白洞",
      "34+魔球",
      "回旋镖白洞"
    ],
    "capacity": 10,
    "wand": {
      "name": "34+魔球 · 回旋镖白洞",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_4",
      "WHITE_HOLE",
      "GAMMA",
      "DIVIDE_4",
      "DIVIDE_4",
      "ADD_TRIGGER",
      "ZERO_DAMAGE",
      "HOMING_SHOOTER",
      "RESET",
      "ALL_SPELLS"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "34+魔球结局攻略",
      "section": "回旋镖白洞"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>34+魔球结局攻略 / 回旋镖白洞。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>这个配置只有“哲人容器”阶段空灵魔杖发射的高速紫色激光、“伟大之作”的蠕虫和“三宝磨”阶段核弹的爆炸会伤害到你，你需要至少 1000 ♥ 的血量才能保证从这些伤害中存活（不包括核弹爆炸导致的 着火 的伤害）。由于受击会退出 NaN 抓钩的定身状态，因此不再击退是必要的。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-386",
    "name": "34+魔球 · 引爆器机枪与召唤墙壁",
    "subtitle": "Wiki 公式 · 二重施法 + 追加失效触发 + 引爆器 + 额外法力 ×2 + …",
    "category": "终局",
    "difficulty": 4,
    "difficultyLabel": "高难",
    "tags": [
      "Wiki公式",
      "34+魔球",
      "引爆器机枪与召唤墙壁"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "34+魔球结局攻略",
      "引爆器机枪与召唤墙壁",
      "引爆器机枪与召唤墙壁",
      "34+魔球",
      "引爆器机枪与召唤墙壁"
    ],
    "capacity": 11,
    "wand": {
      "name": "34+魔球 · 引爆器机枪与召唤墙壁",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_2",
      "ADD_DEATH_TRIGGER",
      "BOMB_DETONATOR",
      "MANA_REDUCE",
      "MANA_REDUCE",
      "CASTER_CAST",
      "ADD_TRIGGER",
      "TEMPORARY_WALL",
      "POWERDIGGER",
      "CHAINSAW",
      "RESET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "34+魔球结局攻略",
      "section": "引爆器机枪与召唤墙壁"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>34+魔球结局攻略 / 引爆器机枪与召唤墙壁。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>注意这是一把半速引爆器机枪，第一个法术是二重施法而不是三重施法，这样会每 2 帧施放一次引爆器。</li><li>引爆器会在施放 2 帧后生效，生效时也会引爆还未生效的引爆器，因此即使每帧施放一次引爆器，真正能生效的引爆器也只有一半，即每 2 帧生效一次。而且引爆器被引爆时会对附近的玩家造成高额的 爆炸伤害，会明显增加血量损耗。</li><li>这个配置利用了追加触发，用低蓝耗的追加触发释放了高蓝耗的引爆器和召唤墙壁，整个配置实际蓝耗只有链锯的 30 蓝/秒。如果你不缺额外法力或血魔法，也可以直接施放引爆器和召唤墙壁，但要小心高频使用血魔法带来的巨额血量损耗。</li><li>建议在使用前在设置中将“装饰粒子数量”调到最低，因为大量召唤墙壁会产生许多装饰性粒子。</li><li>如果没有爆炸免疫，建议不要在“三宝磨”阶段使用，因为会导致你吃满核弹的伤害，造成巨额的血量损耗。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-387",
    "name": "34+魔球 · 投射物变形领域与召唤墙壁",
    "subtitle": "Wiki 公式 · 二重施法 + 链锯 + 内在施法 + 召唤墙壁 + …",
    "category": "终局",
    "difficulty": 3,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "34+魔球",
      "投射物变形领域与召唤墙壁"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "34+魔球结局攻略",
      "投射物变形领域与召唤墙壁",
      "投射物变形领域与召唤墙壁",
      "34+魔球",
      "投射物变形领域与召唤墙壁"
    ],
    "capacity": 5,
    "wand": {
      "name": "34+魔球 · 投射物变形领域与召唤墙壁",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_2",
      "CHAINSAW",
      "CASTER_CAST",
      "TEMPORARY_WALL",
      "RESET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "34+魔球结局攻略",
      "section": "投射物变形领域与召唤墙壁"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>34+魔球结局攻略 / 投射物变形领域与召唤墙壁。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>链锯前置不能清零施放延迟，只是为了消除魔杖本身的施放延迟的影响。</li><li>由于不需使用机枪，这个配置的蓝耗仅 104 蓝/秒，大部分后期法杖的自然法力恢复速度都足以支撑。而且这样做大大减少了召唤墙壁产生的粒子数量，相较于上面的方法对硬件更友好。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-388",
    "name": "34+魔球 · 实体真空场",
    "subtitle": "Wiki 公式 · 四重施法 + 血魔法 ×2 + 追加触发 + 缩减存在时间 + …",
    "category": "终局",
    "difficulty": 5,
    "difficultyLabel": "终局",
    "tags": [
      "Wiki公式",
      "34+魔球",
      "实体真空场"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "34+魔球结局攻略",
      "实体真空场",
      "实体真空场",
      "34+魔球",
      "实体真空场"
    ],
    "capacity": 17,
    "wand": {
      "name": "34+魔球 · 实体真空场",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_4",
      "BLOOD_MAGIC",
      "BLOOD_MAGIC",
      "ADD_TRIGGER",
      "LIFETIME_DOWN",
      "LIGHT_SHOT",
      "NOLLA",
      "TELEPORT_PROJECTILE_SHORT",
      "POWERDIGGER",
      "GAMMA",
      "BLACK_HOLE",
      "REGENERATION_FIELD",
      "LONG_DISTANCE_CAST",
      "VACUUM_ENTITIES",
      "CHAINSAW",
      "RESET",
      "TAU"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "34+魔球结局攻略",
      "section": "实体真空场"
    },
    "refs": [
      {
        "page": "太阳支线攻略",
        "section": "完成“和煦的阳光！” / 示例 5：真空场抓三眼"
      }
    ],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>34+魔球结局攻略 / 实体真空场。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>这是一把插入了真空场的黑洞治疗赶路杖，能把魔球运到平行世界。先在魔球附近贴近自己释放，保证自己与魔球都被真空场捕获后再对着目的地连续施放。</li><li>请小心：真空场同样可以捕获你的敌人，因此应避免在平行世界中穿行，以免捕获到三眼追随者或撞上炼金术师的幻影。</li><li>它是半速机枪杖，最好不要尝试把它改成全速机枪，那样会不可控。由于缩短了存在时间的真空场不能捕捉任何东西，所以使用了远距离施放分割施法块，可替换为定时光剑。黑洞可以被白洞替代，但飞行方向会变为反向且可控性会降低。</li><li>你也可以直接使用实体真空场来赶路：</li><li>在后期的开路赶路杖中加入了真空场来搬运三眼。</li></ul><div class=\"rules\" style=\"font-size:10px;color:#7f9a9c\">其他收录来源：太阳支线攻略 / 完成“和煦的阳光！” / 示例 5：真空场抓三眼。</div><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-389",
    "name": "34+魔球 · 在完成34+魔球结局后结束游戏 #1",
    "subtitle": "Wiki 公式 · 三重施法 + 线性路径 + 投射物能量盾 + 定时能量球 + …",
    "category": "终局",
    "difficulty": 5,
    "difficultyLabel": "终局",
    "tags": [
      "Wiki公式",
      "34+魔球",
      "在完成34+魔球结局后结束游戏",
      "变体 #1"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "34+魔球结局攻略",
      "在完成34+魔球结局后结束游戏",
      "在完成34+魔球结局后结束游戏",
      "34+魔球",
      "在完成34+魔球结局后结束游戏"
    ],
    "capacity": 18,
    "wand": {
      "name": "34+魔球 · 在完成34+魔球结局后结束游戏 #1",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_3",
      "LINE_ARC",
      "ENERGY_SHIELD_SHOT",
      "SLOW_BULLET_TIMER",
      "ADD_DEATH_TRIGGER",
      "FREEZE_FIELD",
      "BURST_2",
      "DAMAGE",
      "SWAPPER_PROJECTILE",
      "FISH",
      "DIVIDE_10",
      "DIVIDE_4",
      "DIVIDE_4",
      "ADD_TRIGGER",
      "IF_HP",
      "PHASING_ARC",
      "SPEED",
      "RESET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "34+魔球结局攻略",
      "section": "在完成34+魔球结局后结束游戏"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>34+魔球结局攻略 / 在完成34+魔球结局后结束游戏。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>一把修改了的跃迁魔杖示例，你可以根据自己的跃迁魔杖进行修改。</li><li>静止之环可以更换为活力之环以外的任意环。</li><li>召唤鱼可以更换为召唤魔杖灵，但相应地伤害增强需要更换为嗜血，并且要注意召唤魔杖灵的顺序不能和交换者颠倒。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-390",
    "name": "34+魔球 · 在完成34+魔球结局后结束游戏 #2",
    "subtitle": "Wiki 公式 · 二重施法 + 酸液置换术 + 链锯 ×2 + 无害化 + …",
    "category": "终局",
    "difficulty": 3,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "34+魔球",
      "在完成34+魔球结局后结束游戏",
      "变体 #2"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "34+魔球结局攻略",
      "在完成34+魔球结局后结束游戏",
      "在完成34+魔球结局后结束游戏",
      "34+魔球",
      "在完成34+魔球结局后结束游戏"
    ],
    "capacity": 6,
    "wand": {
      "name": "34+魔球 · 在完成34+魔球结局后结束游戏 #2",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_2",
      "ALL_ACID",
      "CHAINSAW",
      "CHAINSAW",
      "ZERO_DAMAGE",
      "CESSATION"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "34+魔球结局攻略",
      "section": "在完成34+魔球结局后结束游戏"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>34+魔球结局攻略 / 在完成34+魔球结局后结束游戏。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>在上一把魔杖使用后的 2 分钟内使用这把魔杖即可卸载玩家自己。使用时身上不能带有汇聚法术或镭射眼天赋。</li><li>这里使用了置换术令环失效并在 2 帧后遁入虚空。置换术可以更换为引爆器，但需要在引爆器后再额外添加 2 个链锯。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-391",
    "name": "太阳支线 · 特制机枪 #1",
    "subtitle": "Wiki 公式 · 三重施法 + 追加触发 + 逐渐加速 + 轻盈一击 + …",
    "category": "终局",
    "difficulty": 3,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "太阳支线",
      "示例 2",
      "变体 #1"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "太阳支线攻略",
      "移动太阳 / 示例 2：特制机枪",
      "移动太阳",
      "特制机枪",
      "太阳支线",
      "特制机枪"
    ],
    "capacity": 9,
    "wand": {
      "name": "太阳支线 · 特制机枪 #1",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_3",
      "ADD_TRIGGER",
      "ACCELERATING_SHOT",
      "LIGHT_SHOT",
      "LIGHT_BULLET",
      "MANA_REDUCE",
      "POWERDIGGER",
      "CHAINSAW",
      "RESET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "太阳支线攻略",
      "section": "移动太阳 / 示例 2：特制机枪"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>太阳支线攻略 / 移动太阳 / 示例 2：特制机枪。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>组个轻盈一击与逐渐加速修正的火花弹机枪即可，这只是一个比较泛用的示范。</li><li>追加触发的使用只是为了节省蓝耗。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-392",
    "name": "太阳支线 · 特制机枪 #2",
    "subtitle": "Wiki 公式 · 二重施法 + 链锯 + 追加触发 + 激光 + …",
    "category": "终局",
    "difficulty": 3,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "太阳支线",
      "示例 2",
      "变体 #2"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "太阳支线攻略",
      "移动太阳 / 示例 2：特制机枪",
      "移动太阳",
      "特制机枪",
      "太阳支线",
      "特制机枪"
    ],
    "capacity": 6,
    "wand": {
      "name": "太阳支线 · 特制机枪 #2",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_2",
      "CHAINSAW",
      "ADD_TRIGGER",
      "LASER",
      "MANA_REDUCE",
      "RESET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "太阳支线攻略",
      "section": "移动太阳 / 示例 2：特制机枪"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>太阳支线攻略 / 移动太阳 / 示例 2：特制机枪。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>组个汇聚之光机枪即可，这只是一个比较泛用的示范。</li><li>追加触发的使用是为了节省蓝耗和规避后座力。</li><li>相较之下，使用月或音符石来拉动太阳尤其容易将太阳拉到你身上，导致你受到 点金伤害，而且它们会占用你的一个物品栏，还可能在你手忙脚乱中被意外丢出去而被太阳摧毁，因此它们可能不是好的移动太阳的方法。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-393",
    "name": "太阳支线 · 自触发治疗 #1",
    "subtitle": "Wiki 公式 · 三重施法 + 孢子球 ×2 + 一分为二 + 缩减存在时间 + …",
    "category": "终局",
    "difficulty": 5,
    "difficultyLabel": "终局",
    "tags": [
      "Wiki公式",
      "太阳支线",
      "示例 3",
      "变体 #1"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "太阳支线攻略",
      "保险措施 / 示例 3：自触发治疗",
      "保险措施",
      "自触发治疗",
      "太阳支线",
      "自触发治疗"
    ],
    "capacity": 17,
    "wand": {
      "name": "太阳支线 · 自触发治疗 #1",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_3",
      "POLLEN",
      "DIVIDE_2",
      "LIFETIME_DOWN",
      "PINGPONG_PATH",
      "ADD_TRIGGER",
      "BLOODLUST",
      "GRAVITY_ANTI",
      "LASER_EMITTER",
      "ADD_DEATH_TRIGGER",
      "POLLEN",
      "CASTER_CAST",
      "NOLLA",
      "GAMMA",
      "KANTELE_A",
      "RESET",
      "REGENERATION_FIELD"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "太阳支线攻略",
      "section": "保险措施 / 示例 3：自触发治疗"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>太阳支线攻略 / 保险措施 / 示例 3：自触发治疗。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>这个配置中使用了永久化电浆自触发，请在不常去的、上方空旷的地方释放并等待 20 秒左右等待电浆束自行飞出加载区块。</li><li>嗜血是为了开启友伤而使电浆束的发出点能对花粉造成伤害。</li><li>反重力是为了修正电浆束的轨迹，如果没有它，电浆束将与花粉的碰撞箱发生交互而向左上漂移，最终导致断自触发，同时它可以让电浆束自行离开加载区块，起到抗卸载的作用（当玩家离开而使区块卸载时，区块内的大多数投射物会被删除，但让投射物前往未加载区块则不会被删除）。</li><li>由于一分为二的存在，这个配置存在丢弃移位，音符法术即是用来应对丢弃的，你可以换成其他法术。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-394",
    "name": "太阳支线 · 自触发治疗 #2",
    "subtitle": "Wiki 公式 · 二重施法 ×2 + 失效触发休眠晶体 + 嗜血 + 休眠晶体 + …",
    "category": "终局",
    "difficulty": 5,
    "difficultyLabel": "终局",
    "tags": [
      "Wiki公式",
      "太阳支线",
      "示例 3",
      "变体 #2"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "太阳支线攻略",
      "保险措施 / 示例 3：自触发治疗",
      "保险措施",
      "自触发治疗",
      "太阳支线",
      "自触发治疗"
    ],
    "capacity": 18,
    "wand": {
      "name": "太阳支线 · 自触发治疗 #2",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_2",
      "PIPE_BOMB_DEATH_TRIGGER",
      "BURST_2",
      "BLOODLUST",
      "PIPE_BOMB",
      "DIVIDE_2",
      "LIFETIME_DOWN",
      "PINGPONG_PATH",
      "ADD_TRIGGER",
      "MIST_ALCOHOL",
      "ADD_DEATH_TRIGGER",
      "POLLEN",
      "CASTER_CAST",
      "NOLLA",
      "GAMMA",
      "KANTELE_A",
      "RESET",
      "REGENERATION_FIELD"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "太阳支线攻略",
      "section": "保险措施 / 示例 3：自触发治疗"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>太阳支线攻略 / 保险措施 / 示例 3：自触发治疗。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>这个配置中使用了永久化酒雾自触发，并包裹一层失效触发休眠晶体来抗卸载。</li><li>使用时找个不常去的地方释放，离开足够的距离后失效触发休眠晶体就会被卸载，并释放出其中的自触发载荷。成功的标志就是你的身上开始不断生成活力之环。</li><li>酒雾不能更换为其他雾，因为它是唯一一种存在时间为 100 帧的雾。</li><li>嗜血同样是为了开启友伤。</li><li>音符同样用于应对丢弃移位，可换为其他法术。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-395",
    "name": "太阳支线 · 基于永久触手的传送点魔杖 #1",
    "subtitle": "Wiki 公式 · 追加失效触发 ×2 + 引爆器 + 陶 + 一分为三 + …",
    "category": "终局",
    "difficulty": 4,
    "difficultyLabel": "高难",
    "tags": [
      "Wiki公式",
      "太阳支线",
      "示例 4",
      "变体 #1"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "太阳支线攻略",
      "创造新日/暗日 / 示例 4：基于永久触手的传送点魔杖",
      "创造新日/暗日",
      "基于永久触手的传送点魔杖",
      "太阳支线",
      "基于永久触手的传送点魔杖"
    ],
    "capacity": 15,
    "wand": {
      "name": "太阳支线 · 基于永久触手的传送点魔杖 #1",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "ADD_DEATH_TRIGGER",
      "BOMB_DETONATOR",
      "TAU",
      "DIVIDE_3",
      "LIFETIME_DOWN",
      "DIVIDE_10",
      "PINGPONG_PATH",
      "ADD_DEATH_TRIGGER",
      "TENTACLE",
      "ADD_TIMER",
      "MIST_SLIME",
      "CASTER_CAST",
      "TELEPORT_PROJECTILE_CLOSER",
      "DIVIDE_2",
      "RESET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "太阳支线攻略",
      "section": "创造新日/暗日 / 示例 4：基于永久触手的传送点魔杖"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>太阳支线攻略 / 创造新日/暗日 / 示例 4：基于永久触手的传送点魔杖。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>简单的两点往返传送点魔杖，先在地点 A 使用过一次后，在地点 B 使用就会传送回地点 A ；再下一次使用则传送回地点 B 。</li><li>使用时请保持静止，且需保证身上没有投射物排斥领域这个天赋。</li><li>追加定时触发雾是为了使抓取魔弹的速度为 0 ，以便命中玩家。可以替换成其他种类的雾，也可以用其他方法使内在施法抓取命中玩家，原理与跃迁魔杖中的是一致的。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-396",
    "name": "太阳支线 · 基于永久触手的传送点魔杖 #2",
    "subtitle": "Wiki 公式 · 追加失效触发 ×2 + 引爆器 + 陶 + 一分为三 + …",
    "category": "终局",
    "difficulty": 5,
    "difficultyLabel": "终局",
    "tags": [
      "Wiki公式",
      "太阳支线",
      "示例 4",
      "变体 #2"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "太阳支线攻略",
      "创造新日/暗日 / 示例 4：基于永久触手的传送点魔杖",
      "创造新日/暗日",
      "基于永久触手的传送点魔杖",
      "太阳支线",
      "基于永久触手的传送点魔杖"
    ],
    "capacity": 19,
    "wand": {
      "name": "太阳支线 · 基于永久触手的传送点魔杖 #2",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "ADD_DEATH_TRIGGER",
      "BOMB_DETONATOR",
      "TAU",
      "DIVIDE_3",
      "LIFETIME_DOWN",
      "DIVIDE_10",
      "PINGPONG_PATH",
      "ADD_DEATH_TRIGGER",
      "TENTACLE",
      "ADD_TIMER",
      "MIST_SLIME",
      "CASTER_CAST",
      "PIERCING_SHOT",
      "ORBIT_LARPA",
      "HOMING_ACCELERATING",
      "ZERO_DAMAGE",
      "TELEPORT_PROJECTILE_CLOSER",
      "DIVIDE_2",
      "RESET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "太阳支线攻略",
      "section": "创造新日/暗日 / 示例 4：基于永久触手的传送点魔杖"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>太阳支线攻略 / 创造新日/暗日 / 示例 4：基于永久触手的传送点魔杖。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>完整的两点往返传送点魔杖，用法与上面的简易版本相同，可以抓取生物一起传送。</li><li>它可以用于接下来抓取三眼完成“和煦的阳光！”。</li><li>还可以用于抓取好朋友或惊骇怪兽到贪婪钻石解锁巨型神圣炸弹或巨型核弹、抓取鱼到雪山祭坛完成鱼支线、抓取手石像到雪山祭坛完成献祭手石像，以及其他需要抓怪的工作。</li><li>当你种了一颗太阳后，沙漠中的天平每次生成时都会在其上生成一颗对应的太阳宝石。</li><li>若用念力踢击或其他方式将太阳宝石带到雪山祭坛上，会生成一颗对应的太阳并获得对应成就石柱（共 2 个成就石柱，献祭新日宝石和献祭暗日宝石，但社区一般不将这两个成就归入太阳支线而归入献祭支线，故本攻略未额外列出）。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-397",
    "name": "太阳支线 · 基于逐渐减速晶体的传送点抓取魔杖",
    "subtitle": "Wiki 公式 · 引爆器 + 三重施法 + 失效触发休眠晶体 + 一分为二 + …",
    "category": "终局",
    "difficulty": 4,
    "difficultyLabel": "高难",
    "tags": [
      "Wiki公式",
      "太阳支线",
      "示例 6"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "太阳支线攻略",
      "完成“和煦的阳光！” / 示例 6：基于逐渐减速晶体的传送点抓取魔杖",
      "完成“和煦的阳光！”",
      "基于逐渐减速晶体的传送点抓取魔杖",
      "太阳支线",
      "基于逐渐减速晶体的传送点抓取魔杖"
    ],
    "capacity": 14,
    "wand": {
      "name": "太阳支线 · 基于逐渐减速晶体的传送点抓取魔杖",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BOMB_DETONATOR",
      "BURST_3",
      "PIPE_BOMB_DEATH_TRIGGER",
      "DIVIDE_2",
      "ACCELERATING_SHOT",
      "PIERCING_SHOT",
      "CASTER_CAST",
      "TELEPORT_PROJECTILE_CLOSER",
      "KANTELE_A",
      "DIVIDE_3",
      "DIVIDE_3",
      "ADD_TRIGGER",
      "DECELERATING_SHOT",
      "RESET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "太阳支线攻略",
      "section": "完成“和煦的阳光！” / 示例 6：基于逐渐减速晶体的传送点抓取魔杖"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>太阳支线攻略 / 完成“和煦的阳光！” / 示例 6：基于逐渐减速晶体的传送点抓取魔杖。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>利用太阳会保持加载的特性使休眠晶体不因区块卸载而失效。</li><li>先在太阳附近（差不多是月亮的范围内、太阳的范围外）使用一次放置一枚休眠晶体，再回到三眼竞技场开启战斗，在和三眼重合且三眼没有开启捕获盾时再次使用，会把你和三眼一起抓到休眠晶体的所在地。这对于 0 魔球的三眼更方便，因为 0 魔球的三眼并不会开启捕获盾。</li><li>恰好 10 个逐渐减速能基本将休眠晶体锁定在空中且基本不受太阳的引力影响，用其他方法凑够恰好 10 个逐渐减速也是可以的。</li><li>音符同样是为了应对丢弃移位，可以换成其他法术。</li><li>追加触发可以替换为追加失效触发或追加定时触发。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-398",
    "name": "魔杖鉴赏家 · 战斗技巧 #1",
    "subtitle": "Wiki 公式 · 触发火花弹 + 追踪 + 电浆束十字",
    "category": "终局",
    "difficulty": 3,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "魔杖鉴赏家",
      "战斗技巧",
      "变体 #1"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "魔杖鉴赏家",
      "战斗技巧",
      "战斗技巧",
      "魔杖鉴赏家",
      "战斗技巧"
    ],
    "capacity": 3,
    "wand": {
      "name": "魔杖鉴赏家 · 战斗技巧 #1",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "LIGHT_BULLET_TRIGGER",
      "HOMING",
      "LASER_EMITTER_FOUR"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "魔杖鉴赏家",
      "section": "战斗技巧"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>魔杖鉴赏家 / 战斗技巧。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>不过，你最好在放完触发弹后在神佑魔药的保护下快速躲到掩体后面，否则你很可能会遭到魔杖鉴赏家暴风骤雨般的报复。</li><li>追踪修正是高度必要的，魔杖鉴赏家受伤时不是必定复制投射物，可能复制不到电浆。追踪修正也能让终极锯片暂时不追踪你。</li><li>伤害领域和追踪修正的环类法术也能击杀魔杖鉴赏家。不过由于魔杖鉴赏家不会复制它们，所以击杀魔杖鉴赏家的速度比电浆束那些慢，环的长存在时间刚好能弥补这一点。</li><li>要小心，魔杖鉴赏家不复制环意味着它更可能复制其他投射物。你可以在魔杖鉴赏家的必经之路上放一个环后就马上躲进掩体。</li><li>轻盈一击修正的触手也可以高效击杀魔杖鉴赏家，但这也很可能会把魔杖鉴赏家或它的魔杖拉到你面前，相当危险。一种改良后的方法是想办法减少触手的存在时间以减少其物理交互：</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-399",
    "name": "魔杖鉴赏家 · 战斗技巧 #2",
    "subtitle": "Wiki 公式 · 二重施法 + 缩减存在时间 + 轻盈一击 + 召唤触手 + …",
    "category": "终局",
    "difficulty": 3,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "魔杖鉴赏家",
      "战斗技巧",
      "变体 #2"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "魔杖鉴赏家",
      "战斗技巧",
      "战斗技巧",
      "魔杖鉴赏家",
      "战斗技巧"
    ],
    "capacity": 5,
    "wand": {
      "name": "魔杖鉴赏家 · 战斗技巧 #2",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_2",
      "LIFETIME_DOWN",
      "LIGHT_SHOT",
      "TENTACLE",
      "CHAINSAW"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "魔杖鉴赏家",
      "section": "战斗技巧"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>魔杖鉴赏家 / 战斗技巧。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>这是一把添加了缩减存在时间的触手机枪的示例，能迅速击杀魔杖鉴赏家。</li><li>缩减存在时间减少了 42 帧的存在时间，使触手的存在时间减少到 18 帧，能大大降低把魔杖鉴赏家或它的魔杖拉过来的风险。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-400",
    "name": "魔杖鉴赏家 · 战斗技巧 #3",
    "subtitle": "Wiki 公式 · 二重施法 + 定时火花弹 + 轻盈一击 + 召唤触手 + …",
    "category": "终局",
    "difficulty": 3,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "魔杖鉴赏家",
      "战斗技巧",
      "变体 #3"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "魔杖鉴赏家",
      "战斗技巧",
      "战斗技巧",
      "魔杖鉴赏家",
      "战斗技巧"
    ],
    "capacity": 5,
    "wand": {
      "name": "魔杖鉴赏家 · 战斗技巧 #3",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_2",
      "LIGHT_BULLET_TIMER",
      "LIGHT_SHOT",
      "TENTACLE",
      "CHAINSAW"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "魔杖鉴赏家",
      "section": "战斗技巧"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>魔杖鉴赏家 / 战斗技巧。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>这是一把定时火花弹触手机枪的示例，同样能迅速击杀魔杖鉴赏家。</li><li>触手会从定时火花弹上发出，且定时火花弹失效时触手也会失效。定时火花弹的存在时间是 33 到 47 帧，会在第 10 帧时触发出触手，这相当于触手的存在时间只有 23 到 37 帧，同样能大幅减少把魔杖鉴赏家或它的魔杖拉过来的风险。</li><li>定时魔法箭和定时魔法箭也能使用，但它们蓝耗高且有后座力。定时分裂弹等存在时间短于定时时长，不能使用。</li><li>不推荐使用终极黑洞或终极白洞去攻击魔杖鉴赏家，因为魔杖鉴赏家会复制它们，多个终极黑洞或终极白洞之间的引力或斥力会把一切都搞得一团糟。</li><li>在魔杖鉴赏家看见你之后获得 狂暴 效果可以让魔杖鉴赏家不再追踪你，而是停留在最后看见你的地方。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-401",
    "name": "魔杖鉴赏家 · 易爆晶体法转力 #1",
    "subtitle": "Wiki 公式 · 易爆 + 休眠晶体",
    "category": "终局",
    "difficulty": 3,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "魔杖鉴赏家",
      "示例 1",
      "变体 #1"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "魔杖鉴赏家",
      "法转力配置 / 示例 1：易爆晶体法转力",
      "法转力配置",
      "易爆晶体法转力",
      "魔杖鉴赏家",
      "易爆晶体法转力"
    ],
    "capacity": 2,
    "wand": {
      "name": "魔杖鉴赏家 · 易爆晶体法转力 #1",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "EXPLOSIVE_PROJECTILE",
      "PIPE_BOMB"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "魔杖鉴赏家",
      "section": "法转力配置 / 示例 1：易爆晶体法转力"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>魔杖鉴赏家 / 法转力配置 / 示例 1：易爆晶体法转力。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>以下是中期用两根魔杖一击秒杀魔杖鉴赏家的配置。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-402",
    "name": "魔杖鉴赏家 · 易爆晶体法转力 #2",
    "subtitle": "Wiki 公式 · 轻盈一击 + 法术变力量 + 能量球",
    "category": "终局",
    "difficulty": 3,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "魔杖鉴赏家",
      "示例 1",
      "变体 #2"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "魔杖鉴赏家",
      "法转力配置 / 示例 1：易爆晶体法转力",
      "法转力配置",
      "易爆晶体法转力",
      "魔杖鉴赏家",
      "易爆晶体法转力"
    ],
    "capacity": 3,
    "wand": {
      "name": "魔杖鉴赏家 · 易爆晶体法转力 #2",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "LIGHT_SHOT",
      "SPELLS_TO_POWER",
      "SLOW_BULLET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "魔杖鉴赏家",
      "section": "法转力配置 / 示例 1：易爆晶体法转力"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>魔杖鉴赏家 / 法转力配置 / 示例 1：易爆晶体法转力。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>提前用第一根魔杖堆叠 9 个休眠晶体或 9 个炸药箱或 9 个石头，之后触发战斗，等待魔杖鉴赏家出现至少 2 秒后再用第二根魔杖射击，就可以一击秒杀它。</li><li>如果使用炸药箱则要小心，被法转力吸收的炸药箱会爆炸。</li><li>如果第一根魔杖不使用易爆，那么需要提前堆叠 20 个休眠晶体或 22 个小炸药箱或 13 个大炸药箱。不建议用石头，因为 22 个石头体积太大了。</li><li>第二根魔杖的轻盈一击用于消除投射物本身的投射物伤害，避免投射物伤害先于爆炸伤害结算而触发魔杖鉴赏家的“减伤”机制，进而导致魔杖鉴赏家没能受到爆炸伤害。</li><li>使用能量球是因为它自带的爆炸半径足够大，保证爆炸能够击中魔杖鉴赏家，如果换用火花弹可能炸不到魔杖鉴赏家。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-403",
    "name": "魔杖鉴赏家 · 屏障法转力 #1",
    "subtitle": "Wiki 公式 · 方形粒子屏障",
    "category": "终局",
    "difficulty": 3,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "魔杖鉴赏家",
      "示例 2",
      "变体 #1"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "魔杖鉴赏家",
      "法转力配置 / 示例 2：屏障法转力",
      "法转力配置",
      "屏障法转力",
      "魔杖鉴赏家",
      "屏障法转力"
    ],
    "capacity": 1,
    "wand": {
      "name": "魔杖鉴赏家 · 屏障法转力 #1",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "WALL_SQUARE"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "魔杖鉴赏家",
      "section": "法转力配置 / 示例 2：屏障法转力"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>魔杖鉴赏家 / 法转力配置 / 示例 2：屏障法转力。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><p>原页面没有为这条公式提供独立的分段说明，请以 Wiki 原页面与法术数据为准。</p><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-404",
    "name": "魔杖鉴赏家 · 屏障法转力 #2",
    "subtitle": "Wiki 公式 · 法术变力量 + 火花弹",
    "category": "终局",
    "difficulty": 3,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "魔杖鉴赏家",
      "示例 2",
      "变体 #2"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "魔杖鉴赏家",
      "法转力配置 / 示例 2：屏障法转力",
      "法转力配置",
      "屏障法转力",
      "魔杖鉴赏家",
      "屏障法转力"
    ],
    "capacity": 2,
    "wand": {
      "name": "魔杖鉴赏家 · 屏障法转力 #2",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "SPELLS_TO_POWER",
      "LIGHT_BULLET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "魔杖鉴赏家",
      "section": "法转力配置 / 示例 2：屏障法转力"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>魔杖鉴赏家 / 法转力配置 / 示例 2：屏障法转力。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>开始战斗后用第一根魔杖施法 2 次，再用第二根射击魔杖鉴赏家。</li><li>注意不要碰到屏障粒子，有自伤。</li><li>这个配置是 投射物和 爆炸伤害混伤，投射物伤害较低，为了保证投射物伤害也足以秒杀魔杖鉴赏家才需要释放 2 次。</li><li>方形粒子屏障可以换成水平粒子屏障或垂直粒子屏障，但要保证施法速度足够快，因为屏障粒子只能存在 400 帧（约 6.67 秒）。要使投射物伤害足以秒杀魔杖鉴赏家，需要 5 条边的粒子（方形粒子屏障是 4 条边，水平和垂直粒子屏障都是 1 条边）。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-405",
    "name": "魔杖鉴赏家 · 法转力触手",
    "subtitle": "Wiki 公式 · 定时触手 + 沉重一击 + 法术变力量 + 追踪 + …",
    "category": "终局",
    "difficulty": 3,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "魔杖鉴赏家",
      "示例 3"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "魔杖鉴赏家",
      "法转力配置 / 示例 3：法转力触手",
      "法转力配置",
      "法转力触手",
      "魔杖鉴赏家",
      "法转力触手"
    ],
    "capacity": 7,
    "wand": {
      "name": "魔杖鉴赏家 · 法转力触手",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "TENTACLE_TIMER",
      "HEAVY_SHOT",
      "SPELLS_TO_POWER",
      "HOMING",
      "DIVIDE_4",
      "OMEGA",
      "LIGHT_BULLET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "魔杖鉴赏家",
      "section": "法转力配置 / 示例 3：法转力触手"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>魔杖鉴赏家 / 法转力配置 / 示例 3：法转力触手。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>这是一把终极输出武器，不需要等待魔杖鉴赏家生成后 2 秒。大炮打蚊子。</li><li>不要直接用触手攻击魔杖鉴赏家，真正造成高伤害的是追踪火花弹。应该朝魔杖鉴赏家旁边的空旷处射击，而不是对准它射击。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-406",
    "name": "魔杖鉴赏家 · 差速绿豆",
    "subtitle": "Wiki 公式 · 二重施法 + 加速追踪 + 弹跳绿豆 + 复制随机法术三次 + …",
    "category": "终局",
    "difficulty": 3,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "魔杖鉴赏家",
      "示例 4"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "魔杖鉴赏家",
      "差速伤害 / 示例 4：差速绿豆",
      "差速伤害",
      "差速绿豆",
      "魔杖鉴赏家",
      "差速绿豆"
    ],
    "capacity": 5,
    "wand": {
      "name": "魔杖鉴赏家 · 差速绿豆",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_2",
      "HOMING_ACCELERATING",
      "RUBBER_BALL",
      "DRAW_RANDOM_X3",
      "HEAVY_SHOT"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "魔杖鉴赏家",
      "section": "差速伤害 / 示例 4：差速绿豆"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>魔杖鉴赏家 / 差速伤害 / 示例 4：差速绿豆。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>在魔杖鉴赏家到达屏幕边缘时射击，可以一击秒杀它。距离的把控非常重要。（见画廊）</li><li>复制随机法术三次可以替换为一分为多。不能替换为复制随机法术或复制三个随机法术，那样伤害不够。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-407",
    "name": "古代炼金术师 · 护盾与爆炸机制",
    "subtitle": "Wiki 公式 · 追踪 + 失效触发不稳晶体 + 大炸药箱",
    "category": "终局",
    "difficulty": 3,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "古代炼金术师",
      "示例 1"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "古代炼金术师",
      "护盾的特殊交互 / 示例 1：护盾与爆炸机制",
      "护盾的特殊交互",
      "护盾与爆炸机制",
      "古代炼金术师",
      "护盾与爆炸机制"
    ],
    "capacity": 3,
    "wand": {
      "name": "古代炼金术师 · 护盾与爆炸机制",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "HOMING",
      "MINE_DEATH_TRIGGER",
      "TNTBOX_BIG"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "古代炼金术师",
      "section": "护盾的特殊交互 / 示例 1：护盾与爆炸机制"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>古代炼金术师 / 护盾的特殊交互 / 示例 1：护盾与爆炸机制。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>失效触发不稳晶体会对古代炼金术士造成 2 次100的伤害，这足以触发它的受伤开盾行为。</li><li>而大炸药箱拥有投射物组件、爆炸组件和受伤爆炸组件共 3 个能引起爆炸的组件，当它被护盾清除时满足投射物组件和爆炸组件的爆炸条件，但投射物组件的爆炸被关闭，于是只有爆炸组件产生了爆炸，对古代炼金术师造成200的伤害。</li><li>复制出的大炸药箱被原本的大炸药箱的爆炸摧毁，同时满足了 3 个组件的爆炸条件，对古代炼金术士造成了 3 次200的伤害。</li><li>这相当于原本最多打出 3 判的大炸药箱借助古代炼金术师的护盾打出了 4 判。</li><li>全部合起来恰好造成了1000的伤害，秒杀了1000 ♥的古代炼金术师。精妙的数值设计。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-408",
    "name": "古代炼金术师 · 战斗技巧 #1",
    "subtitle": "Wiki 公式 · 触发火花弹 + 三重施法 + 能量球 + 大炸药箱 + …",
    "category": "终局",
    "difficulty": 3,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "古代炼金术师",
      "战斗技巧",
      "变体 #1"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "古代炼金术师",
      "战斗技巧",
      "战斗技巧",
      "古代炼金术师",
      "战斗技巧"
    ],
    "capacity": 5,
    "wand": {
      "name": "古代炼金术师 · 战斗技巧 #1",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "LIGHT_BULLET_TRIGGER",
      "BURST_3",
      "SLOW_BULLET",
      "TNTBOX_BIG",
      "PROPANE_TANK"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "古代炼金术师",
      "section": "战斗技巧"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>古代炼金术师 / 战斗技巧。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>如果想要解锁图鉴，可以把能量球换成零时并增加爆炸物的数量。</li><li>电浆束的粒子可以穿过护盾（甚至是定期开盾的护盾）对Boss造成有效的伤害。这种方法对Boss压制力较强，且可以解锁图鉴。</li><li>正确做法是不加任何修正，在护盾外释放电浆束根部，让电浆束粒子穿盾击杀。如果把电浆束根部释放在护盾内，它将会反向击中你。</li><li>雾类法术不会被护盾转化，使用电弧修正的追踪雾能高效击杀非定期开盾期间的古代炼金术师。这种方法造成技巧击杀，不能解锁图鉴。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-409",
    "name": "古代炼金术师 · 战斗技巧 #2",
    "subtitle": "Wiki 公式 · 触发火花弹 + 追踪 + 电弧 + 二重施法 + …",
    "category": "终局",
    "difficulty": 3,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "古代炼金术师",
      "战斗技巧",
      "变体 #2"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "古代炼金术师",
      "战斗技巧",
      "战斗技巧",
      "古代炼金术师",
      "战斗技巧"
    ],
    "capacity": 6,
    "wand": {
      "name": "古代炼金术师 · 战斗技巧 #2",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "LIGHT_BULLET_TRIGGER",
      "HOMING",
      "ARC_ELECTRIC",
      "BURST_2",
      "MIST_SLIME",
      "MIST_SLIME"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "古代炼金术师",
      "section": "战斗技巧"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>古代炼金术师 / 战斗技巧。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>如果你没有爆炸免疫和雷电免疫，最好不要靠太近。</li><li>球状闪电会被护盾转化为闪电弹，使用同时释放 3 发球状闪电的触发投射物射击未开盾的古代炼金术师就足以秒杀它。这种方法属于Boss用自己的闪电弹击杀自己，无法解锁图鉴。</li><li>古代炼金术师的爆炸判定点在中心偏下的位置，使用爆炸半径较小的投射物或引导它自己的投射物时尽量瞄准它的下半身，这样更不容易丢失 爆炸伤害。</li><li>螺旋魔弹、魔法护卫、多刺孢子荚和音符法术会被护盾转化为魔法飞弹，不过你需要一种把古代炼金术师打出受伤开盾的方法。这类方法属于Boss用魔法飞弹自杀，所以无法解锁图鉴。</li><li>用穿刺魔弹修正的孢子荚朝未开盾的Boss的下半身射击，可以产生海量魔法飞弹，一击秒杀。多余的魔法飞弹也可能击中你，请小心行事。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-410",
    "name": "万物之终结 · 使用技巧 #1",
    "subtitle": "Wiki 公式 · 四重施法 + 一分为十 + 一分为三 + 一分为二 + …",
    "category": "终局",
    "difficulty": 3,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "万物之终结",
      "使用技巧",
      "变体 #1"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "万物之终结",
      "使用技巧",
      "使用技巧",
      "万物之终结",
      "使用技巧"
    ],
    "capacity": 10,
    "wand": {
      "name": "万物之终结 · 使用技巧 #1",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_4",
      "DIVIDE_10",
      "DIVIDE_3",
      "DIVIDE_2",
      "ADD_TRIGGER",
      "LIFETIME",
      "CESSATION",
      "GAMMA",
      "RESET",
      "ALL_SPELLS"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "万物之终结",
      "section": "使用技巧"
    },
    "refs": [
      {
        "page": "34+魔球结局攻略",
        "section": "遁入虚空"
      }
    ],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>万物之终结 / 使用技巧。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>释放了万物之终结和带有 61 个延长存在时间修正的遁入虚空。</li><li>万物之终结的蓝耗高达 600 ，所以使用伽马复制。</li><li>如果你想一次性开 3 个魔球出来，可以在伽马之前加一个一分为三。</li></ul><div class=\"rules\" style=\"font-size:10px;color:#7f9a9c\">其他收录来源：34+魔球结局攻略 / 遁入虚空。</div><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-411",
    "name": "万物之终结 · 使用技巧 #2",
    "subtitle": "Wiki 公式 · 四重施法 + 一分为四 ×2 + 追加触发 + 无害化 + …",
    "category": "终局",
    "difficulty": 3,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "万物之终结",
      "使用技巧",
      "变体 #2"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "万物之终结",
      "使用技巧",
      "使用技巧",
      "万物之终结",
      "使用技巧"
    ],
    "capacity": 9,
    "wand": {
      "name": "万物之终结 · 使用技巧 #2",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_4",
      "DIVIDE_4",
      "DIVIDE_4",
      "ADD_TRIGGER",
      "ZERO_DAMAGE",
      "CESSATION",
      "GAMMA",
      "RESET",
      "ALL_SPELLS"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "万物之终结",
      "section": "使用技巧"
    },
    "refs": [
      {
        "page": "34+魔球结局攻略",
        "section": "遁入虚空"
      }
    ],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>万物之终结 / 使用技巧。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>释放了万物之终结和带有 17 个无害化修正的遁入虚空。</li><li>如果在没有背景（背景为天空）的地方释放万物之终结，那么在三宝磨阶段产生的大量核弹会造成屏幕高频闪烁，这可能对光敏性癫痫患者不友好。</li><li>单独使用万物之终结时不会计算施法延迟，但充能时间会正常计算。，但充能时间会正常计算。</li><li>同样不会消耗万物之终结的次数。</li><li>同样可以在伽马之前加一个一分为三。</li></ul><div class=\"rules\" style=\"font-size:10px;color:#7f9a9c\">其他收录来源：34+魔球结局攻略 / 遁入虚空。</div><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-412",
    "name": "水晶钥匙 · 黑暗宝箱 #1",
    "subtitle": "Wiki 公式 · 康特勒琴 - 音符G ×2 + 康特勒琴 - 音符D# + 康特勒琴 - 音符E + 康特勒琴 - 音符A",
    "category": "终局",
    "difficulty": 3,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "水晶钥匙",
      "黑暗宝箱",
      "变体 #1"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "水晶钥匙",
      "黑暗宝箱",
      "黑暗宝箱",
      "水晶钥匙",
      "黑暗宝箱"
    ],
    "capacity": 5,
    "wand": {
      "name": "水晶钥匙 · 黑暗宝箱 #1",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "KANTELE_G",
      "KANTELE_DIS",
      "KANTELE_G",
      "KANTELE_E",
      "KANTELE_A"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "水晶钥匙",
      "section": "黑暗宝箱"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>水晶钥匙 / 黑暗宝箱。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>上面的配方是给水晶钥匙听的两首曲子</li><li>歌曲的播放顺序无关紧要。 播放第一首歌曲后，会提示如下消息：</li><li>钥匙开始哼唱！还欠缺什么东西...</li><li>当水晶钥匙听完两首曲子后，会提示如消息：</li><li>钥匙开始悄声诉说！“我能给你很多东西作为交换...”</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-413",
    "name": "水晶钥匙 · 黑暗宝箱 #2",
    "subtitle": "Wiki 公式 · 陶笛 - 音符 E + 陶笛 - 音符 C + 陶笛 - 音符 B + 陶笛 - 音符 G# + …",
    "category": "终局",
    "difficulty": 3,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "水晶钥匙",
      "黑暗宝箱",
      "变体 #2"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "水晶钥匙",
      "黑暗宝箱",
      "黑暗宝箱",
      "水晶钥匙",
      "黑暗宝箱"
    ],
    "capacity": 5,
    "wand": {
      "name": "水晶钥匙 · 黑暗宝箱 #2",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "OCARINA_E",
      "OCARINA_C",
      "OCARINA_B",
      "OCARINA_GSHARP",
      "OCARINA_F"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "水晶钥匙",
      "section": "黑暗宝箱"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>水晶钥匙 / 黑暗宝箱。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>上面的配方是给水晶钥匙听的两首曲子</li><li>歌曲的播放顺序无关紧要。 播放第一首歌曲后，会提示如下消息：</li><li>钥匙开始哼唱！还欠缺什么东西...</li><li>当水晶钥匙听完两首曲子后，会提示如消息：</li><li>钥匙开始悄声诉说！“我能给你很多东西作为交换...”</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-414",
    "name": "Tapion vasalli · 战斗技巧",
    "subtitle": "Wiki 公式 · 二重施法 + 穿刺 + 无害化 + 短距离追踪 + …",
    "category": "终局",
    "difficulty": 3,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "Tapion vasalli",
      "战斗技巧"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "Tapion vasalli",
      "战斗技巧",
      "战斗技巧",
      "Tapion vasalli",
      "战斗技巧"
    ],
    "capacity": 8,
    "wand": {
      "name": "Tapion vasalli · 战斗技巧",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "BURST_2",
      "PIERCING_SHOT",
      "ZERO_DAMAGE",
      "HOMING_SHORT",
      "LIGHT_BULLET_TRIGGER",
      "EXPLOSIVE_PROJECTILE",
      "LUMINOUS_DRILL",
      "CESSATION"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "Tapion vasalli",
      "section": "战斗技巧"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>Tapion vasalli / 战斗技巧。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>如果你决定硬扛反伤，那么在森灵使者达到最大血量50000 ♥之前，你需要的最少血量可以用以下两条公式计算：</li><li>玩家血量=10⋅愤怒值2+50⋅愤怒值</li><li>玩家血量=森灵使者血量(森灵使者血量−500)1000</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-415",
    "name": "无效化祭坛 · 天赋复制",
    "subtitle": "Wiki 公式 · 条件 - 间隔 + 四重施法 + 引爆器 + 酒精之海 + …",
    "category": "终局",
    "difficulty": 5,
    "difficultyLabel": "终局",
    "tags": [
      "Wiki公式",
      "无效化祭坛",
      "天赋复制"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "无效化祭坛",
      "天赋复制",
      "天赋复制",
      "无效化祭坛",
      "天赋复制"
    ],
    "capacity": 21,
    "wand": {
      "name": "无效化祭坛 · 天赋复制",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "IF_HALF",
      "BURST_4",
      "BOMB_DETONATOR",
      "SEA_ALCOHOL",
      "CHAINSAW",
      "LIGHT_BULLET",
      "CESSATION",
      "IF_END",
      "TAU",
      "DIVIDE_3",
      "LIFETIME_DOWN",
      "DIVIDE_10",
      "PINGPONG_PATH",
      "ADD_DEATH_TRIGGER",
      "TENTACLE",
      "DAMAGE",
      "BURST_2",
      "SWAPPER_PROJECTILE",
      "FISH",
      "DIVIDE_2",
      "RESET"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "无效化祭坛",
      "section": "天赋复制"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>无效化祭坛 / 天赋复制。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>基于传送点配置的天赋复制魔杖。</li><li>在将条件-每隔的状态设置为跳过的情况下（如果先前没有使用过条件-每隔，先单独使用一次条件-每隔即可），在主世界范围内先使用一次，再到平行世界的祭坛上方使用一次，即可自动完成回到主世界、变形和触发祭坛的操作。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-416",
    "name": "被遗忘者 · 战斗技巧",
    "subtitle": "Wiki 公式 · 追加触发 + 电浆束 + 球状闪电",
    "category": "终局",
    "difficulty": 3,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "被遗忘者",
      "战斗技巧"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "被遗忘者",
      "战斗技巧",
      "战斗技巧",
      "被遗忘者",
      "战斗技巧"
    ],
    "capacity": 3,
    "wand": {
      "name": "被遗忘者 · 战斗技巧",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "ADD_TRIGGER",
      "LASER_EMITTER",
      "BALL_LIGHTNING"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "被遗忘者",
      "section": "战斗技巧"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>被遗忘者 / 战斗技巧。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>被遗忘者显形后可以受到来自酸液的 材料伤害，可以用酸液之海或酸液之环来迅速击杀它。</li><li>使用神圣投枪制作的机枪击杀被遗忘者时要小心，神圣投枪可能在无意中摧毁太阳种子或邪王真眼。</li><li>使用引爆器或者置换术可以快速清理遗忘精灵，但是这样做不能解锁遗忘精灵的图鉴。，但是这样做不能解锁遗忘精灵的图鉴。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  },
  {
    "origin": "wiki-formula",
    "id": "wiki-formula-417",
    "name": "雪山祭坛 · 鱼",
    "subtitle": "Wiki 公式 · 缩减存在时间 ×3 + 轻盈一击 + 行星环绕 + 抓取魔弹",
    "category": "终局",
    "difficulty": 3,
    "difficultyLabel": "进阶",
    "tags": [
      "Wiki公式",
      "雪山祭坛",
      "鱼"
    ],
    "keywords": [
      "Wiki公式",
      "法杖填充公式",
      "自动整理",
      "雪山祭坛",
      "鱼",
      "鱼",
      "雪山祭坛",
      "鱼"
    ],
    "capacity": 6,
    "wand": {
      "name": "雪山祭坛 · 鱼",
      "shuffle": false,
      "spellsPerCast": 1,
      "castDelay": 0.17,
      "rechargeTime": 0.33,
      "manaMax": 5000,
      "manaCharge": 2500,
      "spread": 0
    },
    "deck": [
      "LIFETIME_DOWN",
      "LIFETIME_DOWN",
      "LIFETIME_DOWN",
      "LIGHT_SHOT",
      "TRUE_ORBIT",
      "TELEPORT_PROJECTILE_CLOSER"
    ],
    "alwaysCast": [],
    "skin": "wand0821.png",
    "seed": 1337,
    "source": {
      "page": "雪山祭坛",
      "section": "鱼"
    },
    "refs": [],
    "notes": "<div class=\"book-lede\"><b>Wiki 公式自动整理：</b>雪山祭坛 / 鱼。这条模板来自 Wiki 页面中的法杖模拟器公式。</div><h4>Wiki 说明</h4><ul><li>每局游戏中仅能有一次鱼雨。</li></ul><div class=\"book-callout\"><b>模拟器提示：</b>本条由 Wiki 的 Wand / Wand2 模板自动整理；本程序只显示抽取、施法延迟、充能、散射与蓝耗在一轮中的结构，不计算伤害、命中与物理效果。包含大量递归复制、条件法术或超出节点上限的复杂公式可能显示近似或被截断，加载后请留意右侧摘要。</div>"
  }
];
