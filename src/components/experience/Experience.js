import React from 'react'

const Experience = ({data}) => {
  return (
<li className="timeline-item">

              <h4 className="h4 timeline-item-title">{data.title}</h4>

              <span>{data.year} </span>

              <p className="timeline-text">
               {data.description}
              </p>

            </li>

  )
}

export default Experience
