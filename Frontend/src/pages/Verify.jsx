import React from 'react'
import { useContext } from 'react'
import { ShopContext } from '../context/ShopContext'
import { useSearchParams } from 'react-router-dom'
import { useEffect } from 'react'
import { toast } from 'react-toastify'
import axios from 'axios'

const verify = () => {

    const {navigate, token , setCartItems, backendUrl} = useContext(ShopContext)
    const [serachparams, setSearchparams] = useSearchParams()

    const success = serachparams.get('success')
    const orderId = serachparams.get('orderId')


    const verifypayment = async () => {
        try {
            if(!token) {
               return null
            }

            const response = await axios.post(backendUrl + '/api/order/verifyStripe', {success,orderId}, {headers: {token}})
            if(response.data.success){
              setCartItems({})
              navigate('/orders')
            } else {
                navigate('/cart')
            }
        } catch(error) {
            console.log(error)
            toast.error(error.message)
        }
    }

    useEffect(()=> {
        verifypayment()
    },[token])

  return (
    <div>

    </div>
  )
}

export default verify