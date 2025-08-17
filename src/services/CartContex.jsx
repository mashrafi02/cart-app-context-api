import React,{createContext, useReducer} from 'react';

export const cartCon = createContext(); 

export const ACTIONS = {
    ADD: 'add-to-cart',
    DELETE: 'delete-from-cart'
}

const CartContex = ({children}) => {
   
    const reducer = (myCart, action) => {
        switch(action.type){
            case ACTIONS.ADD:
                return [...myCart, action.payload]
            case ACTIONS.DELETE: 
                return myCart.filter(item => item.id != action.payload)
        }
    }

    const  [myCart, dispatch] = useReducer(reducer, [])

  return (
    <cartCon.Provider value={{myCart,dispatch}}>
        {children}
    </cartCon.Provider>
  )
}

export default CartContex