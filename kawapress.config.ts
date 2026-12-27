import imageZoomPlugin from '@kawapress/plugin-image-zoom'
import { nagi } from 'kawapress/nagi'

const songs = [
  { text: '#1 陈奕迅《单车》', link: '/songs/1_bicycle' },
  { text: '#2 大贯妙子/坂本龙一《红蜻蜓》', link: '/songs/2_aka-tombo' },
  { text: '#3 五月天《你说那 C 和弦就是…》', link: '/songs/3_c-chord' },
  { text: '#4 周杰伦《Mojito》', link: '/songs/4_mojito' },
  { text: '#5 李宗盛《给自己的歌》', link: '/songs/5_jonathans-song' },
  { text: '#6 张国荣《春夏秋冬》', link: '/songs/6_4ji' },
  { text: '#7 陈奕迅《最佳损友》', link: '/songs/7_best-friend' },
  { text: '#8 莫文蔚《宝贝》', link: '/songs/8_darling' },
  { text: '#9 梁咏琪《原来爱情这么伤》', link: '/songs/9_so-love-hurts' },
  { text: '#10 陈奕迅《无条件》', link: '/songs/10_unconditional' },
  { text: '#11 许茹芸《我留下的一个生活》', link: '/songs/11_a-life-I-left-behind' },
]

export default nagi({
  title: 'GuitarPi',
  description: '今天开始学习一点和声知识吧！',
  srcDir: 'site',
  locales: {
    root: {
      label: '简体中文',
      lang: 'zh-CN',
    },
  },
  head: [
    // 兼容旧 Docsify 的 hash 路由链接，例如 /#/songs/1_bicycle -> /songs/1_bicycle
    ['script', {}, `(function(){if(location.hash.indexOf('#/')===0){var p=location.hash.slice(2).replace(/\\.md$/,'');location.replace('/'+p.replace(/^\\/+/, ''));}})()`],
    ['link', { rel: 'apple-touch-icon', sizes: '57x57', href: '/_media/guitarpi.cn/apple-icon-57x57.png' }],
    ['link', { rel: 'apple-touch-icon', sizes: '60x60', href: '/_media/guitarpi.cn/apple-icon-60x60.png' }],
    ['link', { rel: 'apple-touch-icon', sizes: '72x72', href: '/_media/guitarpi.cn/apple-icon-72x72.png' }],
    ['link', { rel: 'apple-touch-icon', sizes: '76x76', href: '/_media/guitarpi.cn/apple-icon-76x76.png' }],
    ['link', { rel: 'apple-touch-icon', sizes: '114x114', href: '/_media/guitarpi.cn/apple-icon-114x114.png' }],
    ['link', { rel: 'apple-touch-icon', sizes: '120x120', href: '/_media/guitarpi.cn/apple-icon-120x120.png' }],
    ['link', { rel: 'apple-touch-icon', sizes: '144x144', href: '/_media/guitarpi.cn/apple-icon-144x144.png' }],
    ['link', { rel: 'apple-touch-icon', sizes: '152x152', href: '/_media/guitarpi.cn/apple-icon-152x152.png' }],
    ['link', { rel: 'apple-touch-icon', sizes: '180x180', href: '/_media/guitarpi.cn/apple-icon-180x180.png' }],
    ['link', { rel: 'icon', type: 'image/png', sizes: '192x192', href: '/_media/guitarpi.cn/android-icon-192x192.png' }],
    ['link', { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/_media/guitarpi.cn/favicon-32x32.png' }],
    ['link', { rel: 'icon', type: 'image/png', sizes: '96x96', href: '/_media/guitarpi.cn/favicon-96x96.png' }],
    ['link', { rel: 'icon', type: 'image/png', sizes: '16x16', href: '/_media/guitarpi.cn/favicon-16x16.png' }],
    ['link', { rel: 'manifest', href: '/_media/guitarpi.cn/manifest.json' }],
    ['meta', { name: 'msapplication-TileColor', content: '#ffffff' }],
    ['meta', { name: 'msapplication-TileImage', content: '/_media/guitarpi.cn/ms-icon-144x144.png' }],
    ['meta', { name: 'theme-color', content: '#ffffff' }],
  ],
  sitemap: {
    hostname: 'https://guitarpi.cn',
  },
  themeConfig: {
    logo: '/_media/amber.png',
    appearance: 'auto',
    nav: [
      { text: '首页', link: '/' },
      { text: '写在前面', link: '/README', activeMatch: '/README' },
      { text: '自主学习', link: '/self-learning', activeMatch: '/self-learning' },
    ],
    sidebar: [
      {
        text: '📍 写在前面',
        items: [
          { text: '大家好，我是弹吉他的派', link: '/README' },
          { text: '自主学习', link: '/self-learning' },
        ],
      },
      {
        text: '📅 视频目录',
        items: songs,
      },
    ],
    footer: {
      license: 'Guitar Pi © 2020–2026',
      since: 2020,
    },
    socialLinks: [
      {
        icon: 'github',
        link: 'https://github.com/zengxingfu/guitarpi',
        ariaLabel: 'GitHub',
      },
    ],
  },
  plugins: [
    imageZoomPlugin(),
  ],
})
