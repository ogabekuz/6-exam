import React from "react";
import { offerProducts } from "../../data/offerProduct";
import { Button } from "../../components/Button";
import { ProductCard } from "../../components/ProductCard";

export const Offer = () => {
    return (
        <div className="relative bg-[#274c5b] py-20">
            <div className="container mx-auto px-4">

                <div className="flex justify-between items-start mb-12">
                    <div>
                        <h3 className="font-third-family text-[#86b817] font-normal text-lg mb-2 text-[36px]">
                            Offer
                        </h3>
                        <h2 className="text-5xl font-bold text-white">
                            We Offer Organic For You
                        </h2>
                    </div>
                    <Button text={"View All Product ➔"} classname="bg-yellow-400 text-gray-900 font-semibold px-8 py-3 rounded-full hover:bg-yellow-500 transition shadow-lg" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                    {offerProducts.map((item) => (
                        <ProductCard key={item.id} item={item} />
                    ))}
                </div>

                <div className="text-center lg:hidden">
                    <Button text={"View All Product"} classname="mx-auto" />
                </div>
            </div>
        </div>
    );
};