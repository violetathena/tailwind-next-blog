interface Project {
  title: string
  description: string
  href?: string
  imgSrc?: string
}

const projectsData: Project[] = [
  {
    title: 'Wordle',
    description: `Wordle is a web-based word game developed by html, css and javascript. The game was original created by Josh Wardle.`,
    imgSrc: '/static/images/wordle.png',
    href: 'https://violetathena.github.io/',
  },
  {
    title: 'Thin OS 9',
    description: `This is the most recent work in my last company, check out the youtube video.
    这是我最近一家公司的产品，面向海外客户，请观看youtube视频介绍。`,
    imgSrc: '/static/images/thinos.png',
    href: 'https://www.youtube.com/watch?v=xa2EfmIwnFc&t=450s&pp=ygUGdGhpbm9z',
  },
]

export default projectsData
