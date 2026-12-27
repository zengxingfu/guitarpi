import analyticsPlugin from '@kawapress/plugin-analytics'
import commentsPlugin from '@kawapress/plugin-comments'
import imageZoomPlugin from '@kawapress/plugin-image-zoom'
import lastUpdatedPlugin from '@kawapress/plugin-last-updated'
import { nagi } from 'kawapress/nagi'

export default nagi({
  title: 'GuitarPi',
  description: '今天开始学习一点和声知识吧！',
  srcDir: 'docs',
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
    lastUpdatedPlugin({
      editLink: {
        pattern: 'https://github.com/zengxingfu/guitarpi/edit/master/:path',
        text: '在 GitHub 上编辑此页',
      },
    }),
    commentsPlugin({
      giscus: {
        repo: 'zengxingfu/guitarpi',
        repoId: 'MDEwOlJlcG9zaXRvcnkyNTU0Mjc5MTk=',
        category: 'General',
        categoryId: 'DIC_kwDODzmFT84DOf9K',
      },
    }),
    analyticsPlugin({
      cloudflare: {
        token: 'e987f5c714884deda1b25c4678b30ce3',
      },
    }),
  ],
})
