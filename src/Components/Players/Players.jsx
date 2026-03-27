
import { use, useState } from 'react';
import AvailablePlayers from './AvailablePlayers';

const Players = ({PlayerPromise}) => {
    // console.log(PlayerPromise)
    const player=use(PlayerPromise)
    // console.log(player);
    const[SelectedType , setSelectedType]=useState("available")
    return (
        <div className='container mx-auto my-[60px]'>
            <div className='flex justify-between items-center my-[20px]'>
                {SelectedType==="available"?(<h2 className='font-bold text-3xl'>Available players</h2>):(<h2 className='font-bold text-3xl'>Selected players(2/6)</h2>)}

                <div> 
                    <button onClick={()=>setSelectedType("available")} className={`btn ${SelectedType==="available" ? "bg-[#E7FE29]" : ""}`}>Available</button>
                    <button onClick={()=>setSelectedType("Selected")} className={`btn ${SelectedType==="Selected"?"bg-[#E7FE29]":""}`}>Selected(0)</button>
                </div>
            </div>
            <AvailablePlayers player={player}></AvailablePlayers>
        </div>
    );
};

export default Players;