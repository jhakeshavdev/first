import React, { useContext } from 'react'
import { ProductContextData } from '../context/ProductContext'
import { Link } from 'react-router-dom'

const Products = () => {

  const productData = useContext(ProductContextData)

  let renderData = ''

  if (productData.length > 0) {
    renderData = productData.map(function (elem, idx) {
      return (
        <Link
          className='block text-center w-27 ml-1 p-2 rounded bg-gray-400'
          key={idx}
          to={`/products/${elem.id}`}
        >
          <div className='flex justify-center items-center'>
            <img className='h-20  object-top' src={elem.image} alt="" />
          </div>
          <h2 className='text-xs text-blue-500 mt-3'>{elem.title}
          </h2>
        </Link>
        )
    })
  }

return (
  <div className='flex flex-wrap gap-2 p-2 justify-center'>
    {renderData}
  </div>
)
}

export default Products