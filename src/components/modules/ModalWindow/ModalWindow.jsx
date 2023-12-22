import React, { cloneElement } from 'react';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';

function ModalWindow(props) {
  return (
    <>
      <Modal show={props.show} onHide={props.handleClose} backdrop={'static'}>
        <Modal.Header closeButton>
          <Modal.Title>{props.name}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {props.message ? <div>{props.message}</div> : cloneElement(props.form)}
        </Modal.Body>
      </Modal>
    </>
  );
}

export default ModalWindow;
