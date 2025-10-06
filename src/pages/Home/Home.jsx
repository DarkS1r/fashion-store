import React from 'react';
import { Link } from 'react-router-dom';
import Header from '../../components/Header/Header';

const Home = () => {
    return (
        <main className="main">
            <Header />

            <div className="main_types_row">
                <div className="main_type_bg">
                    <div className="main_type_img-01">
                        <p className="main_sales">30% OFF</p>
                        <Link to="/catalog" className="main_title-link">FOR WOMEN</Link>
                    </div>
                </div>

                <div className="main_type_bg">
                    <div className="main_type_img-02">
                        <p className="main_sales">HOT DEAL</p>
                        <Link to="/catalog" className="main_title-link">FOR MEN</Link>
                    </div>
                </div>

                <div className="main_type_bg">
                    <div className="main_type_img-03">
                        <p className="main_sales">NEW ARRIVALS</p>
                        <Link to="/catalog" className="main_title-link">FOR KIDS</Link>
                    </div>
                </div>
            </div>

            <div className="main_types_width">
                <div className="main_type_bg">
                    <div className="main_type_img-04">
                        <p className="main_sales">LUXIROUS & TRENDY</p>
                        <Link to="/catalog" className="main_title-link">ACCESORIES</Link>
                    </div>
                </div>
            </div>

            <section className="fetured_footer">
                <div className="icon_card">
                    <img src="/icon/free_delivery.svg" alt="" className="icon_img" />
                    <div className="icon_info">
                        <h3 className="icon_title">Free Delivery</h3>
                        <p className="icon_desc">Worldwide delivery on all. Authorit tively morph <br />next generation innov tionwith extensive models.</p>
                    </div>
                </div>
                <div className="icon_card">
                    <img src="/icon/sales_discounts.png" alt="" className="icon_img" />
                    <div className="icon_info">
                        <h3 className="icon_title">Sales & discounts</h3>
                        <p className="icon_desc">Worldwide delivery on all. Authorit tively morph <br />next generation innov tionwith extensive models.</p>
                    </div>
                </div>
                <div className="icon_card">
                    <img src="/icon/quality.png" alt="" className="icon_img" />
                    <div className="icon_info">
                        <h3 className="icon_title">Quality assurance</h3>
                        <p className="icon_desc">Worldwide delivery on all. Authorit tively morph <br />next generation innov tionwith extensive models.</p>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default Home;