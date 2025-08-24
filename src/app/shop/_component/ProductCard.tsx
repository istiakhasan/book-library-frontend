"use client"
/* eslint-disable @next/next/no-img-element */

import { addToCart } from '@/redux/slice/cartSlice';
import { fbTrackAddToCart } from '@/util/fbPixel';
import { trackAddToCart } from '@/util/gtm';
import Link from 'next/link';
import React from 'react';
import { useDispatch } from 'react-redux';

const ProductCard = ({item}:any) => {
  const dispatch=useDispatch()
    return (
        <div >
              <div className="exclusive-item exclusive-item-three text-center mb-50">
                <div className="exclusive-item-thumb">
                  <Link  href={`/${item?.id}`}>
                    <img
                      src={item?.images[0]?.url}
                      alt=""
                    />
                    <img
                      className="overlay-product-thumb"
                      src={item?.images[0]?.url}
                      alt=""
                    />
                  </Link>
                  <ul className="action">
                    <li>
                      <a href="#">
                        <i className="fa-solid fa-shuffle"></i>
                      </a>
                    </li>
                    <li onClick={()=>{
                      dispatch(addToCart({...item,quantity:1}))
                      trackAddToCart(item)
                      fbTrackAddToCart(item)
                    }
                      }>
                      <a>
                        <i  className="fa-solid fa-cart-shopping"></i>
                      </a>
                    </li>
                    <li>
                      <a>
                        <i className="fa-regular fa-eye"></i>
                      </a>
                    </li>
                  </ul>
                </div>
                <div className="exclusive-item-content">
                  <h5 className="my-2">
                    <a href="productDetails.html">{item?.name}</a>
                  </h5>
                  <div className="exclusive--item--price mb-2">
                    <span className="new-price cm_color">${item?.salePrice}</span>
                    <del className="old-price text-secondary">${item?.regularPrice}</del>
                  </div>
                  <div className="rating">
                    <i className="fa-solid fa-star cm_color"></i>
                    <i className="fa-solid fa-star cm_color"></i>
                    <i className="fa-solid fa-star cm_color"></i>
                    <i className="fa-solid fa-star cm_color"></i>
                    <i className="fa-solid fa-star black_rating"></i>
                  </div>
                </div>
              </div>
            </div>
    );
};

export default ProductCard;