import axios from "axios";
import React, {  useState,useEffect } from "react";


//create context
export const StoreContext=React.createContext(null); 

//create provider component
const StoreContextProvider=(props)=>{

 const [cartItems,setCartItems]=useState({});
 //backend url
 const url="http://localhost:4000"
 const [token,setToken]=useState("");
 const [food_list,setFoodList]=useState([])
 

 const addToCart=(itemId)=>{
    if(!cartItems[itemId]){
        setCartItems((prev)=>({...prev,[itemId]:1}))
    }
    else{
        setCartItems((prev)=>({...prev,[itemId]:prev[itemId]+1}))
    }
 }

 const removeFromCart=(itemId)=>{
    setCartItems((prev)=>({...prev,[itemId]:prev[itemId]-1}))
 }

 //cartItems is object {_id:itemCount} eg.{'2':4,'3':1}
 const getTotalCartAmount=()=>{
    let totalAmount=0;
    for(const item in cartItems){  //item is key
       if(cartItems[item]>0){
         let itemInfo=food_list.find((product)=>product._id===item)
        totalAmount+=itemInfo.price*cartItems[item];
       }
    }
    return totalAmount;
 }

 const fetchList=async ()=>{
    const response=await axios.get(url+"/api/food/list")
    setFoodList(response.data.data)
 }

useEffect(()=>{
    if(localStorage.getItem("token")){
        setToken(localStorage.getItem("token"))
    }
    async function loadData(){
        await fetchList()
    }
    loadData()
},[])
    
//in this contextVlaue we can provide and function or value and we can
//access that value in any component using the context 
   
   //now using this context  we can access food_list array any where 
const contextValue={
    food_list:food_list,
    cartItems,
    setCartItems,
    removeFromCart,
    addToCart,
    getTotalCartAmount,
    url,
    token,setToken
    }
    return (
        <StoreContext.Provider value={contextValue} >
            {props.children}
        </StoreContext.Provider>
    )
}

export default StoreContextProvider;