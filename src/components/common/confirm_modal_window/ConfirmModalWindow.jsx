import React from 'react';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import { Alert } from 'react-bootstrap';

function ConfirmWindow({ show, handleClose, name, message, handleConfirmation, error }) {
  return (
    <>
      <Modal show={show} onHide={handleClose} backdrop={'static'}>
        <Modal.Header closeButton>
          <Modal.Title>{name}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {message}
          {error && (
            <Alert className='text-danger mt-2' variant='danger'>
              Eroare!
            </Alert>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant='secondary' onClick={handleClose}>
            Închide
          </Button>
          <Button
            className='d-flex align-items-center'
            variant='success'
            onClick={handleConfirmation}
          >
            Da, sunt sigur
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}

export default ConfirmWindow;
