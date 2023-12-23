import React from 'react';
import { FaPlus } from 'react-icons/fa';
import { Button } from 'react-bootstrap';

const AddButton = (props) => {
  return (
    <Button
      className={props.className}
      variant='primary'
      onClick={props.onClick}
      size={props.size}
    >
      <FaPlus className={props.iconClassName} />
      {props.name}
    </Button>
  );
};

export default AddButton;
