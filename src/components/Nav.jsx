import React, { useContext, useEffect } from 'react';
import { MdFastfood } from "react-icons/md";
import { IoSearch } from "react-icons/io5";
import { GiShoppingBag } from "react-icons/gi";
import { dataContext } from '../context/UserContext';
import { food_items } from '../food';
import { useSelector } from 'react-redux';

function Nav() {
     const { input, setInput, setSearchedFood, showCart, setShowCart } = useContext(dataContext);

     useEffect(() => {
          let newList = food_items.filter((item) => item.food_name.toLowerCase().includes(input.toLowerCase()));
          setSearchedFood(newList);
     }, [input, setSearchedFood]);

     let items = useSelector(state => state.cart);

     // Calculate total items (sum of quantities)
     const totalItems = items.reduce((total, item) => total + item.qty, 0);

     return (
          <div className='w-full h-[100px] flex justify-between items-center px-5 md:px-12 bg-white shadow-md sticky top-0 z-50'>
               <div className='w-[60px] h-[60px] bg-green-500 flex items-center justify-center rounded-full shadow-lg cursor-pointer hover:rotate-12 transition-all duration-300'
                    onClick={() => {
                         setInput('');
                         window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    title="Return Home">
                    <MdFastfood className='w-[30px] h-[30px] text-white' />
               </div>

               <form className='w-[45%] h-[55px] bg-white flex items-center px-5 rounded-full shadow-md border border-gray-200 hover:shadow-lg focus-within:ring-2 focus-within:ring-green-400 transition-all duration-300 md:w-[50%]'
                    onSubmit={(e) => e.preventDefault()}>
                    <IoSearch className='w-[25px] h-[25px] text-green-500' />
                    <input
                         type="text"
                         placeholder='Search for food...'
                         className='w-full h-full outline-none text-[16px] md:text-[18px] text-gray-700 placeholder:text-gray-400 ml-3 bg-transparent'
                         onChange={(e) => setInput(e.target.value)} value={input}
                    />
               </form>

               <div className='relative cursor-pointer transition-transform hover:scale-110 duration-300'
                    onClick={() => { setShowCart(true) }}>
                    <div className='p-3 bg-white rounded-full shadow-md text-green-600 hover:text-green-500 hover:bg-green-50'>
                         <GiShoppingBag className='w-[30px] h-[30px]' />
                    </div>
                    {totalItems > 0 && (
                         <span className='absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold w-6 h-6 flex items-center justify-center rounded-full shadow-sm'>
                              {totalItems}
                         </span>
                    )}
               </div>
          </div>
     );
}

export default Nav;