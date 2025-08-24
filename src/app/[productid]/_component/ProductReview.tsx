/* eslint-disable @next/next/no-img-element */
import React from 'react';

const ProductReview = () => {
    return (
         <div className="container mx-auto pb-5">
      <div className="product-reviews-wrap">
        <div className="deal-day-top">
          <div className="deal-day-title">
            <h4 className="title">Product Reviews</h4>
          </div>
        </div>
        <div className="reviews-count-title">
          <h5 className="title">3 review for Pouch Pocket Jacket</h5>
        </div>
        <div className="row">
          <div className="col-lg-6">
            <div className="product-review-list blog-comment">
              <ul>
                <li>
                  <div className="single-comment">
                    <div className="comment-avatar-img">
                      <img src="https://themebeyond.com/html/venam/img/product/shop_details_img01.jpg" alt="img" />
                    </div>
                    <div className="comment-text">
                      <div className="comment-avatar-info">
                        <h5>
                          Emaliy Watson
                          <span className="comment-date">
                            - November 13, 2020</span>
                        </h5>
                        <div className="rating">
                          <i className="fas fa-star"></i>
                          <i className="fas fa-star"></i>
                          <i className="fas fa-star"></i>
                          <i className="fas fa-star"></i>
                          <i className="fas fa-star"></i>
                        </div>
                      </div>
                      <p>
                        Cramond Leopard &amp; Pythong Print Anorak Jacket In
                        Beige but also the leap into electronic typesetting,
                        remaining.
                      </p>
                    </div>
                  </div>
                </li>
                <li>
                  <div className="single-comment">
                    <div className="comment-avatar-img">
                      <img src="https://themebeyond.com/html/venam/img/product/review_author_thumb01.jpg" alt="img" />
                    </div>
                    <div className="comment-text">
                      <div className="comment-avatar-info">
                        <h5>
                          Tomas Alexzender
                          <span className="comment-date">
                            - November 13, 2020</span>
                        </h5>
                        <div className="rating">
                          <i className="fas fa-star"></i>
                          <i className="fas fa-star"></i>
                          <i className="fas fa-star"></i>
                          <i className="fas fa-star"></i>
                          <i className="fas fa-star"></i>
                        </div>
                      </div>
                      <p>
                        Cramond Leopard &amp; Pythong Print Anorak Jacket In
                        Beige but also the leap into electronic typesetting,
                        remaining.
                      </p>
                    </div>
                  </div>
                </li>
                <li>
                  <div className="single-comment">
                    <div className="comment-avatar-img">
                      <img src="https://themebeyond.com/html/venam/img/product/review_author_thumb01.jpg" alt="img" />
                    </div>
                    <div className="comment-text">
                      <div className="comment-avatar-info">
                        <h5>
                          Rana Watson
                          <span className="comment-date">
                            - November 13, 2020</span>
                        </h5>
                        <div className="rating">
                          <i className="fas fa-star"></i>
                          <i className="fas fa-star"></i>
                          <i className="fas fa-star"></i>
                          <i className="fas fa-star"></i>
                          <i className="fas fa-star"></i>
                        </div>
                      </div>
                      <p>
                        Cramond Leopard &amp; Pythong Print Anorak Jacket In
                        Beige but also the leap into electronic typesetting,
                        remaining.
                      </p>
                    </div>
                  </div>
                </li>
                <li>
                  <div className="single-comment">
                    <div className="comment-avatar-img">
                      <img src="https://themebeyond.com/html/venam/img/product/review_author_thumb01.jpg" alt="img" />
                    </div>
                    <div className="comment-text">
                      <div className="comment-avatar-info">
                        <h5>
                          Emaliy Watson
                          <span className="comment-date">
                            - November 13, 2020</span>
                        </h5>
                        <div className="rating">
                          <i className="fas fa-star"></i>
                          <i className="fas fa-star"></i>
                          <i className="fas fa-star"></i>
                          <i className="fas fa-star"></i>
                          <i className="fas fa-star"></i>
                        </div>
                      </div>
                      <p>
                        Cramond Leopard &amp; Pythong Print Anorak Jacket In
                        Beige but also the leap into electronic typesetting,
                        remaining.
                      </p>
                    </div>
                  </div>
                </li>
              </ul>
            </div>
          </div>
          <div className="col-lg-6">
            <div className="product-review-form">
              <p>
                Your email address will not be published. Required fields are
                marked *
              </p>
              <form action="#">
                <div className="rising-star mb-3">
                  <h5>Your Rating</h5>
                  <input id="ratingContinuous" style={{width: "100%"}} />
                </div>

                <div className="form-grp">
                  <label htmlFor="message">YOUR REVIEW *</label>
                  <textarea name="message" id="message"></textarea>
                </div>
                <div className="row">
                  <div className="col-sm-6">
                    <div className="form-grp">
                      <label htmlFor="uea">YOUR NAME *</label>
                      <input type="text" id="uea" />
                    </div>
                  </div>
                  <div className="col-sm-6">
                    <div className="form-grp">
                      <label htmlFor="email">YOUR Email *</label>
                      <input type="email" id="email" />
                    </div>
                  </div>
                </div>
                <button type="submit" className="product_details_btn">SUBMIT</button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
    );
};

export default ProductReview;