import React from 'react';
import CreateOrderStyles from './CreateOrder.css';
import {Button, Container, Form, Row, Table} from "react-bootstrap";
import {MdAddBox} from "react-icons/md";
import {FaDownload} from "react-icons/fa";
import {FaSave} from "react-icons/fa";
import { FaTrash } from "react-icons/fa";

const CreateOrder = () => {
  const addTableInput = (inputType, length, lastColumnsReadonly) => {
    return Array.from({length: length}, (_, index) => (
      <>
        <td className="text-center" key={index}>
          <input
            type={inputType}
            min={inputType === 'number' ? 0 : undefined}
            className="table-input text-center"
            readOnly={lastColumnsReadonly ? index >= length - lastColumnsReadonly : null}
          />
        </td>
      </>
    ));
  }
  return (
    <section className="create-order">
      <Container fluid='xl'>
        <h2 className="mb-3">Crează comanda</h2>

        <div className="d-flex gap-3 mb-4">
          <Form.Control type="text" placeholder="Client"/>
          <Form.Control type="text" placeholder="Telefon"/>
          <Form.Control type="text" placeholder="Adresa"/>
        </div>

        <Form className="d-flex search-input mb-4">
          <Form.Control
            type="search"
            placeholder="Caută produs..."
            className="me-2"
            aria-label="Search"
          />
          <Button className="search-button" variant="primary">Adaugă</Button>
        </Form>

        <h2 className="mb-3 text-center">Produs1</h2>

        <Row>
          <Table responsive="xl" className="table caption-top table-bordered">
            <caption>Materiale</caption>
            <thead className="text-center table-primary">
            <tr>
              <th></th>
              <th>Detaliu</th>
              <th>Material</th>
              <th>Un.m</th>
              <th>L</th>
              <th>H</th>
              <th>Unități</th>
              <th>Cantitate(1)</th>
              <th>Cantitate(total)</th>
              <th>Preț</th>
              <th>Suma</th>
            </tr>
            </thead>
            <tbody>
            <tr>
              <td>
                <MdAddBox className="add-row-icon" size={20}/>
              </td>
              {addTableInput('text', 2)}
              {addTableInput('number', 8, 2)}
            </tr>
            </tbody>
          </Table>
          <h4 className="text-end">Total: 200</h4>
        </Row>

        <Row>
          <Table responsive="xl" className="table caption-top table-bordered">
            <caption>Lucrări</caption>
            <thead className="text-center table-primary">
            <tr>
              <th></th>
              <th>Lucrare</th>
              <th>Un.m</th>
              <th>L</th>
              <th>H</th>
              <th>Unități</th>
              <th>Cantitate(1)</th>
              <th>Cantitate(total)</th>
              <th>Preț</th>
              <th>Suma</th>
            </tr>
            </thead>
            <tbody>
            <tr>
              <td>
                <MdAddBox className="add-row-icon" size={20}/>
              </td>
              {addTableInput('text', 2)}
              {addTableInput('number', 7, 2)}
            </tr>
            </tbody>
          </Table>
          <h4 className="text-end">Total: 200</h4>
        </Row>

        <Row>
          <Table responsive="xl" className="table caption-top table-bordered">
            <caption>Alte checluieli</caption>
            <thead className="text-center table-primary">
            <tr>
              <th></th>
              <th>Cheltuieli</th>
              <th>Unități</th>
              <th>Cantitate(1)</th>
              <th>Cantitate(total)</th>
              <th>Preț</th>
              <th>Suma</th>
            </tr>
            </thead>
            <tbody>
            <tr>
              <td>
                <MdAddBox className="add-row-icon" size={20}/>
              </td>
              {addTableInput('text', 1)}
              {addTableInput('number', 5, 2)}
            </tr>
            </tbody>
          </Table>
          <h4 className="text-end">Total: 200</h4>
        </Row>

        <h3 className="text-end m-0">Spre plata: 2000</h3>

        <div className="mt-3 d-flex justify-content-end">

          <Button variant="danger">
            <FaTrash/>
          </Button>

          <Button className="mx-3" variant="success">
            <FaSave/>
          </Button>

          <Button variant="primary">
            <FaDownload/>
          </Button>

        </div>
      </Container>
    </section>
  );
};

export default CreateOrder;