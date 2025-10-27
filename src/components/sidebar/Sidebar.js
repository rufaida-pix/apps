import React from 'react'
import Image from '../../assets/images/my-avatar.png';
import InfoTiles from '../info-tiles/InfoTiles'

const Sidebar = () => {
  const listitems = [
    {
      icon: 'mail-outline',
      title: 'E-MAIL',
      description: 'rufaidavirk@gmail.com',
      href: 'mailto:rufaidavirk@gmail.com'
    },

    {
      icon: 'phone-portrait-outline',
      title: 'PHONE',
      description: '9248498437',
      href: 'tel:9248498437'
    },

    {
      icon: 'calendar-outline',
      title: 'Birthday',
      description: 'June 23, 1982',
      href: '1982-06-23'
    },
    {
      icon: 'location-outline',
      title: 'Location',
      description: 'Sacramento, California, USA',
      href: '#'
    },

  ]

  return (
    <div>
      <aside className="sidebar" data-sidebar>
        <div className="sidebar-info">
          <figure className="avatar-box">
            <img src={Image} alt="Richard hanrick" width="80" />
          </figure>
          <div className="info-content">
            <h1 className="name" title="Richard hanrick">Richard hanrick</h1>
            <p className="title">Web developer</p>
          </div>
          <button className="info_more-btn" data-sidebar-btn>
            <span>Show Contacts</span>
            <ion-icon name="chevron-down"></ion-icon>
          </button>
        </div>
        <div className="sidebar-info_more">
          <div className="separator"></div>
          <ul className="contacts-list">
            {listitems.map((item, index) => ((<InfoTiles data={item} key={index} />)))}
          </ul>
          <div className="separator"></div>
          <ul className="social-list">
            <li className="social-item">
              <a href="#" className="social-link">
                <ion-icon name="logo-facebook"></ion-icon>
              </a>
            </li>
            <li className="social-item">
              <a href="#" className="social-link">
                <ion-icon name="logo-twitter"></ion-icon>
              </a>
            </li>
            <li className="social-item">
              <a href="#" className="social-link">
                <ion-icon name="logo-instagram"></ion-icon>
              </a>
            </li>
          </ul>
        </div>
      </aside>
    </div>
  )
}
export default Sidebar
