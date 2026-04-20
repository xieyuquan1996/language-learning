import { defineConfig } from 'vitepress'

export default defineConfig({
  lang: 'zh-CN',
  title: '用中文学外语',
  description: '中文里分得清的事，英文、法文里也分得清',
  cleanUrls: true,
  lastUpdated: true,
  srcExclude: ['**/README.md'],
  ignoreDeadLinks: 'localhostLinks',

  themeConfig: {
    nav: [
      { text: '首页', link: '/' },
      { text: '🇬🇧 英文', link: '/en/lesson-1' },
      { text: '🇫🇷 法文', link: '/fr/lesson-1' },
      { text: '关于', link: '/about' }
    ],

    sidebar: {
      '/fr/': [
        {
          text: '法文 · 基础（1–10）',
          collapsed: false,
          items: [
            { text: '1. 不 / 没', link: '/fr/lesson-1' },
            { text: '2. 了', link: '/fr/lesson-2' },
            { text: '3. 在', link: '/fr/lesson-3' },
            { text: '4. 会 / 要 / 想', link: '/fr/lesson-4' },
            { text: '5. 的', link: '/fr/lesson-5' },
            { text: '6. 过 / 曾经', link: '/fr/lesson-6' },
            { text: '7. 给', link: '/fr/lesson-7' },
            { text: '8. 把 / 被', link: '/fr/lesson-8' },
            { text: '9. 就 / 才', link: '/fr/lesson-9' },
            { text: '10. 有', link: '/fr/lesson-10' }
          ]
        },
        {
          text: '语气（11–25）',
          collapsed: true,
          items: [
            { text: '11. 还', link: '/fr/lesson-11' },
            { text: '12. 又 / 再', link: '/fr/lesson-12' },
            { text: '13. 让', link: '/fr/lesson-13' },
            { text: '14. 吗 / 呢', link: '/fr/lesson-14' },
            { text: '15. 很', link: '/fr/lesson-15' },
            { text: '16. 能 / 可以', link: '/fr/lesson-16' },
            { text: '17. 比', link: '/fr/lesson-17' },
            { text: '18. 从 / 离', link: '/fr/lesson-18' },
            { text: '19. 多', link: '/fr/lesson-19' },
            { text: '20. 差不多 / 差点', link: '/fr/lesson-20' },
            { text: '21. 到底', link: '/fr/lesson-21' },
            { text: '22. 如果', link: '/fr/lesson-22' },
            { text: '23. 虽然……但是', link: '/fr/lesson-23' },
            { text: '24. 因为……所以', link: '/fr/lesson-24' },
            { text: '25. 越……越', link: '/fr/lesson-25' }
          ]
        },
        {
          text: '转折（26–45）',
          collapsed: true,
          items: [
            { text: '26. 到底（再深入）', link: '/fr/lesson-26' },
            { text: '27. 连……都', link: '/fr/lesson-27' },
            { text: '28. 怎么', link: '/fr/lesson-28' },
            { text: '29. 要不', link: '/fr/lesson-29' },
            { text: '30. 算了 / 反正 / 反而', link: '/fr/lesson-30' },
            { text: '31. 有点 / 一点', link: '/fr/lesson-31' },
            { text: '32. 先', link: '/fr/lesson-32' },
            { text: '33. 顺便', link: '/fr/lesson-33' },
            { text: '34. 本来 / 原本', link: '/fr/lesson-34' },
            { text: '35. 其实', link: '/fr/lesson-35' },
            { text: '36. 明明', link: '/fr/lesson-36' },
            { text: '37. 不过 / 只是', link: '/fr/lesson-37' },
            { text: '38. 可能', link: '/fr/lesson-38' },
            { text: '39. 以为', link: '/fr/lesson-39' },
            { text: '40. 看上去 / 好像', link: '/fr/lesson-40' },
            { text: '41. 帮', link: '/fr/lesson-41' },
            { text: '42. 拿 / 取 / 接', link: '/fr/lesson-42' },
            { text: '43. 变', link: '/fr/lesson-43' },
            { text: '44. 都', link: '/fr/lesson-44' },
            { text: '45. 别 / 不要', link: '/fr/lesson-45' }
          ]
        },
        {
          text: '进阶（46–60）',
          collapsed: true,
          items: [
            { text: '46. 每', link: '/fr/lesson-46' },
            { text: '47. 快 / 快要', link: '/fr/lesson-47' },
            { text: '48. 对', link: '/fr/lesson-48' },
            { text: '49. 跟 / 和', link: '/fr/lesson-49' },
            { text: '50. 像', link: '/fr/lesson-50' },
            { text: '51. 如果（进阶）', link: '/fr/lesson-51' },
            { text: '52. 从来', link: '/fr/lesson-52' },
            { text: '53. 一直 / 总是', link: '/fr/lesson-53' },
            { text: '54. 说', link: '/fr/lesson-54' },
            { text: '55. 做', link: '/fr/lesson-55' },
            { text: '56. 去 / 来', link: '/fr/lesson-56' },
            { text: '57. 知道 / 认识', link: '/fr/lesson-57' },
            { text: '58. 花', link: '/fr/lesson-58' },
            { text: '59. 用', link: '/fr/lesson-59' },
            { text: '60. 看', link: '/fr/lesson-60' }
          ]
        },
        {
          text: '高阶（61–75）',
          collapsed: true,
          items: [
            { text: '61. 听', link: '/fr/lesson-61' },
            { text: '62. 觉得', link: '/fr/lesson-62' },
            { text: '63. 记得 / 忘', link: '/fr/lesson-63' },
            { text: '64. 为了 / 关于', link: '/fr/lesson-64' },
            { text: '65. 万一', link: '/fr/lesson-65' },
            { text: '66. 必须 / 应该', link: '/fr/lesson-66' },
            { text: '67. 以前 / 以后', link: '/fr/lesson-67' },
            { text: '68. 多亏', link: '/fr/lesson-68' },
            { text: '69. 挺 / 嘛 / 呗', link: '/fr/lesson-69' },
            { text: '70. 原来', link: '/fr/lesson-70' },
            { text: '71. 刚 / 刚才', link: '/fr/lesson-71' },
            { text: '72. 马上', link: '/fr/lesson-72' },
            { text: '73. 一会儿', link: '/fr/lesson-73' },
            { text: '74. 一下', link: '/fr/lesson-74' }
          ]
        }
      ],
      '/en/': [
        {
          text: '英文 · 基础（1–10）',
          collapsed: false,
          items: [
            { text: '1. 不 / 没', link: '/en/lesson-1' },
            { text: '2. 了', link: '/en/lesson-2' },
            { text: '3. 在', link: '/en/lesson-3' },
            { text: '4. 会 / 要 / 想', link: '/en/lesson-4' },
            { text: '5. 的', link: '/en/lesson-5' },
            { text: '6. 过 / 曾经', link: '/en/lesson-6' },
            { text: '7. 给', link: '/en/lesson-7' },
            { text: '8. 把 / 被', link: '/en/lesson-8' },
            { text: '9. 就', link: '/en/lesson-9' },
            { text: '10. 才', link: '/en/lesson-10' }
          ]
        },
        {
          text: '语气（11–25）',
          collapsed: true,
          items: [
            { text: '11. 还', link: '/en/lesson-11' },
            { text: '12. 又 / 再', link: '/en/lesson-12' },
            { text: '13. 让', link: '/en/lesson-13' },
            { text: '14. 到', link: '/en/lesson-14' },
            { text: '15. 着', link: '/en/lesson-15' },
            { text: '16. 有', link: '/en/lesson-16' },
            { text: '17. 吧', link: '/en/lesson-17' },
            { text: '18. 吗 / 呢', link: '/en/lesson-18' },
            { text: '19. 很', link: '/en/lesson-19' },
            { text: '20. 能 / 可以', link: '/en/lesson-20' },
            { text: '21. 比', link: '/en/lesson-21' },
            { text: '22. 从 / 离', link: '/en/lesson-22' },
            { text: '23. 一下', link: '/en/lesson-23' },
            { text: '24. 差不多 / 差点', link: '/en/lesson-24' },
            { text: '25. 多', link: '/en/lesson-25' }
          ]
        },
        {
          text: '转折（26–45）',
          collapsed: true,
          items: [
            { text: '26. 到底', link: '/en/lesson-26' },
            { text: '27. 连……都', link: '/en/lesson-27' },
            { text: '28. 怎么', link: '/en/lesson-28' },
            { text: '29. 要不', link: '/en/lesson-29' },
            { text: '30. 算了 / 反正 / 反而', link: '/en/lesson-30' },
            { text: '31. 有点 / 一点', link: '/en/lesson-31' },
            { text: '32. 先', link: '/en/lesson-32' },
            { text: '33. 顺便', link: '/en/lesson-33' },
            { text: '34. 本来 / 原本', link: '/en/lesson-34' },
            { text: '35. 其实', link: '/en/lesson-35' },
            { text: '36. 明明', link: '/en/lesson-36' },
            { text: '37. 不过 / 只是', link: '/en/lesson-37' },
            { text: '38. 可能', link: '/en/lesson-38' },
            { text: '39. 以为', link: '/en/lesson-39' },
            { text: '40. 看上去 / 好像', link: '/en/lesson-40' },
            { text: '41. 帮', link: '/en/lesson-41' },
            { text: '42. 拿 / 取 / 接', link: '/en/lesson-42' },
            { text: '43. 变', link: '/en/lesson-43' },
            { text: '44. 都', link: '/en/lesson-44' },
            { text: '45. 别 / 不要', link: '/en/lesson-45' }
          ]
        },
        {
          text: '进阶（46–70）',
          collapsed: true,
          items: [
            { text: '46. 每', link: '/en/lesson-46' },
            { text: '47. 快 / 快要', link: '/en/lesson-47' },
            { text: '48. 对', link: '/en/lesson-48' },
            { text: '49. 跟 / 和', link: '/en/lesson-49' },
            { text: '50. 像', link: '/en/lesson-50' },
            { text: '51. 如果', link: '/en/lesson-51' },
            { text: '52. 虽然……但是', link: '/en/lesson-52' },
            { text: '53. 因为……所以', link: '/en/lesson-53' },
            { text: '54. 从来', link: '/en/lesson-54' },
            { text: '55. 一直 / 总是', link: '/en/lesson-55' },
            { text: '56. 越……越', link: '/en/lesson-56' },
            { text: '57. 倒', link: '/en/lesson-57' },
            { text: '58. 简直', link: '/en/lesson-58' },
            { text: '59. 难道', link: '/en/lesson-59' },
            { text: '60. 大概', link: '/en/lesson-60' },
            { text: '61. 干脆', link: '/en/lesson-61' },
            { text: '62. 搞', link: '/en/lesson-62' },
            { text: '63. 趁', link: '/en/lesson-63' },
            { text: '64. 好', link: '/en/lesson-64' },
            { text: '65. 干嘛', link: '/en/lesson-65' },
            { text: '66. 说', link: '/en/lesson-66' },
            { text: '67. 做', link: '/en/lesson-67' },
            { text: '68. 去 / 来', link: '/en/lesson-68' },
            { text: '69. 知道 / 认识', link: '/en/lesson-69' },
            { text: '70. 花', link: '/en/lesson-70' }
          ]
        },
        {
          text: '高阶（71–95）',
          collapsed: true,
          items: [
            { text: '71. 用', link: '/en/lesson-71' },
            { text: '72. 看', link: '/en/lesson-72' },
            { text: '73. 听', link: '/en/lesson-73' },
            { text: '74. 觉得', link: '/en/lesson-74' },
            { text: '75. 记得 / 忘', link: '/en/lesson-75' },
            { text: '76. 以前 / 以后', link: '/en/lesson-76' },
            { text: '77. 为了', link: '/en/lesson-77' },
            { text: '78. 关于', link: '/en/lesson-78' },
            { text: '79. 万一', link: '/en/lesson-79' },
            { text: '80. 一会儿', link: '/en/lesson-80' },
            { text: '81. 往', link: '/en/lesson-81' },
            { text: '82. 替 / 代', link: '/en/lesson-82' },
            { text: '83. 除了', link: '/en/lesson-83' },
            { text: '84. 至于', link: '/en/lesson-84' },
            { text: '85. 必须 / 应该', link: '/en/lesson-85' },
            { text: '86. 打', link: '/en/lesson-86' },
            { text: '87. 开 / 关', link: '/en/lesson-87' },
            { text: '88. 上 / 下', link: '/en/lesson-88' },
            { text: '89. 终于', link: '/en/lesson-89' },
            { text: '90. 才（再战）', link: '/en/lesson-90' },
            { text: '91. 马上', link: '/en/lesson-91' },
            { text: '92. 顺手 / 随手', link: '/en/lesson-92' },
            { text: '93. 难怪 / 怪不得', link: '/en/lesson-93' },
            { text: '94. 居然 / 竟然', link: '/en/lesson-94' },
            { text: '95. 偏偏', link: '/en/lesson-95' },
            { text: '96. 然后 / 后来', link: '/en/lesson-96' },
            { text: '97. 不然', link: '/en/lesson-97' },
            { text: '98. 估计', link: '/en/lesson-98' },
            { text: '99. 怕 / 恐怕', link: '/en/lesson-99' },
            { text: '100. 起来', link: '/en/lesson-100' },
            { text: '101. 千万', link: '/en/lesson-101' },
            { text: '102. 几 / 哪', link: '/en/lesson-102' },
            { text: '103. 来不及 / 赶得上', link: '/en/lesson-103' },
            { text: '104. 难得', link: '/en/lesson-104' },
            { text: '105. 动不动', link: '/en/lesson-105' },
            { text: '106. 死了（累死了）', link: '/en/lesson-106' },
            { text: '107. 说不定', link: '/en/lesson-107' },
            { text: '108. 光', link: '/en/lesson-108' },
            { text: '109. 半天', link: '/en/lesson-109' },
            { text: '110. 好歹', link: '/en/lesson-110' },
            { text: '111. 凭什么', link: '/en/lesson-111' },
            { text: '112. 白（白跑）', link: '/en/lesson-112' },
            { text: '113. 同时', link: '/en/lesson-113' },
            { text: '114. 既然', link: '/en/lesson-114' },
            { text: '115. 总之', link: '/en/lesson-115' },
            { text: '116. 挺', link: '/en/lesson-116' },
            { text: '117. 嘛', link: '/en/lesson-117' },
            { text: '118. 呗', link: '/en/lesson-118' },
            { text: '119. 刚 / 刚才', link: '/en/lesson-119' },
            { text: '120. 多亏', link: '/en/lesson-120' },
            { text: '121. 毕竟', link: '/en/lesson-121' },
            { text: '122. 何必', link: '/en/lesson-122' },
            { text: '123. 据说 / 听说', link: '/en/lesson-123' },
            { text: '124. 看来', link: '/en/lesson-124' },
            { text: '125. 哪怕', link: '/en/lesson-125' },
            { text: '126. 嫌', link: '/en/lesson-126' },
            { text: '127. 念 / 背', link: '/en/lesson-127' },
            { text: '128. 省 / 省得', link: '/en/lesson-128' },
            { text: '129. 哄 / 骗', link: '/en/lesson-129' },
            { text: '130. 躲', link: '/en/lesson-130' },
            { text: '131. 算', link: '/en/lesson-131' },
            { text: '132. 原来', link: '/en/lesson-132' },
            { text: '133. 究竟 / 到底', link: '/en/lesson-133' },
            { text: '134. 非……不可', link: '/en/lesson-134' },
            { text: '135. 不是……就是', link: '/en/lesson-135' },
            { text: '136. 与其……不如', link: '/en/lesson-136' },
            { text: '137. 要么', link: '/en/lesson-137' },
            { text: '138. 趟 / 次', link: '/en/lesson-138' },
            { text: '139. 差', link: '/en/lesson-139' },
            { text: '140. 认', link: '/en/lesson-140' },
            { text: '141. 闹', link: '/en/lesson-141' },
            { text: '142. 犯', link: '/en/lesson-142' },
            { text: '143. 猜', link: '/en/lesson-143' },
            { text: '144. 合适', link: '/en/lesson-144' },
            { text: '145. 舍得 / 不舍得', link: '/en/lesson-145' },
            { text: '146. 不好意思', link: '/en/lesson-146' },
            { text: '147. 拜托', link: '/en/lesson-147' },
            { text: '148. 愣 / 发呆', link: '/en/lesson-148' },
            { text: '149. 谁叫 / 谁让', link: '/en/lesson-149' }
          ]
        }
      ]
    },

    outline: { level: [2, 3], label: '本页目录' },
    docFooter: { prev: '上一课', next: '下一课' },
    lastUpdatedText: '最近更新',
    returnToTopLabel: '回到顶部',
    darkModeSwitchLabel: '主题',
    sidebarMenuLabel: '目录',

    search: {
      provider: 'local',
      options: {
        translations: {
          button: { buttonText: '搜索', buttonAriaLabel: '搜索' },
          modal: {
            noResultsText: '没找到',
            resetButtonTitle: '清空',
            footer: { selectText: '选择', navigateText: '切换', closeText: '关闭' }
          }
        }
      }
    },

    socialLinks: []
  }
})
