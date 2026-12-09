import { Link } from 'react-router-dom'
import MaterialIcon from '../components/icons/MaterialIcon.jsx'
import PageHeader from '../components/ui/PageHeader.jsx'
import ImageSlot from '../components/ui/ImageSlot.jsx'
import { blogImage, posts } from '../data/posts.js'
import { usePageMeta } from '../lib/usePageMeta.js'

function Blog() {
  usePageMeta()

  return (
    <>
      <PageHeader
        eyebrowText="Blog"
        title="Guides & articles"
        description="Plain-language guides to our therapies and what to expect at your sessions."
      />
      <section className="bg-light-surface py-14 md:py-20">
        <div className="max-w-7xl mx-auto px-5 md:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post) => (
            <Link
              key={post.slug}
              to={`/blog/${post.slug}`}
              className="group rounded-xl border border-light-outline-variant bg-light-surface-container-lowest overflow-hidden flex flex-col hover:border-light-secondary hover:shadow-lg transition-[border-color,box-shadow] duration-state-change"
            >
              <ImageSlot src={blogImage(post.slug)} alt={post.title} aspect="aspect-[16/9]" />
              <div className="p-6 flex flex-col gap-3 flex-1">
                <div className="flex items-center justify-between font-label text-label-sm uppercase text-light-secondary">
                  <span>{post.category}</span>
                  <span className="text-light-on-surface-variant normal-case font-body text-body-sm">{post.readTime}</span>
                </div>
                <h2 className="font-headline text-headline-sm text-light-on-surface group-hover:text-light-secondary">
                  {post.title}
                </h2>
                <p className="font-body text-body-sm text-light-on-surface-variant flex-1">{post.excerpt}</p>
                <span className="inline-flex items-center gap-1 font-label text-label-md text-light-primary">
                  Read article <MaterialIcon name="arrow_forward" className="text-title-sm" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  )
}

export default Blog
