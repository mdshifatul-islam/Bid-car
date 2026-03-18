import React from 'react';
import './Banner.css'

const Banner = () => {
    return (
        <div className='banner-section'>
            <div className="container">
                <h1 className='text-8xl'>Welcome to <span className='text-red-700'>Bid</span> Point</h1>
                <p className='w-1/2'>
                    Lorem, ipsum dolor sit amet consectetur adipisicing elit. Reiciendis aliquid provident, laudantium aliquam minima dolorem perspiciatis possimus inventore unde natus. Lorem ipsum dolor sit amet consectetur, adipisicing elit. Totam magnam cum molestiae delectus sit id harum autem dignissimos? Tempora, vel!
                </p>
                <button className="btn btn-active bg-red-700 mt-6 text-xl">Explore More</button>
            </div>
        </div>
    );
};

export default Banner;