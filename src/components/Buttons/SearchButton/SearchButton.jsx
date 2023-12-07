import React from 'react';
import SearchButtonStyles from './SearchButton.css';
import { Button } from 'react-bootstrap';
import { FaSearch } from 'react-icons/fa';

const SearchButton = () => {
  return (
    <Button
      className='d-flex justify-content-center align-items-center search-button'
      variant='primary'
    >
      Caută <FaSearch className='ms-2' size={14} />
    </Button>
  );
};

export default SearchButton;
