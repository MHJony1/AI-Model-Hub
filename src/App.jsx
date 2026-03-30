
import {useState } from 'react'
import './App.css'
import Banner from './Components/Banner/Banner'
import Cart from './Components/Cart/Cart'
import Footer from './Components/Footer/Footer'
import Models from './Components/Models/Models'
import Navbar from './Components/Navbar/Navbar'

const getModels = async() => {
  const res = await fetch("/models.json")
  return res.json();
}
const modelPromise = getModels();

function App() {
  const [activeTab, setActiveTab] = useState("model");
  const [carts, setCarts] = useState([]);
  console.log(carts);
  return (
    <>
    <Navbar/>
    <Banner/>

    {/* name of each tab group should be unique */}
      <div className="tabs tabs-box justify-center bg-transparent">
        <input
          type="radio"
          name="my_tabs_1"
          className={`tab rounded-full w-40 ${activeTab === "model" ? "bg-red-500 text-white" : ""}`}
          aria-label="Models"
          onClick={() => setActiveTab("model")}
          defaultChecked
        />
        <input
          type="radio"
          name="my_tabs_1"
          className={`tab rounded-full w-40 ${activeTab === "cart" ? "bg-red-500 text-white" : ""}`}
          aria-label={`Cart (${carts.length})`}
          onClick={() => setActiveTab("cart")}
        />
      </div>

      {activeTab === "model" && <Models modelPromise={modelPromise} carts={carts} setCarts={setCarts}/>}

      {activeTab === "cart" && <Cart  carts={carts} setCarts={setCarts}/>}

       {/* <Cart/> */}
    <Footer/>
    
    </>
  )
}

export default App
