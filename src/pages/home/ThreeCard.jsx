import React from 'react';
import {categories} from '../../data/threeCard.js';

const ThreeCard = () => {
  
  return (
    <section className="py-16 bg-gray-50 font-sans">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-center items-center gap-6 lg:gap-8">
          {categories.map((category, index) => (
            <div 
              key={index} 
              className="relative w-full md:w-1/3 max-w-sm overflow-hidden rounded-xl shadow-xl group" // rounded-lg ni rounded-xl ga o'zgartirildi
            >
              <img 
                src={category.image} 
                alt={category.name} 
                className="w-full h-80 object-cover transform transition-transform duration-300 group-hover:scale-105"
              />
              <button 
                onClick={() => console.log(`Category: ${category.name}`)}

                className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2
                                 bg-white text-gray-800 font-extrabold py-3 px-8 
                                 rounded-full shadow-2xl text-lg tracking-wide whitespace-nowrap
                                 hover:bg-lime-600 hover:text-white transition-all duration-300 
                                 focus:outline-none focus:ring-4 focus:ring-lime-300 focus:ring-opacity-50">
                {category.name}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ThreeCard;