import React, { useContext } from 'react'
import { ProductContextData } from '../context/ProductContext'
import { useParams } from 'react-router-dom'

const ProductDetails = () => {
    const productData = useContext(ProductContextData)

    const { productId } = useParams()

    let selectedProduct = ''
    
    if(productData.length>0){
       selectedProduct= productData.find((elem) => elem.id == productId)
    }
    return (
        <div className='text-center flex items-center justify-center flex-col'>
            <img className='h-20  object-top' src={selectedProduct.image} alt="" />
            <h1 className='text-xs text-blue-500 mt-3'>{selectedProduct.title}</h1>
            <h5>{selectedProduct.price}</h5>
        </div>
    )
}

export default ProductDetails