import Link from 'next/link'
import React from 'react'
import { FaCalendarAlt, FaMapMarkerAlt, FaCog } from 'react-icons/fa'

const Navbar = () => (
    <nav>
        <div className='navbar-container'>
            <div className='navbar-left'>
                <h1>Weather Wise</h1>
            </div>
            <div className='navbar-center'>
                <input type='text' placeholder='Search' className='search-input' />
            </div>
            <div className='navbar-right'>
                <Link href='/forecast'>
                    <FaCalendarAlt className='navbar-icon' />
            </Link>
            <button className='icon-button' >
                <FaMapMarkerAlt className='navbar-icon' />
            </button>
            <button className='icon-button' >
                <FaCog className='navbar-icon' />
            </button>
            </div>
        </div>
    </nav>
)

export default Navbar