import React from 'react';
import { FaGears } from "react-icons/fa6";
import { FaSpaceAwesome } from "react-icons/fa6";
import { FcPhotoReel } from "react-icons/fc";
import { TbWallpaper } from "react-icons/tb";
import { GiLindenLeaf } from "react-icons/gi";
import { BiBuildingHouse } from "react-icons/bi";
import { HiOutlineDesktopComputer } from "react-icons/hi";
import { SiElectron } from "react-icons/si";
import { FaPeopleCarryBox } from "react-icons/fa6";
import { MdHealthAndSafety } from "react-icons/md";
import { TbCloudNetwork } from "react-icons/tb";

import './Services.css';

const Services = () => {
  return (
    <div className="service">
      <div className='para1'>
        <p className='p7'>We Provide The Best</p>
        <p className='p8'>Services With Our</p>
        <p className='p9'>Developers</p>
      </div>

      <div className='btnA'>
        <button className='btn'><p className='p10'>Digital Marketing</p><p className='gear'><FaGears /></p>
          <p className='p10a'>The Digital Impacts have compiled a list of the best digital marketing companies in the world.</p></button>
        <button className='btn3'><p className='p11'>Web Development</p><p className='space'><FaSpaceAwesome />
        </p><p className='p11a'>Web design services comprise the process of user interface (UI) and user experience (UX) design of any web-based solution.</p></button>
        <button className='btn4'><p className='p12'>Graphic Designing</p><p className='reel'><FcPhotoReel /></p><p className='p12a'>Create visual concepts to communicate ideas that inspire and captivate consumers, creative thinking, an aptitude towards art and design</p></button>
      </div>
      <div className='btnB'>
        <button className='btn5'><p className='p13'>Content Writter</p><p className='paper'><TbWallpaper /></p><p className='p13a'>That content can include blog posts, video or podcast scripts, ebooks or whitepapers, press releases, product category descriptions, landing page or social media</p></button>
        <button className='btn6'><p className='p14'>Digital Marketing</p><p className='leaf'><GiLindenLeaf />
        </p><p className='p14a'>Help search engines find, crawl, and index your content efficiently. The website can become easily findable, more relevant and popular towards user search querie.</p></button>
      </div>
      <div>
        <div className='para2'>
          <p className='p15'>Industries We</p><p className='p15a'>Work With</p>
        </div>
        <div>
          <p className='p16'>We work as a technology partner for various industries
            Our expertise can be applied to the specific demands
            and nuances in your industry.</p>
        </div>

          <div className='logos'>
            <div className='logosA'>
              <p className='p17'><BiBuildingHouse /></p><p className='p17a'>Real Estate</p>
            </div>
            <div>
              <p className='p18'><HiOutlineDesktopComputer /></p><p className='p18a'>Education</p>
            </div>
            <div>
              <p  className='p19'><SiElectron /></p><p className='p19a'>Commerce</p>
            </div> 
          </div>
          <div className='logos1'>
            <div>
              <p className='p20'><FaPeopleCarryBox /></p><p className='p20a'>Hospitality</p>
              </div>
            <div>
              <p className='p21'><MdHealthAndSafety /></p><p className='p21a'>HealthCare</p>
            </div>
            <div>
              <p className='p22'><TbCloudNetwork /></p><p className='p22a'>Fintech</p>
            </div>
          </div>

        </div>
      </div>
  );
};

export default Services;
