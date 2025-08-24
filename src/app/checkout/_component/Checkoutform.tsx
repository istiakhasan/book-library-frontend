"use client";

import CommonFormInput from "@/components/forms/CommonFormInput";
import CommonFormTextArea from "@/components/forms/GbFormTextArea";
import { RootState } from "@/redux/store";
import { useFormContext } from "react-hook-form";
import { useSelector } from "react-redux";

const CheckoutForm = () => {
  const { cart, total } = useSelector((state: RootState) => state.cart);
  const {setValue}=useFormContext()
  return (
    <section className="checkout-area py-4">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <div className="checkout-wrap">
              <h5 className="title">billing information</h5>
              <div className="checkout-form">
                <div className="row">
                  <div className="col-sm-6">
                    <CommonFormInput name="receiverName" label="Full Name" />
                  </div>
                  <div className="col-sm-6">
                    <CommonFormInput name="receiverPhoneNumber" label="Phone Number" />
                  </div>
                  <div className="col-sm-6">
                    <CommonFormInput name="receiverAddress" label="Address" />
                  </div>
                  <div className="col-sm-6">
                    <CommonFormInput name="phone" label="Email Address" />
                  </div>

                  <div className="col-12">
                    <CommonFormTextArea
                      label="ORDER you have NOTES"
                      name="deliveryNote"
                      placeholder="About Your Special Delivery Notes"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="col-lg-4 col-md-8">
            <aside className="shop-cart-sidebar checkout-sidebar">
              <div className="shop_cart_wraper">
                <h6 className="title">Cart Totals</h6>
                <div className="form">
                  <ul className="p-0">
                    <li>
                      <span>SUBTOTAL</span> ৳ {total}
                    </li>
                    <li>
                      <span>SHIPPING</span>
                      <div className="shop-check-wrap">
                        <div className="custom-control custom-checkbox">
                          <input
                            name="deliveryCharge"
                            type="radio"
                            value={70}
                            onChange={(e)=>{
                              setValue('shippingCharge',e.target.value)
                              
                            }}
                            className="custom-control-input"
                            id="customCheck1"
                          />
                          <label
                            className="custom-control-label"
                            htmlFor="customCheck1"
                          >
                            Inside Dhaka: ৳ 70
                          </label>
                        </div>
                        <div className="custom-control custom-checkbox">
                          <input
                            name="deliveryCharge"
                            type="radio"
                            className="custom-control-input"
                            value={120}
                            id="customCheck2"
                              onChange={(e)=>{
                             setValue('shippingCharge',e.target.value)
                              
                            }}
                          />
                          <label
                            className="custom-control-label"
                            htmlFor="customCheck2"
                          >
                            Outside Dhaka: ৳ 120
                          </label>
                        </div>
                      </div>
                    </li>
                    <li className="cart-total-amount">
                      <span>TOTAL</span>{" "}
                      <span className="amount">৳ {total}</span>
                    </li>
                  </ul>

                  {/* Add tip */}
                  {/* <div className="bank-transfer">
                    <div className="custom-control custom-checkbox">
                      <label className="custom-control-label mb-2" style={{ fontWeight: "bolder" }}>Add Tip</label>
                      <div
                        style={{
                          minHeight: "200px",
                          border: "1px solid #cfcfcf",
                          borderRadius: "4px",
                          overflow: "hidden",
                          background: "#f4f4f4",
                        }}
                      >
                        <span className="p-2 py-3 d-block bg-white text-black">
                          Show your support for the team at kissed by tulips
                        </span>
                        <div className="p-2 py-3">
                          <div  className="btn-group  w-100">
                            {[1, 2, 3].map((_, i) => (
                              <a  key={i} className="btn btn-primary tip_input">
                                <span className="text-black">10%</span>
                                <span className="d-block text-secondary">7.50$</span>
                              </a>
                            ))}
                            <a className="btn btn-primary tip_input active d-flex align-items-center justify-content-center">
                              <span className="text-black">None</span>
                            </a>
                          </div>
                          <div className="d-flex align-items-center gap-2">
                            <div className="d-flex custom_input_wraper flex-grow-1 align-items-center my-2">
                              <input className="custom_tip_input" type="text" placeholder="Custom tip" />
                              <div className="cus_tip_btn">
                                <span>+</span>
                                <span>-</span>
                              </div>
                            </div>
                            <button
                              style={{
                                width: "fit-content",
                                marginTop: 0,
                                color: "black",
                                textTransform: "uppercase",
                                fontSize: 12,
                                border: "1px solid #cfcfcf",
                                padding: "15px 20px",
                                fontWeight: "bolder",
                              }}
                            >
                              Add Tip
                            </button>
                          </div>
                          <span className="p-2 d-block text-black">Thank you, we appreciate it</span>
                          <button
                            className="py-3"
                            style={{ background: "#083DA0", border: "none", color: "#cfcfcf", fontWeight: "bold", marginTop: "10px" }}
                          >
                            Pay Now
                          </button>
                        </div>
                      </div>
                    </div>
                  </div> */}

                  {/* Payment Methods */}
                  {[
                    // { id: "customCheck3", label: "Direct Bank Transfer" },
                    { id: "customCheck4", label: "Cash On Delivery" },
                  ].map((method) => (
                    <div key={method.id} className="bank-transfer">
                      <div className="custom-control custom-checkbox">
                        <input
                          checked
                          type="checkbox"
                          className="custom-control-input"
                          id={method.id}
                        />
                        <label
                          className="custom-control-label"
                          htmlFor={method.id}
                        >
                          {method.label}
                        </label>
                      </div>
                    </div>
                  ))}

                  {/* {[
                    {
                      id: "customCheck5",
                      label: "PayPal",
                      img: "https://themebeyond.com/html/venam/img/images/paypal_logo.png",
                      text: "Pay via PayPal; you can pay with your credit card if you don’t have a PayPal account",
                    },
                    {
                      id: "customCheck6",
                      label: "Payments on Card",
                      img: "https://themebeyond.com/html/venam/img/images/payment_card.png",
                    },
                  ].map((method) => (
                    <div key={method.id} className="paypal-method">
                      <div className="paypal-method-flex">
                        <div className="custom-control custom-checkbox">
                          <input type="checkbox" className="custom-control-input" id={method.id} />
                          <label className="custom-control-label" htmlFor={method.id}>{method.label}</label>
                        </div>
                        <div className="paypal-logo">
                          <img src={method.img} alt="" />
                        </div>
                      </div>
                      {method.text && <p>{method.text}</p>}
                    </div>
                  ))} */}

                  {/* Terms */}
                  <div className="payment-terms">
                    <div className="custom-control custom-checkbox d-flex align-items-start gap-2">
                      <input
                        checked
                        type="checkbox"
                        className="custom-control-input mt-2"
                        id="customCheck7"
                      />
                      <label
                        className="custom-control-label"
                        htmlFor="customCheck7"
                      >
                        I have read and agree to the website terms and
                        conditions
                      </label>
                    </div>
                  </div>

                  <span>
                    <button type="submit" className="checkout_btn">
                      PROCEED TO CHECKOUT
                    </button>
                  </span>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CheckoutForm;
