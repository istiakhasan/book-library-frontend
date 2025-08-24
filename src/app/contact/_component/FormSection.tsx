
"use client"
import dynamic from "next/dynamic";
import SimpleGoogleMap from "./MapComponent";

const FormSection = () => {
    return (
           <section className="contact-area py-5">
        <div className="container">
            <div className="row justify-content-center">
                <div className="col-xl-5 col-lg-7 col-md-9">
                    <div className="contact-title text-center mb-5">
                        <div className="section-title text-center">
                            <span className="sub-title">LET’S TALK</span>
                            <h2 className="title">Send Us a Massage</h2>
                        </div>
                        <p>We are always happy to talk with you. Be sure to write to us if you have any
                            questions or need help and support.</p>
                    </div>
                </div>
            </div>
            <div className="contact-wrap-padding">
                <div className="row">
                    <div className="col-lg-6 mb-3">
                        <div className="contact-form">
                            <form action="#">
                                <div className="row">
                                    <div className="col-sm-6">
                                        <div className="form-grp">
                                            <input type="text" placeholder="First Name*" />
                                            <i className="far fa-user"></i>
                                        </div>
                                    </div>
                                    <div className="col-sm-6">
                                        <div className="form-grp">
                                            <input type="text" placeholder="Last Name*" />
                                            <i className="far fa-user"></i>
                                        </div>
                                    </div>
                                    <div className="col-sm-6">
                                        <div className="form-grp">
                                            <input type="email"  placeholder="Your Email*" />
                                            <i className="far fa-envelope"></i>
                                        </div>
                                    </div>
                                    <div className="col-sm-6">
                                        <div className="form-grp">
                                            <input type="text" placeholder="Phone*" />
                                            <i className="fas fa-mobile-alt"></i>
                                        </div>
                                    </div>
                                </div>
                                <textarea name="message" id="message" placeholder="Enter Your Massage"></textarea>
                                <button type="submit" className="btn">submit</button>
                            </form>
                        </div>
                    </div>
                    <div className="col-lg-6">
                    <SimpleGoogleMap />
                    </div>
                </div>
            </div>
        </div>
    </section>
    );
};

export default FormSection;