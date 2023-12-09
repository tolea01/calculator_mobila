import React from 'react';
import { FaPlus } from 'react-icons/fa';
import { Button } from 'react-bootstrap';

const AddButton = (props) => {
  return (
    <Button
      className='search-button d-flex justify-content-center align-items-center'
      variant='primary'
      onClick={props.onClick}
    >
      <FaPlus className='me-2' /> Adaugă
    </Button>
  );
};

export default AddButton;
