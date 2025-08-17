import React from 'react';
import { useContext } from "react";
import { cartCon } from "../services/CartContex";
import { ACTIONS } from '../services/CartContex';

const Cart = () => {
    const {myCart, dispatch} = useContext(cartCon);

    let total = 0 ;
    if(myCart.length > 0){
        myCart.forEach(item => total += item.price)
    }

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
        <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-bold text-gray-800">My Cart</h3>
            <span className="text-gray-600 text-sm">
            {myCart.length > 0 ? `${myCart.length} items` : "Empty"}
            </span>
        </div>

        {myCart.length > 0 && (
            <>
            <ul className="space-y-4">
                {myCart.map(item => (
                <li key={item.id} className="flex gap-4 border rounded-lg p-3 bg-gray-50">
                    <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded bg-gradient-to-br from-blue-50 to-blue-200" />
                    <div className="flex-1">
                        <h4 className="font-semibold">{item.name}</h4>
                        <p className="text-sm text-gray-600">{item.description}</p>
                        <div className="flex gap-5 text-sm mt-1">
                            <span>⭐ {item.rating}</span>
                            <span className="font-bold">${item.price}</span>
                        </div>
                        <button
                            onClick={() => dispatch({ type: ACTIONS.DELETE, payload: item.id })}
                            className="mt-2 text-red-600 text-sm hover:underline cursor-pointer"
                        >
                            DELETE
                        </button>
                    </div>
                </li>
                ))}
            </ul>

            <div className="mt-6 border-t pt-4 flex justify-between items-center">
                <h4 className="font-bold text-lg">TOTAL: ${total.toFixed(2)}</h4>
                <button className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition cursor-pointer">
                CHECKOUT
                </button>
            </div>
            </>
        )}
    </div>
  )
}

export default Cart