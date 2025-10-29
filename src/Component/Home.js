import React from 'react';
import theImage from './1.jpeg';
import './Home.css';
import theImage2 from './k.jpeg';
import theVideo from './v2.mp4';
class Home extends React.Component {
    render(){
        return (
            <>
            {/* This is the home section */}
            <div className="home" dir="ltr">
                <div className="container text-center mt-5 lead col ">
                        <h1><strong>GLC</strong></h1>
                        <h1>welcome you</h1>
                        <p>
                            Here's an article about GLC for paints in English:

                            GLC Paints: A Leading Manufacturer of High-Quality Coatings

                            GLC Paints is a renowned company in the paint industry, known for producing top-notch coatings that cater to various needs. With a strong presence in the market, GLC has established itself as a trusted brand, delivering innovative solutions for decorative, protective, and industrial applications.

                            History and Evolution

                            GLC's journey began several decades ago, with a focus on providing high-quality paints that meet the evolving demands of the construction and manufacturing sectors. Over the years, the company has expanded its product portfolio, investing in research and development to stay ahead of the curve.

                            Product Range

                            GLC offers an extensive range of paints and coatings, including:

                            1. Decorative Paints: A wide array of colors and finishes for interior and exterior applications.
                            2. Industrial Coatings: Specialized coatings for various industries, such as automotive, aerospace, and construction.
                            3. Protective Coatings: High-performance coatings designed to protect surfaces from corrosion, wear, and tear.

                            Key Features and Benefits

                            GLC's products are known for their:

                            1. Durability: Long-lasting finishes that withstand the test of time.
                            2. Quality: High-grade raw materials and strict quality control measures ensure consistency.
                            3. Innovation: Continuous research and development lead to new and improved products.
                            4. Sustainability: Eco-friendly options and responsible manufacturing practices.

                            Market Presence

                            GLC has a significant presence in various regions, with a strong distribution network and partnerships with leading retailers and contractors. The company's commitment to customer satisfaction and support has earned it a loyal customer base.

                            Conclusion

                            GLC Paints is a reputable manufacturer of high-quality coatings, catering to diverse industries and applications. With a focus on innovation, sustainability, and customer satisfaction, GLC continues to be a leading player in the paint industry.
                        </p>
                </div>
            </div>

            {/* This is the contact section */}
                <div className="container text-center mt-5 lead col ">
                        <div className="row">
                            <div className="col-6" >
                                <img src={theImage} alt="GMC" className=" rounded-circle" style={{height: '20rem'}}/>
                            </div>
                            <div className="col-6" style={{height: '40rem'}}>
                                <h1>Welcome to GLC</h1>
                                <p>
                                    GLC is a leading manufacturer of high-quality paints and coatings, known for its commitment to innovation and sustainability. With a wide range of products designed for various applications, GLC serves both decorative and industrial markets. The company prides itself on delivering durable, eco-friendly solutions that meet the needs of its customers while adhering to strict quality standards.
                                </p>
                            </div>
                        </div>
                </div>

            {/* This is the vedio */}
            <div className="container vedio text-center mt-1">
                <h1>Contact Us</h1>
                <p>If you have any questions or need further information, please feel free to reach out to us.</p>
                <p>You can contact us via email at <a href="https://www.facebook.com/share/17CnaR6pvm/">GO</a></p>
                <p>Alternatively, you can fill out the contact form below and we will get back to you as soon as possible.</p>
                <video width="70%" height="240" controls>
                    <source src={theVideo} type="video/mp4" />
                    Your browser does not support the video tag.
                </video>
            </div> 

            {/* This is the card section */}
                <div className="container">
                    <div className="row">
                        <div className="card col-4 m-2" style={{width: '18rem'}}>
                            <img src={theImage2} className="card-img-top" alt="GMC Card"/> 
                            <div className="card-body">
                                <h5 className="card-title">card</h5>
                                <p className="card-text"></p>
                                <a href="https://www.facebook.com/share/17CnaR6pvm/" className="btn btn-primary">go</a>
                            </div> 
                        </div>
                        <div className="col-8">
                            <p>
                                                                    ow the Program Works

                                        The points collection card program is simple yet effective. Here's a step-by-step overview:

                                        1. Purchase GLC Paints Products: Customers buy GLC Paints products, which include a points collection card or a unique code.
                                        2. Collect Points: Customers collect points by scratching off the silver foil on the card or entering the unique code on the company's website.
                                        3. Redeem Rewards: Customers redeem their points for exciting rewards, such as discounts, free products, or exclusive gifts.

                                        Benefits of the Program

                                        The points collection card program offers numerous benefits to both GLC Paints and its customers:

                                        - Increased Customer Loyalty: The program encourages customers to continue purchasing GLC Paints products to collect points and redeem rewards.
                                        - Customer Engagement: The program fosters a sense of excitement and engagement among customers, who eagerly anticipate collecting points and redeeming rewards.
                                        - Data Collection: The program provides valuable insights into customer purchasing behavior, enabling GLC Paints to refine its marketing strategies.

                                        Impact on Sales and Customer Retention

                                        The points collection card program has a significant impact on sales and customer retention:

                                        - Increased Sales: The program incentivizes customers to purchase more GLC Paints products, leading to increased sales and revenue.
                                        - Improved Customer Retention: The program helps retain customers by offering rewards and encouraging repeat business.

                                        Conclusion

                                        The points collection card program by GLC Paints is an innovative marketing strategy that drives customer loyalty, engagement, and retention. By offering rewards and incentives, GLC Paints encourages customers to continue purchasing its products, ultimately driving business growth and success.

                                        Final Answer: The points collection card program is a successful marketing strategy used by GLC Paints to increase customer loyalty and engagement.

                                        Would you like to know more about loyalty programs or marketing strategies?
                            </p>
                        </div>
                    </div>
                </div>

            {/* This is the footer section */}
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

export default Home;