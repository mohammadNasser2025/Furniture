import React from 'react'
import SuperSales from '../assets/SuperSales.avif'
import '../Style/Product.css'
import Interior1 from '../assets/Interior1.avif'
import Interior2 from '../assets/Interior2.avif'
import Paginate from '../component/Paginate.js'
import Navbar from '../component/Navbar'
function Product() {
  return (
    <div className='Product'>
      {/* <Navbar/> */}
        <div className='Product-Sales'>
          <div className='ImageSuperSales' style={{backgroundImage:`url(${Interior1})`}}>
            <div className='info-Sales'>
              <h2 className='mg'>Super Sale!</h2>
              <p className='mg'>Cat 50% Off Limited Time offert</p>
            </div>
            <div className='Sales-Price'>
              <div className='Sales-Price-top'>
                <p>$580</p>
                <h3>$399</h3>
              </div>
            
              <div className='Sales-Price-bottom'>
                <input type='button' id='btnShowNow' value='Shop Now'/>
              </div>
            </div>
          </div>
          <div className='ImageLeft' style={{backgroundImage:`url(${SuperSales})`}}></div>
        </div>
        <div className='Our-Product'>
            <h2>Our Best Selling</h2>
            <h3>Product</h3>
        </div>
        <Paginate/>
    </div>
  )
}

export default Product
