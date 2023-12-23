import React from 'react';
import SearchButtonStyles from './SearchButton.css';
import { Button } from 'react-bootstrap';
import { FaSearch } from 'react-icons/fa';

const SearchButton = (props) => {
  return (
    <Button
      className='d-flex justify-content-center align-items-center search-button'
      variant='primary'
      onClick={props.onClick}
    >
      Caută
      <FaSearch className='ms-2' size={14} />
    </Button>
  );
};

export default SearchButton;
