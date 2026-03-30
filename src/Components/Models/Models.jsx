import React, { use } from 'react';
import ModelCard from '../ModelCard/ModelCard';


const Models = ({modelPromise, carts, setCarts}) => {
  const models = use(modelPromise);
  // console.log(models);
  return (
    <div className='py-20 max-w-7xl mx-auto'>
      <div className='text-center'>
        <h1 className='text-5xl font-bold mb-2'>Choose Your AI Model</h1>
       <p className='text-xl'>One subscrition gives you access to all frontier AI models</p> 
      </div>
      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-10'>
      {
        models.map(model => 
          <ModelCard key={model.id} model={model} carts={carts} setCarts={setCarts}/>
        )
      }
      </div>
    </div>
  );
};

export default Models;