export default {
  '/InterviewQ/': [
    {
      text: '前端',
      collapsed: false,
      base: '/InterviewQ/Frontend/',
      items: [
        {
          text: '前端系统稳定性保障方案',
          link: 'SystemStability',
        },
        {
          text: '首屏优化',
          link: 'FirstScreenOptimization',
        },
        {
          text: '页面关闭统计数据',
          link: 'PageCloseAnalytics',
        },
        {
          text: "vite打包结构控制 <Badge type='tip' text='Vite 8' />",
          link: 'ViteChunkControl',
        },
      ],
    },
    {
      text: '后端',
      collapsed: false,
      items: [
        {
          text: 'rust',
          collapsed: false,
          base: '/InterviewQ/Backend/Rust/',
          items: [{ text: 'Rust环境快速配置', link: 'RustInstall' }],
        },
      ],
    },
    {
      text: '代码通用',
      collapsed: false,
      items: [
        {
          text: 'GitFlow',
          collapsed: false,
          base: '/InterviewQ/TheWayofCode/GitFlow/',
          items: [
            {
              text: '五大分支概述',
              link: 'GitflowOverview',
            },
            {
              text: 'git 进阶技巧',
              link: 'GitProTips',
            },
            {
              text: 'Git 克隆优化指南',
              link: 'GitClone',
            },
          ],
        },
      ],
    },
  ],
  '/Lives/': {
    base: '/Lives/',
    items: [
      {
        text: '不要把学习外包给 AI',
        link: 'DontOutsourceLearning',
      },
      {
        text: '程序员从幼稚走向成熟的标志',
        link: 'SuccessfulMarketing',
      },
      {
        text: '程序员的谎谬之言还是至理名言？',
        link: 'ProgrammerMyths',
      },
      {
        text: '程序员提高效率的 10 个方法',
        link: 'ProgrammingEfficiency',
      },
      {
        text: '程序员应该怎么写博客?',
        link: 'BloggingForProgrammers',
      },
      {
        text: "从'学不进去' 到 '主动突破'",
        link: 'FromStuckToBreakthrough',
      },
      {
        text: '规避笔记陷阱',
        link: 'AvoidNoteTrap',
      },
      {
        text: '建议的身份法则',
        link: 'IdentityMatters',
      },
      {
        text: '认知投降',
        link: 'CognitiveSurrender',
      },
      {
        text: '如果回到过去，我会这样告诫我自己',
        link: 'AdviceToMyPastSelf',
      },
      {
        text: '如果善于提问，你会厉害很多',
        link: 'PowerOfAsking',
      },
      {
        text: '如何超过大多数人',
        link: 'OutperformOthers',
      },
      {
        text: "如何成为一名合格的'高级开发'",
        link: 'QualifiedSeniorDev',
      },
      {
        text: '如何成为一名合格的中级开发',
        link: 'QualifiedMidDev',
      },
      {
        text: '如何成为越干越值钱的程序员',
        link: 'EvolvingDev',
      },
      {
        text: '为什么已经有 VitePress 了，还需要 undocs？',
        link: 'WhyUndocs',
      },
      {
        text: '我毕业、转行了，怎么适应我的第一份开发工作？',
        link: 'FirstDevJob',
      },
      {
        text: '我不再做的12件事',
        link: 'ThingsINoLongerDo',
      },
      {
        text: '写给前端同学的 21 条职场教训',
        link: 'FrontendCareerTips',
      },
      {
        text: '写给自学前端同学的编程法则',
        link: 'FrontendPrinciples',
      },
      {
        text: '一个人过很好的 10 条建议',
        link: 'LivingWellAlone',
      },
      {
        text: '怎么知道我的能力处于什么水平我该往哪里努力',
        link: 'AssessAndImprove',
      },
      {
        text: '做通用服务的一些感悟',
        link: 'CommonServiceInsights',
      },
      {
        text: '神奇的首页404事件',
        link: 'MysteriousHomepage404',
      },
      {
        text: '我博客七成的流量，不是人',
        link: 'FeedTrafficIllusion',
      },
    ],
  },
  '/Tips/': {
    base: '/Tips/',
    items: [
      {
        text: '常用插件',
        link: 'MyCodePlugin',
      },
      {
        text: '常用软件',
        link: 'RecSoftware',
      },
      {
        text: '使用 CSS @layer 优雅覆盖',
        link: 'CssLayerOverride',
      },
      {
        text: '我的 Pi 扩展与 Skills 集合笔记 {#pi-extensions-and-skills}',
        link: 'myPiOption',
      },
      {
        text: '职场高频英语缩写',
        link: 'WorkplaceAbbreviations',
      },
      {
        text: '自动导入组件跳转修复',
        link: 'AutoImportJumpFix',
      },
      {
        text: 'AI 工具配置',
        link: 'AIToolsConfig',
      },
      {
        text: 'eslint 与 prettier 配置',
        link: 'EslintPrettierConfig',
      },
      {
        text: 'JS ESLint 配置指南',
        link: 'EslintJs',
      },
      {
        text: 'OXC —— 下一代 JS 工具链',
        link: 'OxcLintFmt',
      },
      {
        text: 'TS ESLint 配置指南',
        link: 'EslintTs',
      },
      {
        text: 'Vue3+TS ESLint 配置指南',
        link: 'EslintVue3Ts',
      },
      {
        text: 'Windows 平铺管理器 GlazeWM',
        link: 'GlazeWMIntro',
      },
      {
        text: '关于Reasonix桌面端的使用体验报告',
        link: 'ReasonixGuide',
      },
      {
        text: '程序员友好的 Skills',
        link: 'MySkillOption',
      },
      {
        text: '排查Pi不能用xxx公益站的问题',
        link: 'FixPiNetwork',
      },
    ],
  },
}
