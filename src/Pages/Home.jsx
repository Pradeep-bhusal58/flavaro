import React from 'react'
import Navbar from '../components/navbar'
import CategoryMenu from '../components/categoryMenu'
import FoodItems from '../components/FoodItems'
import Cart from '../components/Cart';
const Home = () => {
  return (
    <>
    <Navbar />
    <CategoryMenu/>
    <FoodItems/>
    <Cart/>
    </>
  )
}

export default Home
