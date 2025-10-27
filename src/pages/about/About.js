import CardsData, { clientscard, testimonialscard } from '../../components/carddata/CardsData';
import ServiceCard from "../../components/servicecard/ServiceCard"
import Testimonial from "../../components/testimonial/Testimonial"
import Clients from "../../components/clients/Clients"


const About = () => {

  return (

    <article class="about  active" data-page="about">
      <header>
        <h2 class="h2 article-title pt-5">About me</h2>
      </header>
      <section class="about-text">
        <p>
          I'm Creative Director and UI/UX Designer from Sydney, Australia, working in web development and print media.
          I enjoy
          turning complex problems into simple, beautiful and intuitive designs.
        </p>
        <p>
          My job is to build your website so that it is functional and user-friendly but at the same time attractive.
          Moreover, I
          add personal touch to your product and make sure that is eye-catching and easy to use. My aim is to bring
          across your
          message and identity in the most creative way. I created web design for many famous brand companies.
        </p>
      </section>
      <section class="service">
        <h3 class="h3 service-title">What i'm doing</h3>
        <ul class="service-list">
          {CardsData.map((item, index) => (<ServiceCard data={item} key={index} />))}
        </ul>
      </section>
      <section class="testimonials">
        <h3 class="h3 testimonials-title">Testimonials</h3>
        <ul class="testimonials-list has-scrollbar">
          {testimonialscard.map((item, index) => (<Testimonial data={item} key={index} />))}
        </ul>
      </section>
      <section class="clients">
        <h3 class="h3 clients-title">Clients</h3>
        <ul class="clients-list has-scrollbar">
          {clientscard.map((item, index) => (<Clients data={item} key={index} />))}
        </ul>
      </section>
    </article>
  )
}
export default About
