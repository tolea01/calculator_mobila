import React from 'react';
import { Button } from 'react-bootstrap';
import { FaMinus } from 'react-icons/fa';

const RemoveButton = (props) => {
  return (
    <Button
      className={props.className}
      variant='danger'
      onClick={props.onClick}
      size={props.size}
    >
      <FaMinus className={props.iconClassName} />
      {props.name}
    </Button>
  );
};

export default RemoveButton;
