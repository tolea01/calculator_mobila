import React from 'react';
import CreateOrderStyles from './CreateOrder.css';
import {Button, Container, Form, Row, Table} from "react-bootstrap";
import {FaUserEdit} from "react-icons/fa";
import {MdAddBox} from "react-icons/md";

const CreateOrder = () => {
  return (
    <section className="create-order">
      <Container fluid='xl'>
        <h2 className="mb-3">Crează comanda</h2>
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

        <Row className="m-0">
          <Table responsive="xl" className="table caption-top table-bordered">
            <caption>Materiale</caption>
            <thead className="text-center table-primary">
            <tr>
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
              {Array.from({length: 10}, (_, index) => (
                <td key={index}>
                  <Form.Control type="number" size="sm"/>
                </td>
              ))}
            </tr>
            </tbody>
          </Table>
          <h4 className="text-end">Total: 200</h4>
        </Row>

        <Row className="m-0">
          <Table responsive="xl" className="table caption-top table-bordered">
            <caption>Lucrări</caption>
            <thead className="text-center table-primary">
            <tr>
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
              {Array.from({length: 9}, (_, index) => (
                <td key={index}>
                  <Form.Control type="number" size="sm"/>
                </td>
              ))}
            </tr>
            </tbody>
          </Table>
          <h4 className="text-end">Total: 200</h4>
        </Row>

        <Row className="m-0">
          <Table responsive="xl" className="table caption-top table-bordered">
            <caption>Alte checluieli</caption>
            <thead className="text-center table-primary">
            <tr>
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
              {Array.from({length: 6}, (_, index) => (
                <td key={index}>
                  <Form.Control type="number" size="sm"/>
                </td>
              ))}
            </tr>
            </tbody>
          </Table>
          <h4 className="text-end">Total: 200</h4>
        </Row>
        <Row className="m-0">
          <h3 className="text-end">Spre plata: 2000</h3>
        </Row>
      </Container>
    </section>
  );
};

export default CreateOrder;