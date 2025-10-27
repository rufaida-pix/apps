import React from 'react'

const Portcards = ({ data }) => {
  return (
    <li className="project-item  active" data-filter-item data-category="web development">
      <a href="#">
        <figure className="project-img">
          <div className="project-item-icon-box">
            <ion-icon name="eye-outline"></ion-icon>
          </div>
          <img src={data.img} alt={data.title} loading="lazy" />
        </figure>
        <h3 className="project-title">{data.title}</h3>
        <p className="project-category">{data.subtitle}</p>
      </a>
    </li>
  )
}
export default Portcards
