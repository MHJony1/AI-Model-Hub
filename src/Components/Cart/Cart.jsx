import React from 'react';
import { toast } from 'react-toastify';

const Cart = ({ carts, setCarts }) => {
  
  const totalPrice = carts.reduce((sum, item) => sum + item.price, 0);

  const handleCheckout = () => {
    setCarts([]);
    toast.success('Payment successful!');
  };

  const handleRemove = (id) => {
    const updatedCarts = carts.filter(item => item.id !== id);
    setCarts(updatedCarts);
    toast.info('Item removed from cart successfully!');
  };

  return (
   <div>
     <div className='py-15 max-w-7xl mx-auto'>
      <h1 className='text-3xl font-bold'>Your Cart</h1>
      {
        carts.length === 0 && <p className='text-gray-500 mt-4 text-center text-2xl'>Your cart is empty.</p>
      }
      {
        carts.map(item => 
          <div key={item.id} className='flex items-center justify-between bg-gray-100 gap-4 border border-gray-200 p-4 rounded-2xl shadow-sm hover:border-red-400 mt-4'>

           <div className='flex items-center gap-2'>
             <img className='h-20 w-20 object-contain' src={item.image} alt="" />
              <div>
                <h3 className='text-2xl font-bold mb-2'>{item.title}</h3>
                <p className='text-sm text-gray-500'>{item.description}</p>
              </div>
           </div>

           <div className='flex justify-between items-center gap-3'>
             <div className='text-2xl font-bold'>${item.price}/month</div>
             <button onClick={() => handleRemove(item.id)} className='btn rounded-full text-red-500 text-md'>Remove</button>
           </div>
          </div>
        )
      }
    </div>
     <div className='flex justify-between bg-black text-white p-8 max-w-7xl mx-auto text-2xl mb-6 rounded-3xl font-bold'>
       <div>Total</div>
       <div className='text-red-500 text-2xl'>${totalPrice}</div>
     </div>
     <button onClick={handleCheckout} className='btn w-full  bg-red-500 text-white mt-5 text-2xl text-center flex justify-center items-center rounded-2xl max-w-7xl mx-auto p-7 mb-10'>Proceed to Checkout</button>
   </div>
  );
};

export default Cart;