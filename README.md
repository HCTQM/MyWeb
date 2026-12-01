# QT'S CINEMA · 昆汀电影宇宙

一个介绍电影导演 **昆汀·塔伦蒂诺（Quentin Tarantino）** 的多页面个人网站，
《新生实践课》网页设计作业。

在线访问：<https://hctqm.github.io/MyWeb/>

## 站点结构

```
MyWeb/
├── index.html          主页（入口 + 导览）
├── image/              图片资源（14 个文件）
│   ├── portrait-hero.jpg / portrait-bw.jpg
│   ├── poster-01.jpg … poster-10.jpg
│   ├── onset-camera.jpg / onset-directing.jpg
│   └── favicon.svg
└── web/                网页文件
    ├── films.html      作品年表（十部长片）
    ├── style.html      导演风格（六种手法 / 六处细节 / 八首歌）
    ├── quotes.html     经典台词（中英对照，可按影片筛选）
    ├── about.html      生平履历（人物年表 / 师承 / 观看建议）
    ├── gallery.html    影像图集（海报栅格 + 灯箱）
    ├── style.css       全站样式表
    └── main.js         全站交互脚本（原生 JavaScript）
```

## 技术说明

- HTML5 + CSS3 + 原生 JavaScript（ES5 语法），无任何框架、无 CDN 外链；
- 全部链接使用**相对路径**，整套目录可直接复制到任意位置或服务器运行；
- 响应式布局：≤1000px 与 ≤720px 两档断点，移动端导航折叠为汉堡菜单；
- 交互：滚动进度条、入场动画（IntersectionObserver）、台词筛选、图片灯箱、返回顶部；
- 无障碍：语义化标签、`alt`、`aria-label`/`aria-current`、键盘焦点管理、
  支持 `prefers-reduced-motion`。

## 版权说明

本站为非商业的课程作业，影片海报与人物照片均来自公开网络，
版权归原版权方所有，仅用于学习与展示。
