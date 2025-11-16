import React from 'react'
import { Hero } from './Hero'
import { MinHero } from './MinHero'
import { Farmer } from './Farmer'
import { Product } from './Product'
import { Customer } from './Customer'
import { Offer } from './Offer'
import  Organic  from './OrganicStore'
import  ThreeCard from './ThreeCard'
import  NewsSection  from '../home/News.jsx'
import Subscribepage from './Subscribe.jsx'

export const Home = () => {
  return (
    <div>
      <Hero />
      <MinHero />
      <Farmer />
      <Product />
      <Customer />
      <Offer />
      <Organic />
      <ThreeCard />
      < NewsSection />
      <Subscribepage/>
    </div>
  )
}
