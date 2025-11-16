import React from "react";
import { NewsData } from '../../data/news.js';
import { Button } from "../../components/Button";
import green from '../../assets/News/green.png';
import tomato from '../../assets/News/tomato.png';

export const NewsSection = () => {
    return (
        <section className='pt-[177px] pb-[185px] bg-white'>
            <div className="container">
                <div>
                    <div className='flex justify-between items-center'>
                        <div className='w-[702px]'>
                            <p className='text-btn font-third-family text-[36px] font-normal'>News</p>
                            <h2 className='text-hero-h text-[50px] font-extrabold mt-2 mb-[50px]'>Discover weekly content about organic food, & more</h2>
                        </div>
                        <Button bg='bg-white' border='border-2 border-hero-h' radius="rounded-[16px]" text={"More News"} className="w-[220px] h-[79px] px-4" />
                    </div>
                    <div className='grid grid-cols-2 gap-[46px] justify-between mb-[185px]'>
                        {/* First Card - Green */}
                        <div className='relative bg-no-repeat bg-center bg-cover rounded-[30px]' style={{ backgroundImage: `url(${green})` }}>
                            <h1 className='absolute font-extrabold text-[25px] w-[82px] h-[82px] rounded-full flex flex-col justify-center top-8 left-[23px] text-center bg-gray-200'>25 <br /> Nov</h1>
                            <div className='w-[600px] absolute bottom-[-60px] left-1/2 -translate-x-1/2 px-[57px] pt-12 pb-[60px] rounded-t-[30px] bg-white'>
                                <div className='text-[#efd372] flex gap-2 items-center mb-[15px]'>
                                    {/* <Person /> */}
                                    <p className='text-hero-h text-[18px] font-normal'>By Rachi Card</p>
                                </div>
                                <h3 className='text-hero-h text-[25px] font-extrabold'>The Benefits of Vitamin D How to Get It</h3>
                                <p className='text-[18px] font-normal mt-0.5 mb-[15px]'>Simply dummy text of the printing and typesetting industry. Lorem Ipsum</p>
                                <Button bg='bg-[#efd372]' radius="rounded-[16px]" className="px-6 py-3" text={"Read More"} />
                            </div>
                        </div>

                        {/* Second Card - Tomato */}
                        <div className='relative h-[524px] bg-no-repeat bg-center bg-cover rounded-[30px]' style={{ backgroundImage: `url(${tomato})` }}>
                            <h1 className='absolute font-extrabold text-[25px] w-[82px] h-[82px] rounded-full flex flex-col justify-center top-8 left-[23px] text-center bg-gray-200'>25 <br /> Nov</h1>
                            <div className='w-[600px] absolute bottom-[-60px] left-1/2 -translate-x-1/2 px-[57px] pt-12 pb-[60px] rounded-t-[30px] bg-white'>
                                <div className='text-[#efd372] flex gap-2 items-center mb-[15px]'>
                                    {/* <Person /> */}
                                    <p className='text-hero-h text-[18px] font-normal'>By Rachi Card</p>
                                </div>
                                <h3 className='text-hero-h text-[25px] font-extrabold'>Our Favourite Summertime Tommeto</h3>
                                <p className='text-[18px] font-normal mt-0.5 mb-[15px]'>Simply dummy text of the printing and typesetting industry. Lorem Ipsum</p>
                                <Button bg='bg-[#efd372]' radius="rounded-[16px]" className="px-6 py-3" text={"Read More"} />
                            </div>
                        </div>
                    </div>
                </div>
                {/* <Subscribe /> */}
            </div>
        </section>
    )
};

export default NewsSection;