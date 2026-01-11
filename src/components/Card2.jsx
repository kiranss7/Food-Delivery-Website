import React from 'react';
import { RiDeleteBinLine } from "react-icons/ri";
import { useDispatch } from 'react-redux';
import { RemoveItem, IncrementQty, DecrementQty } from '../redux/cartSlice';

function Card2({ name, id, price, image, qty }) {
  let dispatch = useDispatch();

  return (
    <div className='w-full h-[120px] p-2 flex justify-between shadow-md rounded-lg bg-white mb-3'>
      <div className='w-[60%] h-full flex gap-3'>
        <div className='w-[80px] h-full overflow-hidden rounded-lg'>
          <img src={image} alt="" className='object-cover w-full h-full' />
        </div>
        <div className='flex flex-col justify-center gap-1'>
          <div className='text-gray-700 font-bold text-[16px]'>{name}</div>
          <div className='text-green-600 font-bold text-[14px]'>Rs {price}/-</div>
        </div>
      </div>

      <div className='flex flex-col justify-between items-end gap-2'>
        <RiDeleteBinLine className='text-[20px] text-red-500 cursor-pointer hover:text-red-600 transition-all' onClick={() => dispatch(RemoveItem(id))} />

        <div className='flex items-center gap-2 bg-green-100 rounded-md overflow-hidden'>
          <button className='w-8 h-8 flex justify-center items-center text-green-600 font-bold hover:bg-green-200 transition-all'
            onClick={() => dispatch(DecrementQty(id))}>-</button>
          <span className='text-sm font-bold text-green-700'>{qty}</span>
          <button className='w-8 h-8 flex justify-center items-center text-green-600 font-bold hover:bg-green-200 transition-all'
            onClick={() => dispatch(IncrementQty(id))}>+</button>
        </div>
      </div>
    </div>
  );
}

export default Card2;
