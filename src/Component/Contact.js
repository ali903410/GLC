import React from 'react';
import theImage from './e.jpg';
import theVideo from './v.mp4';




class Contact extends React.Component {
    render(){
        return (
            <>
            {/* This is the contact section */}
            <div className="container text-center mt-5 lead col">
                <h1>Contact Us</h1>
                <p>If you have any questions or need further information, please feel free to reach out to us.</p>
                <p>You can contact us via email at <a href="https://www.facebook.com/share/17CnaR6pvm/">GO</a></p>
                <p>Alternatively, you can fill out the contact form below and we will get back to you as soon as possible.</p>
                <form>
                    <div className="mb-3">
                        <label htmlFor="name" className="form-label">Name</label>
                        <input type="text" className="form-control" id="name" placeholder="Your Name" required />
                    </div>
                    <div className="mb-3">
                        <label htmlFor="email" className="form-label">Email</label>
                        <input type="email" className="form-control" id="email" placeholder="Your Email" required />
                    </div>
                    <div className="mb-3">
                        <label htmlFor="message" className="form-label">Message</label>
                        <textarea className="form-control" id="message" rows="4" placeholder="Your Message" required></textarea>
                    </div>
                    <button type="submit" className="btn btn-primary">Submit</button>
                </form>
            </div>
                                           
            {/* This is the image section */}    
            <div className="w-100 mt-5">
                <img
                    src={theImage}
                    alt="Contact Us"
                    className="img-fluid w-100"
                    style={{ height: "20rem", objectFit: "cover" }}
                />
            </div>

            {/* This is the video section */}
            <div className="container vedio text-center mt-5">
                <h1>Contact Us</h1>
                <p>If you have any questions or need further information, please feel free to reach out to us.</p>
                <p>You can contact us via email at <a href="https://www.facebook.com/share/17CnaR6pvm/">GO</a></p>
                <p>Alternatively, you can fill out the contact form below and we will get back to you as soon as possible.</p>
                <video width="70%" height="240" controls>
                    <source src={theVideo} type="video/mp4" />
                    Your browser does not support the video tag.
                </video>
            </div>

            {/*  This is the footer section */}
            <footer
            className="w-100 mt-5"
            style={{
                background: 'rgba(61, 148, 136, 0.4)',
                color: '#ffffff98',
                minHeight: '40rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
            }}
            >
                    <div className="container text-center">
                        <h2>About GLC Paints</h2>
                        <p className="lead">
                        GLC Paints is a renowned company in the paint industry, known for producing top-notch coatings that cater to various needs.<br />
                        With a strong presence in the market, GLC has established itself as a trusted brand, delivering innovative solutions for decorative, protective, and industrial applications.<br /><br />
                        <strong>Product Range:</strong><br />
                        - Decorative Paints: A wide array of colors and finishes for interior and exterior applications.<br />
                        - Industrial Coatings: Specialized coatings for various industries, such as automotive, aerospace, and construction.<br />
                        - Protective Coatings: High-performance coatings designed to protect surfaces from corrosion, wear, and tear.<br /><br />
                        <strong>Key Features:</strong><br />
                        Durability, Quality, Innovation, Sustainability.<br /><br />
                        GLC continues to be a leading player in the paint industry.
                        </p>
                    </div>
            </footer>

            </>
        )
    }
}
export default Contact;