import Link from 'next/link'
import React, { useState, ChangeEvent, KeyboardEvent } from 'react'
import { FaCalendarAlt, FaMapMarkerAlt, FaCog } from 'react-icons/fa'

const Navbar = () => {
    const [search, setSearch] = useState<string>('');

    const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
        if (event.key === 'Enter') {
            console.log('Enter key was pressed, Search text: ', search);
        }
    }

    const handleInputChange = (event: ChangeEvent<HTMLInputElement>) => {
        setSearch(event.target.value);
    }

    return (
        <nav>
            <div className='navbar-container'>
                <div className='navbar-left'>
                    <h1>Weather Wise</h1>
                </div>
                <div className='navbar-center'>
                    <input 
                        type='text' 
                        placeholder='Search' 
                        className='search-input' 
                        value={search}
                        onChange={handleInputChange}
                        onKeyDown={handleKeyDown}
                    />
                </div>
                <div className='navbar-right'>
                    <Link href='/forecast'>
                        <a><FaCalendarAlt className='navbar-icon' /></a>
                    </Link>
                    <button className='icon-button'>
                        <FaMapMarkerAlt className='navbar-icon' />
                    </button>
                    <button className='icon-button'>
                        <FaCog className='navbar-icon' />
                    </button>
                </div>
            </div>
        </nav>
    )
}

export default Navbar