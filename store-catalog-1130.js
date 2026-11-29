/* ==========================================================================
   RMC 产品超市 · 商品目录数据层
   --------------------------------------------------------------------------
   用途：store.html 的唯一商品数据源。集中管理名称/分类/价格/预览/上手时间/下一步。
   原则：① 每件商品的"链接/预览"都指向站点真实存在的文件（已核实）；
        ② 价格按 2026-11-22 公开标价，书与数字产品买断制；
        ③ 用户视角文案——只写"你能用它做什么"，不写"引流/转化/高客单"。
   维护：新增商品只改本文件，不动 store.html。
   ========================================================================== */
(function (w) {
  'use strict';

  var CATALOG = [
    /* ---------- 工具 · 4 件（免费自取 / 单品） ---------- */
    {
      id: 'tool-diagnose', cat: 'tool', name: '收益健康诊断',
      value: '填入本店 OCC / ADR，30 秒看处在什么位置、下一步该看哪张表。',
      price: '免费自取', priceType: 'free',
      link: 'diagnose.html', preview: '', minutes: 2,
      next: '看完诊断 → 拿《每日收益日报》模板开始记录',
      tags: ['经营诊断', '免登录']
    },
    {
      id: 'tool-rm-audit', cat: 'tool', name: '收益管理成熟度自评',
      value: '40 道题出一张能力雷达图，看清团队卡在取数、判断还是执行。',
      price: '免费自取', priceType: 'free',
      link: 'rm-audit.html', preview: '', minutes: 5,
      next: '看完雷达图 → 按最弱那一项去对应工具区',
      tags: ['自评', '免登录']
    },
    {
      id: 'tool-attribution', cat: 'tool', name: '归因追问陪练',
      value: '决策错了不直接给答案，先问"你当时看到什么信号"，再给纠偏卡。',
      price: '免费自取', priceType: 'free',
      link: 'attribution-drill.html', preview: '', minutes: 8,
      next: '做完 3 个场景 → 去社区晒你的偏误分布',
      tags: ['思维训练', '3 个样本']
    },
    {
      id: 'tool-calc', cat: 'tool', name: '收益计算中心',
      value: 'RevPAR / MPI / ARI / 量差价差一次算清，不用记公式。',
      price: '免费自取', priceType: 'free',
      link: 'calc-center-v2.html', preview: '', minutes: 3,
      next: '算完 → 用模板把结果落到每日台账',
      tags: ['计算', '免公式']
    },

    /* ---------- 模板 · 3 件（预览齐，付费） ---------- */
    {
      id: 'tpl-daily', cat: 'template', name: '每日收益日报',
      value: '填黄格、出结果，自动算 MPI / ARI / RGI / NRevPAR。',
      price: '单品 ¥99', priceType: 'paid',
      link: 'assets/previews/pv_71087bdb50_01_每日收益日报.html',
      preview: 'assets/previews/pv_71087bdb50_01_每日收益日报.html',
      download: 'templates/01_每日收益日报.xlsx', minutes: 5,
      next: '拿到表 → 配《收益健康诊断》一起用',
      tags: ['Excel', '有预览']
    },
    {
      id: 'tpl-ledger', cat: 'template', name: '调价台账（含命中率复盘）',
      value: '每次调价记下"看到什么数、查哪张表、做了什么"，30 天后自动算命中率。',
      price: '单品 ¥99', priceType: 'paid',
      link: 'assets/previews/pv_68d4a59eb9_04_调价台账.html',
      preview: 'assets/previews/pv_68d4a59eb9_04_调价台账.html',
      download: 'templates/04_调价台账.xlsx', minutes: 6,
      next: '记满 30 天 → 用命中率去社区晒战绩',
      tags: ['Excel', '有预览']
    },
    {
      id: 'tpl-overbook', cat: 'template', name: '超额预订计算器',
      value: '按 No-show 分档算超售上限，附团队询价与会议综合贡献。',
      price: '单品 ¥99', priceType: 'paid',
      link: 'assets/previews/pv_6d691de693_第08章-实验8-1超售测算表.html',
      preview: 'assets/previews/pv_6d691de693_第08章-实验8-1超售测算表.html',
      download: 'templates/08_超额预订计算器.xlsx', minutes: 5,
      next: '算完 → 对照教材第 12 章的归因陪练',
      tags: ['Excel', '有预览']
    },
    {
      id: 'tpl-application', cat: 'template', name: '院校教改申报支撑包',
      value: '把 46 章教材、两套判定表与三套题库，整理成课标对照、建设方案、考核设计、成效指标四套可填表格。',
      price: '单品 ¥199', priceType: 'paid',
      link: 'application-template-pack.html',
      preview: 'application-template-pack.html',
      download: 'application-template-pack.html', minutes: 20,
      next: '填完 → 交教务处 / 教研室立项；所有数据填本校本班真实值',
      tags: ['Excel', '申报', '有预览']
    },

    /* ---------- 教材 · 3 件（按章 / 全集） ---------- */
    {
      id: 'book-textbook', cat: 'book', name: '46 章教材在线读',
      value: '七篇框架、每章一个决定＋一张判定表，读者 / 学生 / 教师三版可选。',
      price: '章节选读', priceType: 'sample',
      link: 'textbook.html', preview: 'textbook.html', minutes: 10,
      next: '读完一章 → 用该章的工具和题库练一遍',
      tags: ['46 章', '三版']
    },
    {
      id: 'book-aicourse', cat: 'book', name: '46 门 AI 互动课',
      value: '每章 5 环节：讲稿 / 案例 / 沙盘 / 测验 / 判定表，单章可试听。',
      price: '单章 ¥9.9 · 全集 ¥799', priceType: 'paid',
      link: 'ai-course-hub.html', preview: 'trial-ch12.html', minutes: 15,
      next: '试听一章 → 买全集配模板用',
      tags: ['AI 课', '可试听']
    },
    {
      id: 'book-quiz', cat: 'book', name: '教材题库',
      value: '按 46 章 16 知识域自测，逐题带答案与解析回讲。',
      price: '自测免费 · 认证另计', priceType: 'sample',
      link: 'quiz-bank.html', preview: 'quiz-bank.html', minutes: 10,
      next: '自测完 → 对应章节补读教材',
      tags: ['466 题', '带解析']
    },

    /* ---------- 书系 · 4 件 + 上岗工具包（2026-11-22 新增） ---------- */
    {
      id: 'book-full', cat: 'book', name: '《收益管理教材全本》· 数字版',
      value: '46 章讲清「为什么」：七件套体例、章末练习、判定表与解析，一次买断。',
      price: '¥79', priceType: 'paid',
      link: 'book-46-editions.html', preview: 'v2026-10-textbook-full.html', minutes: 20,
      next: '读完配《操作指南》把方法落到值班室',
      tags: ['46 章', '数字版']
    },
    {
      id: 'book-guide', cat: 'book', name: '《收益管理操作指南》',
      value: '值班室直接翻的实操手册，15 张法典判定表印在书里，遇决策翻对应那张。',
      price: '¥49', priceType: 'paid',
      link: 'guide.html', preview: 'guide.html', minutes: 10,
      next: '配《教材全本》看依据，配《调价台账》做记录',
      tags: ['实操手册', '判定表']
    },
    {
      id: 'book-pocket', cat: 'book', name: '口袋书 · 单本 / 全套',
      value: '每册讲透一个模块，130×184mm 随身带；全套 24 册按模块查。',
      price: '¥19.9 / 全套 ¥298', priceType: 'paid',
      link: 'pocket-no21.html', preview: 'pocket-no21.html', minutes: 8,
      next: '挑你最常遇到的决策那一册先读',
      tags: ['口袋本', '24 册']
    },
    {
      id: 'book-cases', cat: 'book', name: '《收益管理案例全解》',
      value: '57 个情境，按业态档次 × 处境周期 × 手段组合检索，找最像你处境的那几条。',
      price: '¥59', priceType: 'paid',
      link: 'book-set.html', preview: 'book-set.html', minutes: 15,
      next: '和《教材全本》对照着看，判断依据更清楚',
      tags: ['57 例', '可检索']
    },
    {
      id: 'bundle-kit', cat: 'template', name: '上岗工具包',
      value: '日报 + 调价台账 + 超售测算 + 计算中心 + 判定表卡，一次配齐能上手的全套。',
      price: '¥399', priceType: 'paid',
      link: 'assets/previews/pv_71087bdb50_01_每日收益日报.html',
      preview: 'assets/previews/pv_71087bdb50_01_每日收益日报.html', minutes: 20,
      next: '配《操作指南》用，遇到决策先查表再记录',
      tags: ['组合包', '有预览']
    },

    /* ---------- 授权 · 2 件（教师包 / 院校授权） ---------- */
    {
      id: 'lic-teacher', cat: 'license', name: '教师备课授权包',
      value: '46 章课件 + 14 教案 + 讲稿 + 题库 + 评分量规，用自己的老师就能开课。',
      price: '¥1,999 / 年', priceType: 'paid',
      link: 'courseware-studio.html', preview: 'teacher-manual-vol1.html', minutes: 20,
      next: '拿到包 → 用质量手册核对授课规范与判分标准',
      tags: ['教师版', '带质量手册']
    },
    {
      id: 'lic-school', cat: 'license', name: '院校课程包授权',
      value: '一套完整的基础设施：教材/判定表/题库/证书考点，学校自己开课、学生可获证书。',
      price: '¥1.98 万 / 年', priceType: 'paid',
      link: 'license-course.html', preview: 'school-license.html', minutes: 30,
      next: '看授权设计 → 下载合同模板与质量手册 → 已有授权码可到激活页解锁资源',
      tags: ['三级授权', '含合同模板']
    },
    {
      id: 'store-standard', cat: 'license', name: '单店收益标准包',
      value: '按门店 + 房量档分三档：一页纸上岗路径、判定表应用卡与一次真实数据复核；与按人、按机构授权不是同一套。',
      price: '¥3,000 / ¥6,000 / ¥12,000 每年', priceType: 'paid',
      link: 'pricing.html#toc-store', preview: 'pricing.html#toc-store', minutes: 10,
      next: '先确认本店房量档 → 看交付清单 → 邮件确认',
      tags: ['按店计价', '房量三档', '不承诺提升幅度']
    },
    {
      id: 'yingli-course', cat: 'course', name: '收益管理实战课 · 10 模块自学版',
      value: '10 个模块、每周交数出招复盘，结业带走一套数字都是自己店的决策卡；不是训练营。',
      price: '¥799', priceType: 'paid',
      link: 'product-yingli-course.html', preview: 'products/course/camp-design.html', minutes: 60,
      next: '先看课程设计 → 用四周作业循环做一次判断',
      tags: ['课程', '10 模块', '自学']
    },
    {
      id: 'yingli-ppt', cat: 'slide', name: '案例库与决策卡 PPT',
      value: '20 卡切片 19 页、55 案例精选 13 页、全量 74 页图片版与可编辑版，按可信度分色。',
      price: '精选 ¥99 · 全量可编辑 ¥399', priceType: 'paid',
      link: 'product-yingli-ppt.html', preview: 'products/ppt/case-library-74p-web.html', minutes: 10,
      next: '先看 13 页精选 → 需要逐条讲再取全量版',
      tags: ['PPT', '可编辑', '案例分色']
    },
    {
      id: 'yingli-excel', cat: 'sheet', name: '案例对照表 + 作业模板',
      value: '43 条逐卡对照、55 个案例库、五年份与城市换算；作业模板 5 表 156 公式，填数出结果。',
      price: '¥199', priceType: 'paid',
      link: 'product-yingli-excel.html', preview: 'products/excel/homework-template.xlsx', minutes: 15,
      next: '先填价格日历 → 周五复盘看判断差多少',
      tags: ['Excel', '156 公式', '三档可信度']
    },
    {
      id: 'yingli-cards', cat: 'card', name: '20 张决策卡 · 教学切片',
      value: '诊断、定价、渠道、库存与落地四类动作卡；是教材与判定表的切片，不是第三套标准。',
      price: '¥39', priceType: 'paid',
      link: 'product-yingli-cards.html', preview: 'decision-cards-mindmap.html', minutes: 5,
      next: '看图 → 追章号与表号 → 做四周样题',
      tags: ['卡片', '教学切片', '可打印']
    },
    {
      id: 'yingli-images', cat: 'image', name: '案例图包与决策导图',
      value: '算账示意图、课程配图与 20 卡导图；图上标明示意，不是案例实测数据。',
      price: '¥29', priceType: 'paid',
      link: 'product-yingli-images.html', preview: 'products/cards/decision-cards-mindmap.png', minutes: 3,
      next: '放进讲义前 → 换成自己店的数字',
      tags: ['图片', '示意图', '导图']
    }
  ];

  var CATS = [
    { id: 'all', name: '全部', desc: '书、工具、模板、课程与院校授权' },
    { id: 'tool', name: '工具', desc: '打开就能算、能练' },
    { id: 'template', name: '模板', desc: '填数出结果，全部带预览' },
    { id: 'book', name: '书与课程', desc: '买断即用，先看预览' },
    { id: 'course', name: '课程', desc: '10 模块自学课程包' },
    { id: 'slide', name: 'PPT', desc: '切片与案例课件' },
    { id: 'sheet', name: 'Excel', desc: '填数出结果的表' },
    { id: 'card', name: '卡片', desc: '教材与判定表的教学切片' },
    { id: 'image', name: '图片', desc: '导图与算账示意图' },
    { id: 'license', name: '院校', desc: '教师备课包 / 院校课程包授权' }
  ];

  w.RMC_STORE = { version: '2026-11-30', CATALOG: CATALOG, CATS: CATS };
})(window);
