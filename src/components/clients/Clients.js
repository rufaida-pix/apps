import React from 'react'

const Clients = ({ data }) => {
  return (
    <li class="clients-item">
      <a href="#">
        <img src={data.img} alt="client logo" />
      </a>
    </li>
  )
}

export default Clients
