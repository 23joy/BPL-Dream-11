import React from 'react';
import BannerImg from '../../assets/banner-main.png'

const Banners = () => {
    return (
        <div className='bg-linear-to-l from-purple-500 to-purple-900 mt-4 rounded-xl p-4 container mx-auto'>
           <div className=' flex justify-center'> 
            <img src={BannerImg} alt="" />
            </div>
            <div className='items-center flex flex-col'>
              <h2>Assemble Your Ultimate Dream 11 Cricket Team</h2>
              <p>Beyond Boundaries Beyond Limits</p>
            </div>
            <div className='flex justify-center'>
                <button className='btn bg-lime-300 items-center p-2 rounded-2xl border-none'>Claim Free Credit</button>
            </div>
        </div>
    );
};

export default Banners;