import React from 'react';
import { useContext } from "react";
import { cartCon } from "../services/CartContex";
import { ACTIONS } from '../services/CartContex';
import data from '../data/products.json'

const Products = () => {
    const {myCart, dispatch} = useContext(cartCon);

    const handleADDtoCart = (item) => {
        const isAdded = myCart.some(el => el.id === item.id);
        if (isAdded) {
            alert('You cannot add more than 1 item of each product to your cart!');
            return
        }

        dispatch({type:ACTIONS.ADD, payload:item})
    }

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
        <h2 className="text-2xl font-bold mb-6 text-gray-800">Products</h2>
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {data.products.map(item => (
            <li key={item.id} className="border rounded-xl shadow hover:shadow-md transition bg-gray-50">
                <img src={item.image} alt={item.name} className="w-full h-40 object-cover rounded-t-xl bg-gradient-to-br from-blue-50 to-blue-200" />
                <div className="p-4">
                    <h4 className="text-lg font-semibold">{item.name}</h4>
                    <p className="text-sm text-gray-600 mb-2">{item.description}</p>
                    <div className="flex justify-between text-sm mb-3">
                        <span>⭐ {item.rating}</span>
                        <span className="font-bold">${item.price}</span>
                    </div>
                    <button
                        onClick={() => handleADDtoCart(item)}
                        className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition cursor-pointer"
                    >
                        ADD TO CART
                    </button>
                </div>
            </li>
            ))}
        </ul>
    </div>
  )
}

export default Products