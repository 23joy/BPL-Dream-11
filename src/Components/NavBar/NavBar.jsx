import React from 'react';
import DollerImg from '../../assets/dollar_1.png'
import Logo from '../../assets/logo.png'

const NavBar = () => {
    return (
    <div className="navbar bg-base-100 shadow-sm container mx-auto">
      <div className="flex-1">
        <img src={Logo} alt="" />
      </div>
      <div className="flex justify-between items-center gap-9">
        <div className='flex gap-7 text-gray-500'>
            <a href="/">Home</a>
            <a href="fixture">Fixture</a>
            <a href="teams">Teams</a>
            <a href="schedules">Shedules</a>
        </div>
        <button className="flex justify-between items-center gap-2 text-xl font-bold">
            0 Coins
            <img src={DollerImg} alt="" />
        </button>
      </div>
    </div>
    );
};

export default NavBar;