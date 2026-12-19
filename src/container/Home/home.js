import React, { useState, useEffect } from 'react';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Effect from '../../component/Effect';
import Trust from '../../component/Trust';
import Product from '../../component/Products';
import Categories from '../../component/Categories';
import Certificate from '../../component/Certificate';
import { createEnquiryCall, getHomePageData, getProductList } from '../../API/Api';
import HomeBanner from '../../component/HomeBanner';
import BestSellingProduct from '../../component/BestSellingProduct';
import Promo from '../../component/Promo';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import NewlyLaunchProduct from '../../component/NewlyLaunchProduct';

const Home = () => {


    const [homeData, setHomeData] = useState(null);
    console.log("HOme:----", homeData)
    const [allProducts, setAllProducts] = useState([]);
    const [bestSellingProducts, setBestSellingProducts] = useState([]);
    const [NewLaunchProduct, setNewlyLaunchedProducts] = useState([]);
    const [popularProducts, setPopularProducts] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [email, setEmail] = useState('');

    useEffect(() => {
        window.scrollTo({ top: 0, behavior: 'auto' });
    }, []);


    useEffect(() => {
        const fetchData = async () => {
            try {
                setIsLoading(true);

                const homeResponse = await getHomePageData('home_page');
                if (homeResponse.status) {
                    setHomeData(homeResponse.data.json);
                }
                const filters = {
                    collection_id: 'best-selling-products',
                };

                const bestSellingproductList = await getProductList("ddd", filters);
                const bestSelling = bestSellingproductList.data || [];

                setBestSellingProducts(bestSelling);

                const filters1 = {
                    collection_id: 'newly-launched-products',
                };

                const newlyLaunchedproductList = await getProductList("dd", filters1);
                const newlyLaunched = newlyLaunchedproductList.data || [];
                setNewlyLaunchedProducts(newlyLaunched);

                const filters2 = {
                    collection_id: 'popular-products ',
                };

                const popularproductList = await getProductList("ddd", filters2);
                const popular = popularproductList.data || [];

                setPopularProducts(popular);

            } catch (error) {
                console.error("Error fetching data:", error);
            } finally {
                setIsLoading(false);
            }
        };

        fetchData();
    }, []);


    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!email) {
            toast.error("Please enter a valid email.");
            return;
        }

        const enquiryData = {
            email,
            message: "Newsletter Subscription",
        };

        try {
            const response = await createEnquiryCall(enquiryData);


            if (response.status === true) {
                toast.success('Thank you for subscribing!');
                setEmail('');
            } else {
                toast.error(response.message || 'Subscription failed. Try again.');
            }
        } catch (error) {
            console.error("Error occurred:", error);
            toast.error('An error occurred. Please try again later.');
        }
    };


    const baseImageUrl = "https://web.rishivallyherbals.com/uploads/page/";
    const faqImages = homeData?.faqs?.faq_multiple_image
        ? homeData.faqs.faq_multiple_image.split(',').map(fileName => baseImageUrl + fileName.trim())
        : [];

    if (isLoading) {
        return <div>Loading...</div>;
    }

    return (
        <div className="home-page">
            <HomeBanner />
            <Categories />
            {/* <Product 
               products={popularProducts}
               title={homeData?.popular_product?.name || ""}
               description={homeData?.popular_product?.description || ""}/> */}

            <Promo />
            {/* <NewLaunchProduct
                products={newlyLaunchedProducts}
                title={homeData?.newly_launched?.name || ""}
                description={homeData?.newly_launched?.description || ""}
            /> */}

            {/* <BestSellingProduct
                products={bestSellingProducts}
                title={homeData?.best_selling?.name || ""}
                description={homeData?.best_selling?.description || ""}
            /> */}
            {/* <NewLaunchProduct /> */}
            <NewlyLaunchProduct />
            <BestSellingProduct />
            <Trust />
            <Effect images={faqImages} />

            <section className="contacts section">
                <div className="container">
                    <div className="contacts_header custom-main-padding">
                        <h2 className="contacts_header-title">Have any Queries?</h2>
                        <p className="contacts_header-text">
                            We're here to assist you with all your questions and provide the support you need for a seamless experience
                        </p>
                    </div>
                    <ul className="contacts_cards d-md-flex flex-wrap custom-main-padding">
                        <li className="contacts_cards-item col-md-6 col-xl-4" data-order="1">
                            <div className="contacts_cards-item_wrapper d-xl-flex flex-column justify-content-between">
                                <h4 className="title">Our Office Location</h4>
                                <div className="info flex-grow-1 flex-xxl-grow-0 d-flex flex-column flex-sm-row align-items-center">
                                    <i className="icon-location icon"></i>
                                    <div className="address">
                                        <p><strong>Head Office:</strong> Ahmedabad, Gujarat</p>
                                        <p><strong>Corporate Office:</strong> Delhi</p>
                                        <p><strong>Zonal Office:</strong> Patna</p>
                                    </div>
                                </div>

                                <p className="text">
                                    Visit our office at the given address for any assistance. We’re happy to welcome you and help with your queries.                                </p>
                            </div>
                        </li>
                        <li className="contacts_cards-item col-md-6 col-xl-4" data-order="2">
                            <div className="contacts_cards-item_wrapper">
                                <h4 className="title">Get your queries resolved about?</h4>
                                <ul className="list">
                                    <li className="list-item d-flex align-items-center">
                                        <i className="icon-check icon"></i>
                                        Product Information
                                    </li>
                                    <li className="list-item d-flex align-items-center">
                                        <i className="icon-check icon"></i>
                                        Order Assistance
                                    </li>
                                    <li className="list-item d-flex align-items-center">
                                        <i className="icon-check icon"></i>
                                        Health Recommendations
                                    </li>
                                    <li className="list-item d-flex align-items-center">
                                        <i className="icon-check icon"></i>
                                        Customer Support
                                    </li>
                                </ul>
                            </div>
                        </li>
                        <li className="contacts_cards-item col-md-6 col-xl-4" data-order="3">
                            <div className="contacts_cards-item_wrapper d-xl-flex flex-column justify-content-between">
                                <h4 className="title">Our Phone</h4>
                                <div className="info flex-grow-1 flex-xxl-grow-0 d-flex flex-column flex-sm-row align-items-center">
                                    <i className="icon-call icon"></i>
                                    <div className="wrapper d-flex flex-column align-items-center">
                                        <a className="link" href="tel:+91 7321903555">+91 7321903555</a>
                                    </div>
                                </div>
                                <p className="text">
                                    We're here to assist you with all your questions and provide the support you need for a seamless experience.
                                </p>
                            </div>
                        </li>
                    </ul>
                </div>
            </section>

            <section className="newsletter custom-main-padding" style={{ paddingTop: '45px' }}>
                <div className="container">
                    <div className="wrapper">
                        <div className="newsletter_content">
                            <div className="newsletter_header">
                                <h2 className="newsletter_header-title">Stay Connected with our newsletter</h2>
                                <p className="newsletter_header-text">
                                    Sign up for our newsletter to receive the latest updates, wellness tips, and exclusive offers directly to your inbox
                                </p>
                            </div>
                            <form className="newsletter_form d-sm-flex" data-type="newsletter" action="#" method="post">
                                <input
                                    className="newsletter_form-field field required"
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="Email"
                                />

                                <button className="newsletter_form-btn btn" type="submit" onClick={handleSubmit}>
                                    Send
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </section>

            <Certificate />

        </div>
    );
};

export default Home;