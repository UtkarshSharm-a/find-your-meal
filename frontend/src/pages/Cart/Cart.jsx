import React, { useContext} from 'react'
import './Cart.css'
import { StoreContext } from '../../context/StoreContext'
import { useNavigate } from 'react-router-dom'
const Cart = () => {

  const {cartItem, food_list, removeFromCart, getTotalCartAmount} = useContext(StoreContext)

const navigate=useNavigate()
  
  return (
    
    <div className='cart'>
      <div className="cart-Item">
        <div className="cart-Item-title">
          <p>Items</p>
          <p>Title</p>
          <p>Price</p>
          <p>Quantity</p>
          <p>Total</p>
          <p>Remove</p>
        </div>
        <br />
        <hr />
  
{food_list
  .filter(item => cartItem[item._id] > 0)
  .map(item => (
    <div key={item._id} className='cart-Item-title'>
      <img src={item.image} alt="" />
      <p>{item.name}</p>
      <p>${item.price}</p>
      <p>{cartItem[item._id]}</p>
      <p>${item.price * cartItem[item._id]}</p>
      <p onClick={() => removeFromCart(item._id)} style={{ cursor: "pointer" }}>x</p>
    </div>
))}

   
      </div>
      
      <div className="cart-bottom">
        <div className="cart-total">
          <h2>cart totals</h2>
          <div>
            <div className="cart-total-details">
              <p>SubTotal</p>
              <p>${getTotalCartAmount()}</p>
            </div>
            <div className="cart-total-details">
              <p>Delivery Fee</p>
              <p>${getTotalCartAmount()===0?0:2}</p>
            </div>
            <div className="cart-total-details">
              <b>Total</b>
              <p>${ getTotalCartAmount()===0?0:getTotalCartAmount()+2}</p>
            </div>
          </div>
          <button className='cart-btn' onClick={()=>navigate('/order')}>PROCEED TO CHECKOUT</button>
        </div>
     <div className="cart-promocode">
      <div>
        <p>if you have promo code enter it here</p>
        <div className='cart-promocode-input'>
      <input type="text" placeholder='promo code' />
      <button>Submit</button>
        </div>
      </div>
     </div>
      </div>
    </div>

  )
}

export default Cart
