/* ===========================================================
   华夏雅韵 · 网页按钮「点击详情」提示脚本
   用法：任意元素加 data-detail="键名"，点击即弹出详情面板。
   面板内容包含：元素功能、跳转画面、对应的 HTML 代码位置。
   =========================================================== */

(function () {
    "use strict";

    /* ---------- 详情数据：键名对应页面元素的 data-detail ---------- */
    var DETAILS = {

        /* ============ 首页 index.html ============ */
        "nav": {
            cat: "导航按钮 · 页面跳转",
            title: "顶部导航栏",
            page: "index.html / 所有页面",
            loc: "第 23–31 行 · <nav class=\"main-nav\"> 内的 <ul>",
            desc: "导航栏是网站的「目录」，点击任一链接即跳转到对应页面，实现多页面之间的串联。当前页面会高亮显示，让访问者清楚自己所在位置。",
            action: "点击「传统节日」→ 跳转到 festivals.html 页面顶部；点击「古典诗词」→ poetry.html；点击「非遗文化」→ heritage.html；点击「关于我们」→ about.html。当前页面链接由 JS 自动加上 .active 高亮样式。",
            code: '<ul>\n  <li><a href="index.html">首页</a></li>\n  <li><a href="festivals.html">传统节日</a></li>\n  <li><a href="poetry.html">古典诗词</a></li>\n  <li><a href="heritage.html">非遗文化</a></li>\n  <li><a href="about.html">关于我们</a></li>\n</ul>'
        },
        "logo": {
            cat: "导航按钮 · 返回首页",
            title: "品牌 Logo（华字印章）",
            page: "index.html / 所有页面",
            loc: "第 15–21 行 · <a class=\"logo\">",
            desc: "Logo 由朱红印章「华」字与站名组成，既是品牌标识，也是返回首页的快捷入口。",
            action: "点击 Logo → 跳转回 index.html 首页，方便用户从任意子页面一键回家。",
            code: '<a href="index.html" class="logo">\n  <span class="seal">华</span>\n  <span class="logo-text">\n    <strong>华夏雅韵</strong>\n    <small>中国传统文化网</small>\n  </span>\n</a>'
        },
        "btn-explore": {
            cat: "首页按钮 · 页内锚点跳转",
            title: "「开始探索」按钮",
            page: "index.html",
            loc: "第 45 行 · <a class=\"btn btn-primary\">",
            desc: "首页横幅的主行动按钮，采用朱红填充样式，引导访客向下浏览三大栏目。它使用锚点链接，实现同一页面内的平滑滚动。",
            action: "点击后 → 页面滚动到 id=\"columns\" 的栏目导览区，展示传统节日、古典诗词、非遗文化三张卡片。",
            code: '<!-- 按钮 -->\n<a href="#columns" class="btn btn-primary">开始探索 →</a>\n\n<!-- 跳转目标 -->\n<section class="section" id="columns"> … </section>'
        },
        "btn-demo": {
            cat: "首页按钮 · 跨页锚点跳转",
            title: "「观看作品演示」按钮",
            page: "index.html",
            loc: "第 46 行 · <a class=\"btn btn-ghost\">",
            desc: "幽灵按钮（描边样式），作为次要行动入口，引导访客观看项目演示视频。它跨越页面并定位到具体区块。",
            action: "点击后 → 跳转到 about.html 页面，并自动定位到 id=\"demo\" 的演示视频区，直接播放 20 秒项目演示。",
            code: '<a href="about.html#demo" class="btn btn-ghost">观看作品演示</a>\n\n<!-- about.html 中的目标 -->\n<section class="section" id="demo"> … </section>'
        },
        "card-festival": {
            cat: "栏目卡片 · 整卡可点",
            title: "节日栏目卡片",
            page: "index.html",
            loc: "第 59–66 行 · <article class=\"card\">",
            desc: "首页三大栏目卡片之一，使用 CSS Grid 网格排列。卡片内包含栏目配图、标题、简介与标签，鼠标悬停时图片放大、卡片上浮。",
            action: "点击卡片 → 弹出本详情窗，介绍栏目内容；卡片区域由 data-detail 属性绑定交互。实际栏目入口主要通过顶部导航进入 festivals.html。",
            code: '<article class="card reveal" data-detail="card-festival">\n  <img src="images/festival-spring.jpg" alt="春节红灯笼与舞龙场景">\n  <div class="card-body">\n    <h3><span>卷一</span>传统节日</h3>\n    <p>春节的喜庆、端午的龙舟…</p>\n    <span class="tag">节日科普 · 习俗解读</span>\n  </div>\n</article>'
        },
        "card-poetry": {
            cat: "栏目卡片 · 整卡可点",
            title: "诗词栏目卡片",
            page: "index.html",
            loc: "第 67–74 行 · <article class=\"card\">",
            desc: "首页三大栏目卡片之二，以李白月下独酌图配文，呈现古典诗词栏目意境。",
            action: "点击卡片 → 弹出本详情窗；完整诗词赏析在 poetry.html 中通过标签页切换展示。",
            code: '<article class="card reveal" data-detail="card-poetry">\n  <img src="images/poetry-libai.jpg" alt="李白月下独酌水墨画">\n  <div class="card-body">\n    <h3><span>卷二</span>古典诗词</h3>\n    <p>唐诗的开阔、宋词的婉约…</p>\n  </div>\n</article>'
        },
        "card-heritage": {
            cat: "栏目卡片 · 整卡可点",
            title: "非遗栏目卡片",
            page: "index.html",
            loc: "第 75–82 行 · <article class=\"card\">",
            desc: "首页三大栏目卡片之三，以红色剪纸窗花配图，展示非遗文化栏目。",
            action: "点击卡片 → 弹出本详情窗；非遗项目完整展示与图片画廊在 heritage.html 中。",
            code: '<article class="card reveal" data-detail="card-heritage">\n  <img src="images/heritage-papercut.jpg" alt="中国传统红色剪纸窗花">\n  <div class="card-body">\n    <h3><span>卷三</span>非遗文化</h3>\n    <p>一把剪刀、一方戏台、一只青花瓷…</p>\n  </div>\n</article>'
        },
        "split-courtyard": {
            cat: "图文展示 · 图片点击",
            title: "庭院图文展示区",
            page: "index.html",
            loc: "第 91–94 行 · <figure class=\"split-img\">",
            desc: "图文分栏布局的左半部分，采用浮动与弹性布局混排。图片配有 figcaption 说明文字，体现东方建筑美学。",
            action: "点击图片 → 弹出本详情窗，了解传统庭院的建筑美学；下方按钮可跳转 heritage.html 深入了解非遗文化。",
            code: '<figure class="split-img reveal" data-detail="split-courtyard">\n  <img src="images/about-courtyard.jpg" alt="中国传统庭院建筑与红灯笼">\n  <figcaption>传统庭院 · 朱檐灯影</figcaption>\n</figure>'
        },
        "btn-heritage": {
            cat: "首页按钮 · 跨页跳转",
            title: "「了解非遗文化」按钮",
            page: "index.html",
            loc: "第 100 行 · <a class=\"btn btn-primary\">",
            desc: "位于图文展示区末尾的行动按钮，承接庭院建筑话题，引导访客进入非遗文化栏目。",
            action: "点击后 → 跳转到 heritage.html 页面，查看剪纸、京剧脸谱、青花瓷三项非遗。",
            code: '<a href="heritage.html" class="btn btn-primary">了解非遗文化 →</a>'
        },
        "btn-music": {
            cat: "交互按钮 · JS 控制",
            title: "「聆听古韵」按钮",
            page: "index.html",
            loc: "第 120 行 · <button id=\"musicToggle\">",
            desc: "背景音乐控制按钮。与页面底部的 <audio> 元素配合，通过原生 JavaScript 控制播放与暂停，按钮文字随状态切换。这是「JS 操作 DOM」的典型示例。",
            action: "点击后 → 播放 24 秒五声音阶原创古风音乐，按钮文字变为「⏸ 暂停古韵」；再次点击暂停。音乐循环播放，不影响页面其他操作。",
            code: '<!-- HTML -->\n<button id="musicToggle">▶ 聆听古韵</button>\n<audio id="bgAudio" controls loop>\n  <source src="audio/guqin-background.wav" type="audio/wav">\n</audio>\n\n<!-- JavaScript -->\nmusicBtn.addEventListener("click", function () {\n  if (audio.paused) { audio.play(); }\n  else { audio.pause(); }\n});'
        },
        "media-video": {
            cat: "媒体元素 · 视频嵌入",
            title: "作品演示视频",
            page: "index.html / about.html",
            loc: "index.html 第 133–136 行 · <video>",
            desc: "使用 HTML5 <video> 标签嵌入的 20 秒项目演示视频，采用 H.264 编码压缩至 286KB，设置 poster 封面图与 preload 预加载策略。",
            action: "点击播放按钮 → 在页面内直接播放演示视频，展示网站设计思路与成果；无需跳转外部平台。",
            code: '<video controls poster="video/preview-poster.jpg" preload="metadata">\n  <source src="video/site-preview.mp4" type="video/mp4">\n  您的浏览器不支持视频播放，请下载后观看。\n</video>'
        },
        "backtop": {
            cat: "交互按钮 · JS 控制",
            title: "「回到顶部」悬浮按钮",
            page: "所有页面",
            loc: "各页面末尾 · <button id=\"backTop\">",
            desc: "固定在右下角的悬浮按钮。滚动超过 420 像素时由 JS 添加 .show 类淡入显示，点击后平滑滚动回页面顶部。",
            action: "点击后 → 页面以平滑动画滚动到顶部；未滚动时按钮自动隐藏，不遮挡内容。",
            code: '<!-- HTML -->\n<button id="backTop" title="回到顶部">↑</button>\n\n<!-- JavaScript -->\nwindow.addEventListener("scroll", function () {\n  backTop.classList.toggle("show", window.scrollY > 420);\n});\nbackTop.addEventListener("click", function () {\n  window.scrollTo({ top: 0, behavior: "smooth" });\n});'
        },
        "crumb": {
            cat: "导航链接 · 面包屑",
            title: "面包屑导航",
            page: "所有子页面",
            loc: "子页面第 36 行 · <p class=\"crumb\">",
            desc: "面包屑导航显示当前页面在网站层级中的位置，并提供返回首页的快捷链接。",
            action: "点击「首页」→ 跳转回 index.html，形成清晰的页面层级路径。",
            code: '<p class="crumb"><a href="index.html">首页</a> / 传统节日</p>'
        },

        /* ============ 传统节日页 festivals.html ============ */
        "table-festivals": {
            cat: "表格元素 · 数据展示",
            title: "节日一览表",
            page: "festivals.html",
            loc: "第 49–90 行 · <table class=\"data-table\">",
            desc: "用表格技术点系统呈现五大传统节日的时间、习俗与文化寓意。包含 thead 表头与 tbody 数据行，结构清晰，便于对比阅读。",
            action: "本元素为静态数据展示，无跳转；响应式样式保证在手机上也可横向浏览。",
            code: '<table class="data-table">\n  <thead>\n    <tr><th>节日</th><th>时间（农历）</th><th>主要习俗</th><th>文化寓意</th></tr>\n  </thead>\n  <tbody>\n    <tr><td>春节</td><td>正月初一</td><td>贴春联、守岁…</td><td>辞旧迎新，阖家团圆</td></tr>\n    …\n  </tbody>\n</table>'
        },
        "fest-spring": {
            cat: "节日卡片 · 详情展示",
            title: "春节 · 万象更新",
            page: "festivals.html",
            loc: "第 102–114 行 · <article class=\"card\">",
            desc: "三大重点节日卡片之一，含春节配图、简介与无序列表习俗要点，通过卡片网格整齐排列。",
            action: "点击卡片 → 弹出本详情窗，查看春节的习俗与文化寓意详解。",
            code: '<article class="card reveal" data-detail="fest-spring">\n  <img src="images/festival-spring.jpg" alt="春节红灯笼与舞龙">\n  <div class="card-body">\n    <h3><span>壹</span>春节 · 万象更新</h3>\n    <p>春节是中华民族最隆重的传统节日…</p>\n    <ul class="custom-list">\n      <li>年味从腊月二十三的祭灶开始</li>\n    </ul>\n  </div>\n</article>'
        },
        "fest-dragon": {
            cat: "节日卡片 · 详情展示",
            title: "端午 · 龙舟竞渡",
            page: "festivals.html",
            loc: "第 115–127 行 · <article class=\"card\">",
            desc: "端午节卡片，展现龙舟竞渡与粽子文化，列表说明粽子、龙舟、艾草的象征意义。",
            action: "点击卡片 → 弹出本详情窗，查看端午节溯源与习俗详解。",
            code: '<article class="card reveal" data-detail="fest-dragon">\n  <img src="images/festival-dragon.jpg" alt="端午节龙舟竞渡与粽子">\n  <div class="card-body">\n    <h3><span>贰</span>端午 · 龙舟竞渡</h3>\n    <p>端午源于对屈原的追思…</p>\n  </div>\n</article>'
        },
        "fest-midautumn": {
            cat: "节日卡片 · 详情展示",
            title: "中秋 · 月圆人圆",
            page: "festivals.html",
            loc: "第 128–140 行 · <article class=\"card\">",
            desc: "中秋节卡片，以圆月与月饼意象呈现团圆主题，引用「千里共婵娟」名句。",
            action: "点击卡片 → 弹出本详情窗，查看中秋节俗与诗意详解。",
            code: '<article class="card reveal" data-detail="fest-midautumn">\n  <img src="images/festival-midautumn.jpg" alt="中秋圆月与月饼">\n  <div class="card-body">\n    <h3><span>叁</span>中秋 · 月圆人圆</h3>\n    <p>中秋以月之圆兆人之团圆…</p>\n  </div>\n</article>'
        },
        "btn-poetry": {
            cat: "跨页按钮 · 栏目串联",
            title: "「品读节日诗词」按钮",
            page: "festivals.html",
            loc: "第 154 行 · <a class=\"btn btn-primary\">",
            desc: "节日页末尾的栏目串联按钮，把「节日」与「诗词」两个主题自然衔接。",
            action: "点击后 → 跳转到 poetry.html，浏览诗词里的节日主题卡片。",
            code: '<a href="poetry.html" class="btn btn-primary">品读节日诗词 →</a>'
        },

        /* ============ 古典诗词页 poetry.html ============ */
        "tabs": {
            cat: "标签页 · JS 交互",
            title: "诗词切换标签",
            page: "poetry.html",
            loc: "第 51–55 行 · <button class=\"tab-btn\">",
            desc: "三个诗词标签组成标签页组件。每个按钮的 data-panel 属性对应一个内容面板的 id，JS 监听点击后切换 .active 类，实现无刷新内容切换。这是本网站的核心交互技术点之一。",
            action: "点击「杜甫 · 春望」→ 隐藏李白面板，显示 id=\"poem2\" 的面板并高亮当前标签；点击其他标签同理。",
            code: '<!-- HTML -->\n<button class="tab-btn active" data-panel="poem1">李白 · 静夜思</button>\n<button class="tab-btn" data-panel="poem2">杜甫 · 春望</button>\n<button class="tab-btn" data-panel="poem3">苏轼 · 水调歌头</button>\n\n<!-- JS：根据 data-panel 找到对应面板并显示 -->\nvar panel = document.getElementById(btn.dataset.panel);\npanel.classList.add("active");'
        },
        "poem1": {
            cat: "诗词内容 · 标签面板",
            title: "李白《静夜思》",
            page: "poetry.html",
            loc: "第 58–71 行 · <div class=\"tab-panel\" id=\"poem1\">",
            desc: "首个诗词面板，含配图、标题、作者、诗句与赏析文字。默认带 .active 类显示。",
            action: "点击标签「李白 · 静夜思」→ 该面板显示；由 JS 切换 .active 类控制显隐。",
            code: '<div class="tab-panel active" id="poem1">\n  <div class="poem-box">\n    <img src="images/poetry-libai.jpg" alt="李白月下独酌水墨画">\n    <div class="poem-text">\n      <h3>静夜思</h3>\n      <p class="author">〔唐〕李白</p>\n      <div class="poem-lines">床前明月光，疑是地上霜…</div>\n    </div>\n  </div>\n</div>'
        },
        "poem2": {
            cat: "诗词内容 · 标签面板",
            title: "杜甫《春望》",
            page: "poetry.html",
            loc: "第 74–89 行 · <div class=\"tab-panel\" id=\"poem2\">",
            desc: "第二个诗词面板，展现忧国伤时的家国情怀，默认隐藏，由标签点击触发显示。",
            action: "点击标签「杜甫 · 春望」→ 该面板显示，其余面板隐藏。",
            code: '<div class="tab-panel" id="poem2">\n  <div class="poem-box">\n    <img src="images/poetry-landscape.jpg" alt="水墨山水与亭台">\n    <div class="poem-text">\n      <h3>春望</h3>\n      <p class="author">〔唐〕杜甫</p>\n      <div class="poem-lines">国破山河在，城春草木深…</div>\n    </div>\n  </div>\n</div>'
        },
        "poem3": {
            cat: "诗词内容 · 标签面板",
            title: "苏轼《水调歌头》",
            page: "poetry.html",
            loc: "第 92–105 行 · <div class=\"tab-panel\" id=\"poem3\">",
            desc: "第三个诗词面板，以中秋明月为背景，呈现豁达祝愿的意境。",
            action: "点击标签「苏轼 · 水调歌头」→ 该面板显示，其余面板隐藏。",
            code: '<div class="tab-panel" id="poem3">\n  <div class="poem-box">\n    <img src="images/festival-midautumn.jpg" alt="中秋圆月与月饼">\n    <div class="poem-text">\n      <h3>水调歌头 · 明月几时有（节选）</h3>\n      <p class="author">〔宋〕苏轼</p>\n    </div>\n  </div>\n</div>'
        },
        "step-poem": {
            cat: "有序列表 · 方法讲解",
            title: "四步读懂一首诗词",
            page: "poetry.html",
            loc: "第 120–125 行 · <ol class=\"step-list\">",
            desc: "使用有序列表 ol 呈现鉴赏方法，序号天然表达步骤先后关系，是语义化标签的正确用法。",
            action: "本元素为静态方法讲解，无跳转；配合左侧水墨配图形成图文分栏。",
            code: '<ol class="step-list">\n  <li><strong>知人论世：</strong>了解作者生平与时代背景…</li>\n  <li><strong>诵读涵泳：</strong>反复朗读，感受平仄节奏…</li>\n  <li><strong>品味意象：</strong>月、柳、雁、菊…</li>\n  <li><strong>体悟情感：</strong>把个人感受融入诗境…</li>\n</ol>'
        },

        /* ============ 非遗页 heritage.html ============ */
        "heritage-papercut": {
            cat: "非遗卡片 · 详情展示",
            title: "中国剪纸",
            page: "heritage.html",
            loc: "第 50–57 行 · <article class=\"card\">",
            desc: "非遗首项，介绍剪纸艺术的历史与民俗功能，标注「国家级非遗 · 民间美术」标签。",
            action: "点击卡片 → 弹出本详情窗；下方画廊中的剪纸图片可点击放大欣赏细节。",
            code: '<article class="card reveal" data-detail="heritage-papercut">\n  <img src="images/heritage-papercut.jpg" alt="红色剪纸窗花">\n  <div class="card-body">\n    <h3><span>壹</span>中国剪纸</h3>\n    <p>一把剪刀、一张红纸…</p>\n    <span class="tag">国家级非遗 · 民间美术</span>\n  </div>\n</article>'
        },
        "heritage-opera": {
            cat: "非遗卡片 · 详情展示",
            title: "京剧脸谱",
            page: "heritage.html",
            loc: "第 58–65 行 · <article class=\"card\">",
            desc: "非遗第二项，解读脸谱色彩与人物性格的对应关系，展现传统戏剧的综合艺术魅力。",
            action: "点击卡片 → 弹出本详情窗。",
            code: '<article class="card reveal" data-detail="heritage-opera">\n  <img src="images/heritage-opera.jpg" alt="京剧脸谱">\n  <div class="card-body">\n    <h3><span>贰</span>京剧脸谱</h3>\n    <p>红忠白奸、黑刚黄暴…</p>\n  </div>\n</article>'
        },
        "heritage-porcelain": {
            cat: "非遗卡片 · 详情展示",
            title: "青花瓷",
            page: "heritage.html",
            loc: "第 66–73 行 · <article class=\"card\">",
            desc: "非遗第三项，以景德镇窑火与青花釉色讲述东方美学的世界传播。",
            action: "点击卡片 → 弹出本详情窗。",
            code: '<article class="card reveal" data-detail="heritage-porcelain">\n  <img src="images/heritage-porcelain.jpg" alt="青花瓷瓶">\n  <div class="card-body">\n    <h3><span>叁</span>青花瓷</h3>\n    <p>白地蓝花，浓淡相宜…</p>\n  </div>\n</article>'
        },
        "gallery": {
            cat: "图片画廊 · 点击放大",
            title: "非遗画廊",
            page: "heritage.html",
            loc: "第 85–110 行 · <div class=\"gallery\"> 内的 <figure>",
            desc: "六宫格图片画廊，点击图片后由 JS 读取图片 src 填入全屏弹窗，实现放大预览，按 Esc 或点击遮罩关闭。这是 DOM 操作与事件监听的综合示例。",
            action: "点击任一图片 → 全屏显示大图；点击右上角 × 或按 Esc 关闭弹窗。",
            code: '<!-- HTML -->\n<div class="gallery">\n  <figure><img src="images/heritage-opera.jpg" alt="京剧脸谱细节">…</figure>\n  …\n</div>\n<div class="modal" id="imageModal">\n  <button class="modal-close" id="modalClose">×</button>\n  <img id="modalImage" src="" alt="">\n</div>\n\n<!-- JS -->\nmodalImg.src = img.src;\nmodal.classList.add("open");'
        },
        "btn-discuss": {
            cat: "跨页按钮 · 锚点跳转",
            title: "「参与文化讨论」按钮",
            page: "heritage.html",
            loc: "第 128 行 · <a class=\"btn btn-primary\">",
            desc: "非遗页末尾按钮，引导用户前往留言表单参与讨论，实现从内容页到互动页的跳转。",
            action: "点击后 → 跳转至 about.html#message，直接定位到留言表单区域。",
            code: '<a href="about.html#message" class="btn btn-primary">参与文化讨论 →</a>'
        },

        /* ============ 关于页 about.html ============ */
        "design-cards": {
            cat: "设计思路卡片",
            title: "设计思路四要点",
            page: "about.html",
            loc: "第 68–91 行 · <div class=\"grid\"> 内的四张 <article class=\"card\">",
            desc: "从色彩体系、布局结构、交互体验、技术要点四个方面总结网站设计思路，展示作品背后的思考过程。",
            action: "点击卡片 → 弹出本详情窗，查看该设计维度的说明。",
            code: '<article class="card reveal" data-detail="design-cards">\n  <div class="card-body">\n    <h3><span>01</span>色彩体系</h3>\n    <p>以宣纸米色为底，朱红作点睛…</p>\n  </div>\n</article>'
        },
        "btn-ppt": {
            cat: "下载链接 · 外部资源",
            title: "项目汇报 PPT 下载",
            page: "about.html",
            loc: "第 125 行 · <a href=\"https://raw.githubusercontent.com/…\">",
            desc: "指向 GitHub raw 地址的 PPT 下载链接，避开 Pages 构建同步延迟，保证随时可下载。",
            action: "点击后 → 在新标签页打开 GitHub 上的 PPT 文件，可另存为本地 .pptx。",
            code: '<a href="https://raw.githubusercontent.com/elara988/web/main/huaxia-yayun-presentation.pptx"\n   target="_blank" rel="noopener">下载项目汇报 PPT（11 页）</a>'
        },
        "form-submit": {
            cat: "表单按钮 · JS 校验",
            title: "「提交留言」按钮",
            page: "about.html",
            loc: "第 162 行 · <button type=\"submit\" class=\"submit-btn\">",
            desc: "表单提交按钮。JS 拦截默认提交行为，依次校验称呼、邮箱格式、留言长度（至少 5 字），校验通过后显示成功提示。这是表单交互与正则表达式的综合应用。",
            action: "点击后 → 若信息填写完整且合法，页面显示「留言已收到」绿色提示并清空表单；若填写不完整，显示对应的错误提示文字。演示页面不实际发送数据。",
            code: '<!-- HTML -->\n<button type="submit" class="submit-btn">提交留言</button>\n<p class="form-msg" id="formMsg"></p>\n\n<!-- JS -->\nform.addEventListener("submit", function (e) {\n  e.preventDefault();\n  var emailOk = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email);\n  if (!emailOk) { msg.textContent = "请填写有效的邮箱地址。"; return; }\n  msg.textContent = "留言已收到，感谢您的关注！";\n  form.reset();\n});'
        },
        "form-card": {
            cat: "表单控件 · 综合应用",
            title: "留言表单",
            page: "about.html",
            loc: "第 138–164 行 · <form class=\"form-card\" id=\"messageForm\">",
            desc: "综合使用 input[type=text]、input[type=email]、select 下拉框、textarea 文本域与提交按钮，配合 label 标签提升无障碍访问体验。",
            action: "填写信息后点击「提交留言」→ 由 JS 校验并给出反馈；本元素区域点击可查看表单结构说明。",
            code: '<form class="form-card" id="messageForm" novalidate>\n  <input type="text" id="name" name="name" placeholder="请输入姓名或昵称">\n  <input type="email" id="email" name="email" placeholder="例如：hello@example.com">\n  <select id="interest" name="interest">\n    <option value="festivals">传统节日</option>\n  </select>\n  <textarea id="content" name="content"></textarea>\n  <button type="submit" class="submit-btn">提交留言</button>\n</form>'
        }
    };

    /* ---------- 代码高亮：转义 + 着色 ---------- */
    function escapeHtml(s) {
        return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    }
    function highlight(code) {
        var s = escapeHtml(code);
        // 注释
        s = s.replace(/(&lt;!--[\s\S]*?--&gt;|\/\/[^\n]*)/g, '<span class="cm">$1</span>');
        // 标签
        s = s.replace(/(&lt;\/?)([a-zA-Z][\w-]*)/g, '$1<span class="tg">$2</span>');
        // 属性名
        s = s.replace(/([a-zA-Z-]+)(?==)/g, '<span class="at">$1</span>');
        return s;
    }

    /* ---------- 创建详情面板 DOM ---------- */
    var overlay = document.createElement("div");
    overlay.className = "detail-overlay";
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-label", "元素详细说明");
    overlay.innerHTML =
        '<div class="detail-panel">' +
        '  <button class="detail-close" aria-label="关闭">×</button>' +
        '  <div class="detail-head">' +
        '    <span class="detail-cat"></span>' +
        '    <h3></h3>' +
        '    <p class="detail-loc">所在文件：<strong class="d-page"></strong> ｜ <span class="d-loc"></span></p>' +
        '  </div>' +
        '  <div class="detail-body">' +
        '    <img class="detail-img" src="" alt="" style="display:none">' +
        '    <div class="detail-desc"><p class="d-desc"></p></div>' +
        '    <div class="detail-block">' +
        '      <div class="detail-label">点击后的画面 / 跳转行为</div>' +
        '      <div class="detail-action d-action"></div>' +
        '    </div>' +
        '    <div class="detail-block">' +
        '      <div class="detail-label">对应的 HTML 代码位置</div>' +
        '      <pre class="detail-code d-code"></pre>' +
        '    </div>' +
        '    <p class="detail-tip">提示：点击空白处或按 Esc 可关闭本窗口</p>' +
        '  </div>' +
        '</div>';
    document.body.appendChild(overlay);

    var panel = overlay.querySelector(".detail-panel");
    var closeBtn = overlay.querySelector(".detail-close");

    /* ---------- 填充并打开面板 ---------- */
    function openDetail(key, trigger) {
        var d = DETAILS[key];
        if (!d) return;

        overlay.querySelector(".detail-cat").textContent = d.cat || "网页元素";
        overlay.querySelector(".detail-head h3").textContent = d.title || key;
        overlay.querySelector(".d-page").textContent = d.page || "index.html";
        overlay.querySelector(".d-loc").textContent = d.loc || "—";
        overlay.querySelector(".d-desc").textContent = d.desc || "";
        overlay.querySelector(".d-action").innerHTML = escapeHtml(d.action || "无跳转行为");
        overlay.querySelector(".d-code").innerHTML = highlight(d.code || "<!-- 暂无代码 -->");

        var img = overlay.querySelector(".detail-img");
        var imgSrc = d.img || (trigger && trigger.querySelector && trigger.querySelector("img")
            ? trigger.querySelector("img").getAttribute("src") : "");
        if (imgSrc) {
            img.src = imgSrc;
            img.alt = d.title || "";
            img.style.display = "block";
        } else {
            img.style.display = "none";
        }

        overlay.classList.add("open");
        document.body.style.overflow = "hidden";
        panel.scrollTop = 0;
    }

    function closeDetail() {
        overlay.classList.remove("open");
        document.body.style.overflow = "";
    }

    closeBtn.addEventListener("click", closeDetail);
    overlay.addEventListener("click", function (e) {
        if (e.target === overlay) closeDetail();
    });
    document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && overlay.classList.contains("open")) closeDetail();
    });

    /* ---------- 为所有带 data-detail 的元素绑定点击 ---------- */
    document.querySelectorAll("[data-detail]").forEach(function (el) {
        // 图片画廊已有放大交互，避免冲突
        if (el.closest(".gallery")) return;
        el.addEventListener("click", function (e) {
            // 链接类元素保留原始跳转，不拦截
            if (el.tagName === "A" && el.getAttribute("href") &&
                el.getAttribute("href").charAt(0) !== "#" && !el.hasAttribute("data-detail-force")) {
                return;
            }
            e.preventDefault();
            openDetail(el.getAttribute("data-detail"), el);
        });
    });

    /* ---------- 暴露全局方法，便于手动调用 ---------- */
    window.showDetail = openDetail;
})();
