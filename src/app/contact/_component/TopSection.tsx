import React from 'react';

const TopSection = () => {
    return (
         <section className="contact-area primary-bg py-5">
        <div className="container">
            <div className="contact-wrap-padding">
                <div className="row justify-content-center">
                    <div className="col-lg-4 col-md-6 col-sm-8">
                        <div className="contact-info-box text-center mb-30">
                            <div className="contact-box-icon">
                                <i className="fa-solid fa-location-dot"></i>
                            </div>
                            <div className="contact-info-content">
                                <h5>Our Location</h5>
                                <p>W898 RTower Stat, Suite 56 Brockland, CA 9622 United States</p>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-4 col-md-6 col-sm-8">
                        <div className="contact-info-box text-center mb-30">
                            <div className="contact-box-icon">
                                <i className="fa-solid fa-envelope-open-text"></i>
                            </div>
                            <div className="contact-info-content">
                                <h5>Our Email</h5>
                                <p>Email Us: Support@info.Com</p>
                                <p>Vanamsupport.com</p>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-4 col-md-6 col-sm-8">
                        <div className="contact-info-box text-center mb-30">
                            <div className="contact-box-icon">
                                <i className="fa-solid fa-phone-volume"></i>
                            </div>
                            <div className="contact-info-content">
                                <h5>Phone Number</h5>
                                <p>Contacr Numbers: 458-965-3224</p>
                                <p>458-965-3224</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
    );
};

export default TopSection;