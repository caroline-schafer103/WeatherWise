"use client";
import Link from 'next/link'
import React, { useState, ChangeEvent, KeyboardEvent } from 'react'
import { FaCalendarAlt, FaMapMarkerAlt, FaCog } from 'react-icons/fa'

type NavbarProps = {
    setSearch: React.Dispatch<React.SetStateAction<string>>;
    search: string;
    handleEnter: (value: string) => void;
  };
  const Navbar = ({ setSearch,search,handleEnter }: NavbarProps) => {

    
    const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
        if (event.key === 'Enter') {
          setSearch(event.currentTarget.value);
          handleEnter(event.currentTarget.value);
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
                    <Link href='/forecast' passHref>
                        <FaCalendarAlt className='navbar-icon' />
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