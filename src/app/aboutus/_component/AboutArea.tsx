/* eslint-disable @next/next/no-img-element */
import React from 'react';

const AboutArea = () => {
    return (
         <section className="about-area py-5">
        <div className="container">
            <div className="row align-items-xl-center">
                <div className="col-lg-6">
                    <div className="about-img">
                        <img style={{objectFit:"cover"}} height={400}  src="https://images.pexels.com/photos/2102416/pexels-photo-2102416.jpeg" alt="" />
                    </div>
                </div>
                <div className="col-lg-6">
                    <div className="about-content">
                        <h4 className="title">Our Story</h4>
                        <p>Lorem Ipsum is simply dummy text of the printing and typesetting indust orem Ipsum has been the industry standard
                        dummy texever since the when anunknown printer took a galley of type and scrambled it to make a type specimen book.</p>
                        <p>Dorem Ipsum is simply dummy consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna
                        aliqua. Ut enim ad minim veniam</p>
                        <div className="our-mission-wrap">
                            <h4 className="title">Mission of Our Creative House</h4>
                            <div className="our-mission-list">
                                <div className="mission-box">
                                    <div className="mission-icon">
                                        <i className="fa-solid fa-sheet-plastic"></i>
                                    </div>
                                    <div className="mission-count">
                                        <h2>324+</h2>
                                        <span>Projects</span>
                                    </div>
                                </div>
                                <div className="mission-box">
                                    <div className="mission-icon">
                                        <i className="fa-solid fa-hand-holding-dollar"></i>
                                    </div>
                                    <div className="mission-count">
                                        <h2>$34M</h2>
                                        <span>Revenue</span>
                                    </div>
                                </div>
                                <div className="mission-box">
                                    <div className="mission-icon">
                                        <i className="fa-solid fa-ribbon"></i>
                                    </div>
                                    <div className="mission-count">
                                        <h2>234+</h2>
                                        <span>Awards</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
      </section>
    );
};

export default AboutArea;