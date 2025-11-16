import React from 'react';
import OrganicStore from "../../assets/home-img-svg/OrganicStore.png";

const Organic = () => {
  const contentItems = [
    {
      title: "Start with Our Company First",
      text: "Sed ut perspiciatis unde omnis iste natus error sit voluptat accusantium doloremque laudantium. Sed ut perspiciatis."
    },
    {
      title: "Learn How to Grow Yourself",
      text: "Sed ut perspiciatis unde omnis iste natus error sit voluptat accusantium doloremque laudantium. Sed ut perspiciatis."
    },
    {
      title: "Farming Strategies of Today",
      text: "Sed ut perspiciatis unde omnis iste natus error sit voluptat accusantium doloremque laudantium. Sed ut perspiciatis."
    },
  ];

  return (
    <div className="relative pt-10 pb-20 font-sans bg-gray-50 overflow-hidden">

      <div className="absolute top-0 left-0 w-full h-24 bg-teal-700"></div>

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-stretch justify-center bg-white rounded-lg shadow-2xl overflow-hidden max-w-6xl mx-auto">

          <div className="relative w-full lg:w-1/2">
            <img
              src={OrganicStore}
              alt="Vineyard"
              className="w-full h-full object-cover min-h-[300px] lg:min-h-[500px]"
              style={{ filter: 'brightness(0.9) contrast(1.1)' }}
            />

            <div className="absolute top-0 right-0 bottom-0 w-20 bg-white transform translate-x-1/2 -skew-x-6 hidden lg:block"></div>
          </div>
          <div className="w-full lg:w-1/2 p-10 lg:p-16 flex flex-col justify-center">

            <p className="text-lime-700 italic text-lg mb-2">
              Eco Friendly
            </p>
            <h2 className="text-4xl font-bold text-gray-800 mb-8 leading-snug">
              Econis is a Friendly <br /> Organic Store
            </h2>

            <div className="space-y-6">
              {contentItems.map((item, index) => (
                <div key={index}>
                  <h3 className="text-xl font-semibold text-gray-700 mb-1">
                    {item.title}
                  </h3>
                  <p className="text-gray-500 text-base">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default Organic