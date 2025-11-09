import React from 'react';
import './Map.css';
import img1 from '/src/assets/Images/img1.jpg';
import { BsFillTelephoneFill } from "react-icons/bs";
import { FaRegEnvelope } from "react-icons/fa";

const Map = () => {
    return (
        <div className='map'>
            <div className='name'>
                <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7050398.57309783!2d68.9966984!3d30.36295725!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38db52d2f8fd751f%3A0x46b7a1f7e614925c!2sPakistan!5e0!3m2!1sen!2s!4v1762696780389!5m2!1sen!2s" width="600" height="450"
                    allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
                <div className='num'>
                    <p className='log'><BsFillTelephoneFill /></p>
                    <div>
                        <p>+447424997026</p>
                        <p>+447900190002</p>
                    </div>
                    <p className='log'><FaRegEnvelope /></p>
                    <div>
                        <p>info@thedigitalimpacts.com</p>
                    </div>
                </div>
            </div>
            <div>
                <div className='input'>
                <p className='text2a'>Name</p>
                <input type="text" />
                <p className='text2a'>Surname</p>
                <input type="text" />
                <p className='text2a'>Email</p>
                <input type="email" />
                <p className='text2a'>Contact Number</p>
                <input type="number" />
                <button className='submit'>Submit</button>
            </div>
            </div>

            
        </div>
    );
};

export default Map;