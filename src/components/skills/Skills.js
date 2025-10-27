import React from 'react'

const Skills = ({ data }) => {
  return (

    <li className="skills-item">
      <div className="title-wrapper">
        <h5 className="h5">{data.title} </h5>
        <data value="80">{data.range} </data>
      </div>
      <div className="skill-progress-bg">
        <div className="skill-progress-fill" style={{ width: data.range }}></div>
      </div>
    </li>
  )
}
export default Skills
