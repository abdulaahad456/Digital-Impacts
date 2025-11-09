import React from 'react';
import './Portfolio.css';
import { FaRegNewspaper } from "react-icons/fa6";
import { FaReact } from "react-icons/fa";
import { FaAws } from "react-icons/fa";
import screen from '/src/assets/Images/screen.jpg';


const Portfolio = () => {
    return (
        <div>
            <div>
                <p className='p28'>Projects We've Deliverd</p>
                <p className='p29'>Over the past 10 years, we have designed and built a wide range of high-quality products from scratch.
                    Our team has finished various web and mobile apps related to various spheres including e-learning, healthcare,
                    e-commerce, advertising, augmented reality, action sports, finance and sharing economy.</p>
            </div>
            <div className='revive'>
                <div>
                    <p className='p30'>Industry</p>
                    <p className='p31'>Revive</p>
                    <p className='p30'>Revive Beauty Salon & Institute</p>
                    <div className='paper1'>
                        <p className='logos2'><FaRegNewspaper /></p><p className='p32'>Web Development</p>
                    </div>
                    <div className='paper1'>
                        <p className='logos2'><FaRegNewspaper /></p><p className='p32'>Quality Assurance</p>
                    </div>
                    <div className='logos3'>
                        <p><FaReact /></p>
                        <p><FaAws /></p>
                    </div>
                </div>

                <img src={screen} className='screen' />
            </div>
            <div className='voeux'>
                <img src={screen} className='screen' />
                <div>
                    <p className='p33'>Industry</p>
                    <p className='p34'>Voeux</p>
                    <p className='p35'>Natural Skin Care</p>
                    <div className='paper1'>
                        <p className='logos2'><FaRegNewspaper /></p><p className='p32'>Web Development</p>
                    </div>
                    <div className='paper1'>
                        <p className='logos2'><FaRegNewspaper /></p><p className='p32'>Quality Assurance</p>
                    </div>
                    <div className='logos3'>
                        <p><FaReact /></p>
                        <p><FaAws /></p>
                    </div>
                </div>


            </div>
            <div className='revive'>
                <div>
                    <p className='p30'>Industry</p>
                    <p className='p31'>KINGZ</p>
                    <p className='p30'>Ecommerce Website</p>
                    <div className='paper1'>
                        <p className='logos2'><FaRegNewspaper /></p><p className='p32'>Web Development</p>
                    </div>
                    <div className='paper1'>
                        <p className='logos2'><FaRegNewspaper /></p><p className='p32'>Quality Assurance</p>
                    </div>
                    <div className='logos3'>
                        <p><FaReact /></p>
                        <p><FaAws /></p>
                    </div>
                </div>

                <img src={screen} className='screen' />
            </div>
            <div className='voeux'>
                <img src={screen} className='screen' />
                <div>
                    <p className='p36'>Industry</p>
                    <p className='p37'>UniFresh</p>
                    <p className='p38'>Fruit and Vegetable Retail Store</p>
                    <div className='paper1'>
                        <p className='logos2'><FaRegNewspaper /></p><p className='p32'>Web Development</p>
                    </div>
                    <div className='paper1'>
                        <p className='logos2'><FaRegNewspaper /></p><p className='p32'>Quality Assurance</p>
                    </div>
                    <div className='logos3'>
                        <p><FaReact /></p>
                        <p><FaAws /></p>
                    </div>
                </div>

            </div>
            



        </div>
    );
};

export default Portfolio;