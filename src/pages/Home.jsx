// Home.jsx
import React, { useContext, useState, useEffect } from 'react';
import Nav from '../components/Nav';
import Card from '../components/Card';
import { food_items } from '../food';
import { dataContext } from '../context/UserContext';
import { RxCross2 } from "react-icons/rx";
import Card2 from '../components/Card2';
import { useSelector } from 'react-redux';


function Home() {
    let { cate, searchedFood, setSearchedFood, input, showCart, setShowCart } = useContext(dataContext);
    let [filteredFood, setFilteredFood] = useState(food_items);

    // Use useEffect to update filteredFood when searchedFood changes
    useEffect(() => {
        // If there's an input, filter based on searchedFood.
        // Otherwise, if no input, display all original food_items initially.
        // This ensures that when the search bar is empty, categories reappear and show all items.
        if (input) {
            setFilteredFood(searchedFood);
        } else {
            setFilteredFood(food_items); // Reset to all food items when search input is empty
        }
    }, [searchedFood, input]); // Add input to the dependency array

    // Function to filter food items based on category
    function filter(category) {
        if (category === 'All') {
            setFilteredFood(searchedFood); // Show currently searched food items if 'All' is selected
        } else {
            // Filter from the currently searchedFood, not the original food_items
            let newList = searchedFood.filter((item) => item.food_category === category);
            setFilteredFood(newList); // Set filtered list
        }
    }

    // Calculate Subtotal
    let items = useSelector((state) => state.cart);
    const subtotal = items.reduce((total, item) => total + item.qty * item.price, 0);
    const deliveryFee = 20;
    const total = subtotal + deliveryFee;

    return (
        <div className='bg-slate-200 w-full min-h-screen pb-10'>
            <Nav />

            {/* Category display and filter buttons */}
            {!input && (
                <div className='flex items-center flex-wrap gap-8 px-5 py-8 justify-center w-full'>
                    {cate.map((item) => {
                        return (
                            <div
                                key={item.id}
                                className='w-[140px] h-[140px] md:w-[160px] md:h-[160px] bg-white flex items-center flex-col
                justify-center shadow-lg cursor-pointer hover:shadow-2xl hover:scale-105 transition-all duration-300
                text-[20px] gap-3 p-4 font-semibold text-gray-600 rounded-2xl border-2 border-transparent hover:border-green-400'
                                onClick={() => filter(item.name)}
                            >
                                <div className='text-[40px] text-green-500'>{item.icon}</div>
                                <div>{item.name}</div>
                            </div>
                        );
                    })}
                </div>
            )}

            {/* Displaying filtered food items */}
            <div className='flex flex-wrap gap-8 px-5 py-5 justify-center'>
                {filteredFood.length > 0 ? (
                    filteredFood.map((item) => (
                        <Card
                            key={item.id}
                            id={item.id}
                            name={item.food_name}
                            image={item.food_image}
                            price={item.price}
                            type={item.food_type}
                        />
                    ))
                ) : (
                    <div className='text-center text-2xl text-gray-500 mt-10'>No food found! 😔</div>
                )}
            </div>

            {/* Cart Sidebar */}
            <div className={`w-full md:w-[30vw] h-full fixed top-0 right-0 bg-white shadow-2xl transition-all duration-500 z-[100] flex flex-col ${showCart ? "translate-x-0" : "translate-x-full"}`}>
                <header className='w-full flex justify-between items-center p-5 shadow-sm bg-white z-10'>
                    <span className='text-[24px] font-bold text-green-600'>My Order</span>
                    <RxCross2 className='text-[30px] font-bold cursor-pointer hover:text-red-500 transition-colors' onClick={() => setShowCart(false)} />
                </header>

                {/* Cart Items (Scrollable) */}
                {items.length > 0 ? (
                    <>
                        <div className='flex-1 overflow-y-auto p-4 flex flex-col gap-4'>
                            {items.map((item) => (
                                <Card2
                                    key={item.id}
                                    name={item.name}
                                    price={item.price}
                                    image={item.image}
                                    id={item.id}
                                    qty={item.qty}
                                />
                            ))}
                        </div>

                        {/* Order Summary Footer */}
                        <div className='p-6 bg-slate-50 border-t border-gray-200 shadow-[0_-5px_15px_rgba(0,0,0,0.05)]'>
                            <div className='flex justify-between mb-2 text-gray-600'>
                                <span>Subtotal</span>
                                <span>Rs {subtotal}</span>
                            </div>
                            <div className='flex justify-between mb-4 text-gray-600'>
                                <span>Delivery Fee</span>
                                <span>Rs {deliveryFee}</span>
                            </div>
                            <div className='flex justify-between mb-6 text-xl font-bold text-gray-800'>
                                <span>Total</span>
                                <span>Rs {total}</span>
                            </div>
                            <button className='w-full py-3 bg-green-500 rounded-lg text-white font-bold text-lg hover:bg-green-600 transition-all shadow-lg hover:shadow-green-500/30 active:scale-95'>
                                Checkout
                            </button>
                        </div>
                    </>
                ) : (
                    <div className='flex-1 flex flex-col items-center justify-center gap-5 text-gray-400'>
                        <span className='text-6xl'>🛒</span>
                        <span className='text-xl'>Your cart is empty</span>
                        <button className='px-6 py-2 bg-green-100 text-green-600 font-bold rounded-lg hover:bg-green-200' onClick={() => setShowCart(false)}>
                            Start Shopping
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}

export default Home;