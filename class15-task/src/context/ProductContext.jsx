import React, { createContext, useEffect, useState } from 'react'
import { GetData } from '../api/Productapi'
import { GetSelectedData } from '../api/Productapi'

export const ProductContextData = createContext()

const ProductContext = (props) => {
  const [productData, setproductData] = useState([])
  const setData = async () => {
    const data = await GetData()
    setproductData(data)
  }
  
  useEffect(() => {
    setData()
  }, [])

  return (
    <ProductContextData.Provider value={productData}>
      {props.children}
    </ProductContextData.Provider>
  )
}

export default ProductContext