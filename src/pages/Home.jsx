import { useEffect } from 'react'
import Hero from '../components/Hero'
import ProductCategories from '../components/ProductCategories'
import About from '../components/About'
import Location from '../components/Location'

export default function Home() {
  useEffect(() => {
    window.scrollTo(0, 0)
    // Handle hash on load
    const hash = window.location.hash.replace('#', '')
    if (hash) {
      setTimeout(() => {
        document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' })
      }, 100)
    }
  }, [])

  return (
    <>
      <Hero />
      <ProductCategories />
      <About />
      <Location />
    </>
  )
}
