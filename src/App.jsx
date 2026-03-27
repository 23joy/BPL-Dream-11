
import { Suspense } from 'react'
import './App.css'
import Banners from './Components/Banners/Banners'
import NavBar from './Components/NavBar/NavBar'
import Players from './Components/Players/Players'


// const PlayersPromise=fetch("/CriketCard.json")
// .then(res=>res.json())
const fetchPlayers=async()=>{
  const res=await fetch("/CriketCard.json")
  return res.json();
}

function App() {
const PlayerPromise=fetchPlayers();
  return (
    <>
    <NavBar></NavBar>
    <Banners></Banners>
    <Suspense fallback={<span className="loading loading-ring loading-lg"></span>}>
      <Players PlayerPromise={PlayerPromise}></Players>
    </Suspense>
    </>
  )
}

export default App
