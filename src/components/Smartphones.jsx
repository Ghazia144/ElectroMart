import React from 'react'
import products from '../data/products.js'
import { Link } from 'react-router-dom';

const Smartphones = () => {

const smartphones = products.filter((product) => product.category === "smartphones" )

const iphones = smartphones.filter((product) => product.subCategory === "iphone")
const samsung = smartphones.filter((product) => product.subCategory === "samsung")
const onePlus = smartphones.filter((product) => product.subCategory === "xiaomi")

  return (
    <div className='p-6 mb-20'>
      <h2 className='text-2xl font-bold mb-4 flex justify-center items-center'>iPhone - Apple</h2>
       <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-3 gap-6">
        {iphones.map((product) => (
            <Link to={`/product/${product.id}`}>
          <div key={product.id} className="border rounded-lg shadow-md p-4 flex flex-col items-center bg-white h-full">
            <img src={product.image} alt={product.name} className="w-40 h-40 object-cover mb-3"/>
            <h3 className="text-lg font-semibold">{product.name}</h3>
            <p className="text-gray-600">${product.price}</p>
            <button className='rounded-full bg-blue-800 border-blue-800 p-2 text-white mt-4 text-xs md:text-sm w-2/4 max-md:w-2/3 hover:shadow-lg hover:scale-105 transition duration-300'>Shop Now</button>
          </div>
            </Link>
        ))}
      </div>
      <h2 className='text-2xl font-bold mt-4 mb-4 flex justify-center items-center'>Samsung</h2>
       <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-3 gap-6">
        {samsung.map((product) => (
            <Link to={`/product/${product.id}`}>
          <div key={product.id} className="border rounded-lg shadow-md p-4 flex flex-col items-center bg-white h-full">
            <img src={product.image} alt={product.name} className="w-40 h-40 object-cover mb-3"/>
            <h3 className="text-lg font-semibold">{product.name}</h3>
            <p className="text-gray-600">${product.price}</p>
            <button className='rounded-full bg-blue-800 border-blue-800 p-2 text-white mt-4 text-xs md:text-sm w-2/4 max-md:w-2/3 hover:shadow-lg hover:scale-105 transition duration-300'>Shop Now</button>
          </div>
            </Link>
        ))}
      </div>
      <h2 className='text-2xl font-bold mt-4 mb-4 flex justify-center items-center'>Xiaomi</h2>
       <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-3 gap-6">
        {onePlus.map((product) => (
            <Link to={`/product/${product.id}`}>
          <div key={product.id} className="border rounded-lg shadow-md p-4 flex flex-col items-center bg-white h-full">
            <img src={product.image} alt={product.name} className="w-40 h-40 object-cover mb-3"/>
            <h3 className="text-lg font-semibold">{product.name}</h3>
            <p className="text-gray-600">${product.price}</p>
            <button className='rounded-full bg-blue-800 border-blue-800 p-2 text-white mt-4 text-xs md:text-sm w-2/4 max-md:w-2/3 hover:shadow-lg hover:scale-105 transition duration-300'>Shop Now</button>
          </div>
            </Link>
        ))}
      </div>
      
    </div>
    
  )
}

export default Smartphones
