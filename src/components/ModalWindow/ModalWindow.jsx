import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import Modal from 'react-bootstrap/Modal';
import ModalWindowStyles from './ModalWindow.css';
import { FaSave } from 'react-icons/fa';

function ModalWindow(props) {
  return (
    <>
      <Modal show={props.show} onHide={props.handleClose} backdrop={'static'}>
        <Modal.Header closeButton>
          <Modal.Title>{props.name}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            {props.inputs.map((input, index) => (
              <div className='mb-3' key={index}>
                {input}
              </div>
            ))}
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant='secondary' onClick={props.handleClose}>
            Închide
          </Button>
          <Button variant='success' onClick={props.handleClose}>
            Salvează <FaSave className='ms-1' />
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}

export default ModalWindow;
