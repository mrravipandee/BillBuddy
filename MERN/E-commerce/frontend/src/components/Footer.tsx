import React from 'react';
import { assets } from '../assets/assets';

const Footer: React.FC = () => {
    return (
        <footer>
            <div className='flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-sm'>
                <div className="">
                    <img className='mb-5 w-32' src={assets.logo} alt="Company Logo" />
                    <p className='w-full md:w-2/3 text-gray-600'>
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Ipsam sit eum nobis libero accusamus dolor amet aut sapiente enim odio!
                    </p>
                </div>
                <div>
                    <p className='text-xl font-medium mb-5'>Company</p>
                    <ul className='flex flex-col gap-1 text-gray-600'>
                        <li>Home</li>
                        <li>About us</li>
                        <li>Delivery</li>
                        <li>Privacy Policy</li>
                    </ul>
                </div>
                <div className="">
                    <p className='text-xl font-medium mb-5'>Get In Touch</p>
                    <ul className='flex flex-col gap-1 text-gray-600'>
                        <li>+91 12345 567890</li>
                        <li>contact@forever.in</li>
                    </ul>
                </div>
            </div>

            <div className='text-center'>
                <hr className='my-4' />
                <p className='py-5 text-sm text-gray-600'>Copyright 2024 @ forever.in - All Rights Reserved</p>
            </div>
        </footer>
    );
}

export default Footer;
