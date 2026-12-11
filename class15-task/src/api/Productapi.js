import axios from "axios"



export const GetData =async()=>{
    const response =await axios.get('https://fakestoreapi.com/products')
    return response.data    
  }

  
export const GetSelectedData =async(id)=>{
    const response =await axios.get(`https://fakestoreapi.com/products/${id}`)
    return response.data    
  }