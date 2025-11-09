import React from 'react';
import './Home.css';
import img1 from '/src/assets/Images/img1.jpg';
import { BsFillTelephoneFill } from "react-icons/bs";
import { FaRegEnvelope } from "react-icons/fa";

const Home = () => {
  return (
    <div className="home">
      <div className="home1">
        <div className="image">
          <img src={img1} alt="Digital Marketing" />
        </div>

        <div className="text">
          <p className='p1'>We are full Services</p>
          <p className='p2'>Digital Marketing Agency.</p>
          <p className='p3'>Welcome to the Digital Impacts</p>
          <hr className='hra' />
          <div className='texta'>
            <p className='p4'>We partner with our clients with a team of professionals, we are able to provide</p>
            <p className='p5'>the best on our side. We strive to be leaders in digital marketing services worldwide</p>
            <p className='p6'>by revolutionizing the industry and setting new standards of professionalism and success.</p>
          </div>
          <button className='btn2'>Message Us Now</button>
        </div>
      </div>
    </div>
  );
};

export default Home;