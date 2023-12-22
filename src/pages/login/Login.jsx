import React from 'react';
import LoginPageStyles from './Login.css';
import { Form, Button, Container } from 'react-bootstrap';

const Login = () => {
  return (
    <section className='login'>
      <Container className='d-flex flex-column align-items-center'>
        <h1 className='p-2 login-title'>Loghează-te</h1>

        <Form className='mt-4 login-form'>
          <Form.Group className='mb-4' controlId='formBasicEmail'>
            <Form.Control type='email' placeholder='Numele de utilizator' />
          </Form.Group>

          <Form.Group className='mb-4' controlId='formBasicPassword'>
            <Form.Control type='password' placeholder='Parola' />
          </Form.Group>

          <Button className='login-button' variant='primary w-100' type='submit'>
            Loghează-te
          </Button>
        </Form>
      </Container>
    </section>
  );
};

export default Login;
