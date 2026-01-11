import React, { createContext, useState } from 'react';
import Categories from '../Categories';
import { food_items } from '../food'; // Import food_items here to use as initial search result

export const dataContext = createContext();

function UserContext({ children }) {
  let [cate, setCate] = useState(Categories);
  let [input, setInput] = useState("");
  // New state for search results, initialized with all food items
  let [searchedFood, setSearchedFood] = useState(food_items); 
  let [showCart, setShowCart] = useState(false); // State to control cart visibility

  let data = {
    input,
    setInput,
    cate,
    setCate,
    searchedFood, // Make sure to expose this in the context
    setSearchedFood ,
    showCart, // Expose showCart state
    setShowCart // Expose setShowCart function
  };

  return (
    <div>
      <dataContext.Provider value={data}>
        {children}
      </dataContext.Provider>
    </div>
  );
}

export default UserContext;