import { Link, useParams } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import ImageSlot from '../components/ui/ImageSlot.jsx'
import CtaBand from '../components/ui/CtaBand.jsx'
import NotFound from './NotFound.jsx'
import { blogImage, posts } from '../data/posts.js'
import { getTherapy } from '../data/therapies.js'
import { eyebrow } from '../lib/ui.js'
import { usePageMeta } from '../lib/usePageMeta.js'

function BlogPost() {
  const { slug } = useParams()
  const post = posts.find((p) => p.slug === slug)
  usePageMeta()

  if (!post) return <NotFound />
  const therapy = getTherapy(post.therapy)

  return (
    <>
      <article className="bg-light-surface py-12 md:py-16">
        <div className="max-w-3xl mx-auto px-5 md:px-8 flex flex-col gap-6">
          <Link to="/blog" className="font-label text-label-md text-light-secondary hover:text-light-primary">
            ← All articles
          </Link>
          <span className={eyebrow}>
            {post.category} · {post.readTime}
          </span>
          <h1 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface text-balance">
            {post.title}
          </h1>
          <p className="font-body text-body-lg text-light-on-surface-variant">{post.excerpt}</p>
          <div className="rounded-xl overflow-hidden border border-light-outline-variant my-2">
            <ImageSlot src={blogImage(post.slug)} alt={post.title} aspect="aspect-[16/9]" eager />
          </div>
          {post.sections.map((section, i) => (
            <section key={section.heading ?? i} className="flex flex-col gap-4">
              {section.heading && (
                <h2 className="font-headline text-headline-md text-light-on-surface mt-4">{section.heading}</h2>
              )}
              {section.body.map((p) => (
                <p key={p} className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                  {p}
                </p>
              ))}
            </section>
          ))}
          <p className="font-body text-body-sm text-light-on-surface-variant border-t border-light-outline-variant pt-6 mt-4">
            This article is for general information and is not medical advice. Please speak
            to your own doctor about your own situation.
          </p>
          {therapy && (
            <Button asChild variant="link" size="link" className="self-start">
              <Link to={`/services/${therapy.slug}`}>
                Learn more about {therapy.name}
                <ArrowRight />
              </Link>
            </Button>
          )}
        </div>
      </article>
      <CtaBand />
    </>
  )
}

export default BlogPost
