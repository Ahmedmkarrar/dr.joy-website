'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Search } from 'lucide-react'
import Section, { Container, SectionHeader } from '@/components/ui/Section'
import { BlogCard } from '@/components/ui/Card'
import { BLOG_POSTS } from '@/lib/constants'

const categories = ['All', 'Senior Care', 'Invisalign', 'Dentures', 'Periodontal', 'General', "Women's Health", 'Mobile Dental']

export default function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')

  const filteredPosts = BLOG_POSTS.filter(post => {
    const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const featuredPost = BLOG_POSTS.find(post => post.featured)

  return (
    <>
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/90 to-primary-dark/95" />
        <Container className="relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <span className="inline-block px-4 py-2 rounded-full bg-white/20 text-white text-sm font-medium mb-6">
              Our Blog
            </span>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              Dental Health Insights from Dr. Joy
            </h1>
            <p className="text-xl text-white/90 leading-relaxed">
              Expert advice, tips, and insights on dental health, senior care, and living your best smile.
            </p>
          </motion.div>
        </Container>
      </section>

      {/* Featured Post */}
      {featuredPost && (
        <Section background="white" padding="md">
          <Container>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <span className="inline-block px-3 py-1 bg-accent/10 text-accent-dark text-sm font-medium rounded-full mb-6">
                Featured Article
              </span>
              <BlogCard
                title={featuredPost.title}
                excerpt={featuredPost.excerpt}
                image={featuredPost.image}
                category={featuredPost.category}
                date={featuredPost.date}
                readTime={featuredPost.readTime}
                href={`/blog/${featuredPost.slug}`}
                featured
              />
            </motion.div>
          </Container>
        </Section>
      )}

      {/* Search and Filter */}
      <Section background="cream" padding="sm">
        <Container>
          <div className="flex flex-col md:flex-row gap-4 justify-between items-center">
            {/* Search */}
            <div className="relative w-full md:w-80">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-light" />
              <input
                type="text"
                placeholder="Search articles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="input pl-12 bg-white"
              />
            </div>

            {/* Categories */}
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    selectedCategory === category
                      ? 'bg-primary text-white'
                      : 'bg-white text-text-secondary hover:bg-primary/10'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      {/* Blog Posts Grid */}
      <Section background="white">
        <Container>
          {filteredPosts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredPosts.map((post, index) => (
                <motion.div
                  key={post.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <BlogCard
                    title={post.title}
                    excerpt={post.excerpt}
                    image={post.image}
                    category={post.category}
                    date={post.date}
                    readTime={post.readTime}
                    href={`/blog/${post.slug}`}
                  />
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-text-secondary text-lg">
                No articles found matching your criteria.
              </p>
            </div>
          )}
        </Container>
      </Section>

      {/* Newsletter CTA */}
      <Section background="primary" padding="md">
        <Container className="text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-serif text-2xl md:text-3xl font-bold text-white mb-4">
              Stay Informed
            </h2>
            <p className="text-white/80 mb-6 max-w-xl mx-auto">
              Subscribe to our newsletter for dental health tips, practice updates, and exclusive content.
            </p>
            <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="input flex-1"
              />
              <button
                type="submit"
                className="btn btn-accent btn-md"
              >
                Subscribe
              </button>
            </form>
          </motion.div>
        </Container>
      </Section>
    </>
  )
}
