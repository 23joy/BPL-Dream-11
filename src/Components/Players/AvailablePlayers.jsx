
import { useState } from 'react';
import { FaFlag } from 'react-icons/fa';
import { PiUserSquareFill } from 'react-icons/pi';

const AvailablePlayers = ({player}) => {
    const[isPlayer,setIsPlayer]=useState(false)
    console.log(player)
    return (
        <div>
         <div  className='grid grid-cols-1 md:grid-cols-3 gap-4  container mx-auto'>
           {
            player.map((player)=>{
                return <div className="card bg-base-100 w-96 shadow-sm mt-4">
                <figure>
                    <img
                    src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"
                    alt="Shoes" />
                </figure>
                <div className="card-body">
                    <h2 className="card-title"><PiUserSquareFill></PiUserSquareFill>{player.PlayerName}</h2>
                    <div className='flex  justify-between items-center'>
                    <div className='flex items-center justify-between gap-2'>
                        <FaFlag></FaFlag>
                        <p>{player.playerCountry}</p>
                    </div>
                    <button className='btn btn-ghost'>{player.playerType} </button>
                </div>
                <div className="divider"></div>
                     
                     <h2 className='font-bold'>{player.rating} </h2>
                     <div className='flex justify-between items-center font-bold'>
                        <p>{player.battingStyle}</p>
                        <p className='text-right'>{player.bowlingStyle}</p>
                     </div>

                    <div className="flex justify-between items-center">
                        <p>{player.Price} </p>
                    <button className="btn" onClick={()=>setIsPlayer(true)}>{isPlayer===true?"Selected":"Choose Player"}</button>
                    </div>
                </div>
             </div>
            })
           }
        </div>
        </div>
    );
};

export default AvailablePlayers;