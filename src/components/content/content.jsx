import React from 'react'
import './content.css'

function Content() {
  return (
    <main className="content" id="home">
      <section className="content_section">
        <h1 className="content_title">React development </h1>
        <p className="content_text">
          "Чтобы быть реакт разработчиком, нужно не просто знать React, а уметь думать в
          рамках компонентов" - Актан Агай 
        </p>
        <a href="https://www.youtube.com/watch?v=LDB4uaJ87e0" className="content_link" >
          Изучить
        </a>
      </section>
    </main>
  )
}

export default Content
// Я хотел закинуть рикролл, честно говоря :)