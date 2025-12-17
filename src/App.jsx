import React from 'react';
import './App.css';

import kiyim1 from "./assets/kiyim.png";
import kiyim2 from "./assets/kiyim2.png";
import kiyim3 from "./assets/kiyim3.png";
import kiyim4 from "./assets/kiyim4.png";
import kiyim5 from "./assets/kiyim5.png";


const App = () => {
  const category = [
    { name: "T-Shirt", img: kiyim1 },
    { name: "Long-sleeves", img: kiyim2 },
    { name: "Sweater", img: kiyim3 },
    { name: "Hoodies", img: kiyim4 },
    { name: "Tanktop", img: kiyim5 }
  ];
  const category2 = [
    { price: 19.95, price_all: 159.95, name: "T-Shirt", img: kiyim1 },
    { price: 19.95, price_all: 159.95, name: "Long-sleeves", img: kiyim2 },
    { price: 19.95, price_all: 159.95, name: "Sweater", img: kiyim3 },
    { price: 19.95, price_all: 159.95, name: "Hoodies", img: kiyim4 },
    { price: 19.95, price_all: 159.95, name: "Tanktop", img: kiyim5 }
  ];



  return (
    <body className="container">
      <div className="ota">
        {category.map((item, index) => (
          <div className="bola" key={index}>
            <img src={item.img} alt={item.name} />
            <p>{item.name}</p>
          </div>
        ))}
        <div className="ota1">
          <div className="bola1">
            <h1 className='h1-free'>Thousands of
              free templates</h1>
            <p className='p-jojo'>Free and easy way to bring
              your ideas to life</p>
            <button className='btn'>Explore More</button>
          </div>
          <div className="bola2">
            <h1 className='h1-free'>Thousands of
              free templates</h1>
            <p className='p-jojo'>Free and easy way to bring
              your ideas to life</p>
            <button className='btn'>Explore More</button>
          </div>
        </div>
      </div>
      <h1 className='w-w'>New Arrivals</h1>
      <div className="ota-0">
        {
          category2.map(item => {
            return (
              <div className="card2">
                <img src={item.img} alt="" />
                <h2>{item.name}</h2>
                <p>${item.price} <span>${item.price_all}</span></p>
              </div>
            )
          })
        }
      </div>
    </body>
  );
};

export default App;