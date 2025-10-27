import React from 'react'
import { blogCards } from '../../components/carddata/CardsData'
import BlogsData from "../../components/blogsdata/BlogsData"

const Blog = () => {
  return (

    <article className="blog active" data-page="blog">
      <header>
        <h2 className="h2 article-title">Blog</h2>
      </header>
      <section className="blog-posts">
        <ul className="blog-posts-list">
          {blogCards.map((item, index) => (<BlogsData data={item} key={index} />))}
        </ul>
      </section>
    </article>
  )
}
export default Blog
