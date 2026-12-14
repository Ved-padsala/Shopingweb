import React from 'react'
import { useContext } from 'react'
import cartContext from '../../components/context/cartContext'

function AddToCart() {
  const {state} = useContext(cartContext)
  return (
    <>
    <div>AddToCart</div>
    <p>{state.name}</p>
    <p>{state.group}</p>
</>
  )
}

export default AddToCart