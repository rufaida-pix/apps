import React from 'react'

const ServiceCard = ({data}) => {
  return (
    
    
            <li class="service-item">

              <div class="service-icon-box">
                <img src={data.img} alt="design icon" width="40"/>
              </div>

              <div class="service-content-box">
                <h4 class="h4 service-item-title">{data.title} </h4>

                <p class="service-item-text">
                 {data.description}
                </p>
              </div>

            </li>
  )
}

export default ServiceCard
