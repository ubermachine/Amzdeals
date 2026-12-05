import React from 'react'
import Rating from '@mui/material/Rating';
import { NavLink } from 'react-router-dom';

export default function ProductTile(props) {
  return (
    <div className="card prod-tile col-sm-4">
                <div className='product-image-container'>
                  <img src={props.imageUrl} class="card-img-top img-thumbnail prod-image" alt="..." width={200}/>
                </div>
                <div className="card-body">
                  <div className='card-title'>
                    <h5 className="fs-17">{props.title.substring(0,90)}...</h5>
                    <span className='tooltip-text'>{props.title}</span>
                  </div>
                  <div className='d-flex mt-3'>
                    <Rating defaultValue={1} max={1} size='small' /><span className='rating-text ms-2'>{props.rating} ({props.reviewCount})</span>
                  </div>
                  <div className='d-flex mt-3'>
                    <h5>₹{props.effectivePrice}</h5>
                    <span className='ms-4' style={{ color: "#6b7770" }}><s>₹{props.originalPrice}</s></span>
                  </div>
                  <div className='discount-badge'>
                    <span class="disc-text">{props.effectiveDiscount}% off</span>
                  </div>
                  <div className='deal-score-badge'>
                    <span>{props.dealScore}</span>
                  </div>
                  <div className="mt-3 w-100 goto-store">
                    <NavLink to={props.productUrl} className='store-nav'>Go to Amazon</NavLink>
                  </div>
                </div>
     </div>
  )
}
