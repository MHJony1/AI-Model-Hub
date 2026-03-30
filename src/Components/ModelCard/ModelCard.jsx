import { useState } from 'react';
import { toast } from 'react-toastify';

const ModelCard = ({model, carts, setCarts

}) => {
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = () => {
    setIsSubscribed(true);
    const isFound = carts.find(item => item.id === model.id);
    if(isFound){
      toast.error(`You are already subscribed to ${model.title}.`);
      return;
    }
    setCarts([...carts, model]);
    toast.success(`Subscribed to ${model.title} successfully!`);
  };
  return (
   <div className='shadow-lg rounded-2xl  overflow-hidden flex flex-col'>
            <div className='flex justify-center items-center h-56 bg-zinc-300 '>
              <img className='h-40 w-40 transform hover:scale-110 transition' src={model.image} alt="" />
            </div>
            <div className='p-4 space-y-3 flex flex-col grow'>
            <h3 className='text-2xl font-bold'>{model.title}</h3>
            <p>{model.description}</p>
            <div className='text-2xl font-bold mt-auto'>${model.price}/month</div>
            <button onClick={handleSubscribe} className='btn w-full bg-red-500 text-white text-[16px] rounded-lg mt-5'>
              {isSubscribed ? 'Subscribed' : 'Subscribe Now'}
            </button>
            </div>
            
          </div>
  );
};

export default ModelCard;