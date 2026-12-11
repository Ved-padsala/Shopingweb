import React from 'react'
import paymentIcon from "../../assets/image/images (1).png"

function Payment() {
  return (
    <div className='my-6'>
    <h1 className='text-3xl font-semibold text-center'>Payment confirm </h1>
    <div className='flex justify-center my-4'>
    
    <img className="rounded-3xl"src={paymentIcon} alt='payment icon'/>
  </div>
  </div>
  )
}

export default Payment