import Cart from "./components/Cart"
import Products from "./components/Products"
import CartContex from "./services/CartContex"

function App() {

  return (
    <CartContex>
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-200 p-6">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="md:col-span-2">
                    <Products /> 
                </div>
                <div>
                    <Cart />
                </div>
            </div>
        </div>
    </CartContex>
  )
}

export default App
