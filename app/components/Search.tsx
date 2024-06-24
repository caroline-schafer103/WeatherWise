'use client';
import Link from 'next/link';
import React, { useState, ChangeEvent, KeyboardEvent } from 'react';
import { FaCalendarAlt, FaMapMarkerAlt, FaCog } from 'react-icons/fa';

type SearchProps = {
  setSearch: React.Dispatch<React.SetStateAction<string>>;
  search: string;
  handleEnter: (value: string) => void;
};
const Search = ({ setSearch, search, handleEnter }: SearchProps) => {
  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      setSearch(event.currentTarget.value);
      handleEnter(event.currentTarget.value);
    }
  };

  const handleInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    setSearch(event.target.value);
  };

  return (
        <div className="searchContainer">
          <input
            type="text"
            placeholder="Search"
            className="search-input"
            value={search}
            onChange={handleInputChange}
            onKeyDown={handleKeyDown}
          />
        </div>
  );
};

export default Search;
