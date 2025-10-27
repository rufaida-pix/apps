import React from 'react'

const Testimonial = ({ data }) => {
  return (
    <li className="testimonials-item">
      <div className="content-card" data-testimonials-item>

        <figure className="testimonials-avatar-box">
          <img src={data.img} alt="Daniel lewis" width="60" data-testimonials-avatar />
        </figure>

        <h4 className="h4 testimonials-item-title" data-testimonials-title>data.title</h4>

        <div className="testimonials-text" data-testimonials-text>
          <p>
            {data.description}
          </p>
        </div>

      </div>
    </li>
  )
}

export default Testimonial
