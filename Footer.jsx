import React from 'react';
import './Footer.css';
import { FaFacebookF } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa6";
import { FaLinkedinIn } from "react-icons/fa";
import { CiTwitter } from "react-icons/ci";
import us from "/src/assets/Images/us.png";
import uk from "/src/assets/Images/uk.png";
import canada from "/src/assets/Images/canada.png";

const Footer = () => {
  return (
    <div className='footer'>
      <div className='footer1'>
        <div className='company'>
          <p className='p39'>Company</p>
          <p>About Us</p>
          <p>Why Choose Us</p>
          <p>Team</p>
          <p>Pricing & Plans</p>
          <p>Contacts</p>
          <p>Investors</p>
        </div>
        <div className='company'>
          <p className='p39'>Services</p>
          <p>Web Design & Development</p>
          <p>Why Choose Us</p>
          <p>Specialized SEO Services</p>
          <p>Specialized Social Services</p>
          <p>Specialized Graphics Services</p>
          <p>Investors</p>
        </div>
        <div className='resource'>
          <p className='p39'>Resources</p>
          <p>Portfolio</p>
          <p>Terms of Services</p>
          <p>Help & FAQ</p>
          <p>Contact Us</p>
          <p>Site Map</p>
          <button className='btn7'>Follow Us</button>
          <div>
            <button className='btn8'><p><FaFacebookF /></p></button>
            <button className='btn8'><p><FaInstagram /></p></button>
            <button className='btn8'><p><FaLinkedinIn /></p></button>
            <button className='btn8'><p><CiTwitter /></p></button>
          </div>
        </div>
      </div>
      <div className='flags'>
        <div className='usa'>
          <img src={us} className='us'/>
          <p>USA:</p>
          <p>1st Avenue, SW, Hickory,NC, USA Email: info@thedigitalimpacts.com</p>
        </div>
        <div className='usa'>
          <img src={uk} className='uk'/>
          <p>UK:</p>
          <p>Oldham Greater Manchester, United Kingdom Email: info@thedigitalimpacts.com</p>
        </div>
        <div className='usa'>
          <img src={canada} className='can'/>
          <p>Canada:</p>
          <p>92 Avenue, Surrey, BC, Canada Email: info@thedigitalimpacts.com</p>
        </div>
      </div>
      <hr className='hr2'/>
      <p className='p40'>Copyright © 2022 The Digital Impacts. All rights reserved</p>
    </div>
  );
};

export default Footer;
