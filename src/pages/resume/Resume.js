import React from 'react'
import { educatdata, experiencedata, skillsdata } from '../../components/carddata/CardsData'
import Educat from '../../components/educat/Educat'
import Experience from '../../components/experience/Experience'
import Skills from '../../components/skills/Skills'

const Resume = () => {
  return (

    <article className="resume active" data-page="resume">
      <header>
        <h2 className="h2 article-title">Resume</h2>
      </header>
      <section className="timeline">
        <div className="title-wrapper">
          <div className="icon-box">
            <ion-icon name="book-outline"></ion-icon>
          </div>
          <h3 className="h3">Education</h3>
        </div>
        <ol className="timeline-list">
          {educatdata.map((item, index) => (<Educat data={item} key={index} />))}
        </ol>
      </section>

      <section className="timeline">
        <div className="title-wrapper">
          <div className="icon-box">
            <ion-icon name="book-outline"></ion-icon>
          </div>
          <h3 className="h3">Experience</h3>
        </div>
        <ol className="timeline-list">
          {experiencedata.map((item, index) => (<Experience data={item} key={index} />))}
        </ol>
      </section>

      <section className="skill">
        <h3 className="h3 skills-title">My skills</h3>
        <ul className="skills-list content-card">
          {skillsdata.map((item, index) => (<Skills data={item} key={index} />))}
        </ul>
      </section>
    </article>
  )
}
export default Resume
