'use client'
import React from 'react'
import Typed from 'typed.js'
import Link from 'next/link'

const Greetings = () => {
  // Create reference to store the DOM element containing the animation
  const el = React.useRef(null)
  // Create reference to store the Typed instance itself
  const typed = React.useRef<Typed | null>(null)

  React.useEffect(() => {
    const options = {
      strings: [
        'I like to learn english.',
        'I like drawing.',
        'I do Crossfit.',
        'I do Muay Thai.🥊',
        'I play Switch games.',
        '...',
      ],
      typeSpeed: 50,
      backSpeed: 50,
      loop: true,
    }

    // elRef refers to the <span> rendered below
    typed.current = new Typed(el.current, options)

    return () => {
      // Make sure to destroy Typed instance during cleanup
      // to prevent memory leaks
      typed.current?.destroy()
    }
  }, [])

  return (
    <div className="lg:mt-10 lg:mb-10">
      <h1 className="bg-gradient-to-r from-lime-500 to-yellow-400 bg-clip-text text-7xl font-extrabold text-transparent dark:to-blue-500">
        Hello, 你好!
      </h1>
      <div className="prose lg:prose-lg dark:prose-invert">
        <p>
          Hey there! I'm <b>Violet</b>, or <b>Chaohui</b> if you want to use my Chinese name.
          <br />
          欢迎，这里是 <b>超慧</b>。💕
        </p>
        <p>
          I started as an art student, but somewhere along the way, I fell in love with coding and
          the energy of working with brilliant, creative minds.
          <br />
          曾经，我是一名<b>艺术生</b>，但随着经历变化，我喜欢上软件开发这个群体。
        </p>
        <p>
          I've been working as a front-end developer for 7 years, with experience at Amerlish
          English, Winning Health, and Dell Technologies.
          <br />
          我先后在<b>爱美英语</b>，<b>卫宁健康</b>，和<b>戴尔科技</b>工作，至今做前端开发已经7年了。
        </p>
        <p>
          The world is changing so fast, and I still have so much to learn.
          <br />
          技术世界变化太快了，我还有很多东西要学。
        </p>
        <div className="type-wrap">
          <span style={{ whiteSpace: 'pre' }} ref={el} />
          <br />
          <p>
            欢迎了解我！
            <Link href="/about"> get to know me better.</Link>
          </p>
        </div>
      </div>
    </div>
  )
}

export default Greetings
