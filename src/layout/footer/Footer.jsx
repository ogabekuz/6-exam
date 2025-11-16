import React from 'react'
import SocialMedia from "../../assets/socialMedia.svg"
import Logo from "../../assets/Logo.jsx"

export const Footer = () => {
  return (
    <footer className='container bg-white border-t border-gray-200'>
      <div className='max-w-7xl mx-auto px-6 py-12'>
        <div className='grid grid-cols-1 md:grid-cols-3 gap-8 mb-8'>
          
          <div>
            <h3 className='text-lg font-semibold text-gray-900 mb-6 ml-20'>Contact Us</h3>
            <div className='space-y-4'>
              <div>
                <p className='text-sm font-medium text-gray-600 ml-20'>Email</p>
                <p className='text-sm text-gray-700 ml-20'>needhelp@organick.com</p>
              </div>
              <div>
                <p className='text-sm font-medium ml-20 text-gray-600'>Phone</p>
                <p className='text-sm ml-20 text-gray-700'>666 888 888</p>
              </div>
              <div>
                <p className='text-sm font-medium ml-20 text-gray-600'>Address</p>
                <p className='text-sm text-gray-700 ml-20'>88 road, brookyln street, USA</p>
              </div>
            </div>
          </div>

          <div className='text-center'>
            <div className='flex justify-center mb-4'>
              <Logo />
            </div>
            <p className='text-sm text-gray-600 mb-6'>
              Simply dummy text of the printing and typesetting industry.<br />
              Lorem ipsum simply dummy text of the printing
            </p>
            <div className='flex justify-center gap-4'>
              <a href='#' className='text-green-600 hover:text-green-700'>
                <img src={SocialMedia} alt="icon" />
              </a>
            </div>
          </div>
          <div>
            <h3 className='text-lg font-semibold text-gray-900 mb-6'>Utility Pages</h3>
            <ul className='space-y-3'>
              <li><a href='#' className='text-sm text-gray-700 hover:text-green-600'>Style Guide</a></li>
              <li><a href='#' className='text-sm text-gray-700 hover:text-green-600'>404 Not Found</a></li>
              <li><a href='#' className='text-sm text-gray-700 hover:text-green-600'>Password Protected</a></li>
              <li><a href='#' className='text-sm text-gray-700 hover:text-green-600'>Licences</a></li>
              <li><a href='#' className='text-sm text-gray-700 hover:text-green-600'>Changelog</a></li>
            </ul>
          </div>
        </div>

        <div className='border-t border-gray-200 pt-8'>
          <p className='text-sm text-center text-gray-600'>
            Copyright © <span className='font-semibold'>Organick</span> | Designed by <span className='font-semibold'>VictorFlow Templates</span> - Powered by <span className='font-semibold'>Webflow</span>
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer;