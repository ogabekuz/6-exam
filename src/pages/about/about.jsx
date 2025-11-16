import React from 'react'
import banner from "../../assets/about-svg/banner.png"
import { AllBanner } from '../../components/allBanner'
import { Creative } from "../../pages/about/creative.jsx"
import { Market } from './trader.jsx'
import { Expert } from '../../pages/about/expert.jsx'


export const About = () => {
  return (
    <div>
      <AllBanner banerImg={banner} title={"About Us"} />
      <Creative />
      <Market />
      <Expert />
    </div>
  )
}