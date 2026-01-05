import { useState } from 'react';
import './App.css';

function App() {
  const [name, setName] = useState('rohan yadav');
  const [email, setEmail] = useState('email@somewhere.com');
  const [phoneNumber, setPhoneNumber] = useState('9876543210');

  console.clear();
  console.log({ name, email, phoneNumber });

  return (
    <>
      <main className='wrapper'>
        <form
          className='form basicInfo'
          onSubmit={(e) => {
            e.preventDefault();
          }}
        >
          <label htmlFor='name'>Full Name</label>
          <input
            type='text'
            id='name'
            name='name'
            placeholder={name}
            onChange={(e) => setName(e.target.value)}
          />
          <br />
          <label htmlFor='email'>Email Address</label>
          <input
            type='email'
            name='email'
            id='email'
            placeholder={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <br />
          <label htmlFor='phoneNumber'>Phone Number</label>
          <input
            type='number'
            id='phoneNumber'
            name='phoneNumber'
            placeholder={phoneNumber}
            onChange={(e) => setPhoneNumber(e.target.value)}
          />
        </form>

        <article className='cv'>
          <section className='basicInfo'>
            <h1>{name}</h1>
            <ul>
              <li>{email}</li>
              <li>{phoneNumber}</li>
            </ul>
          </section>
        </article>
      </main>
    </>
  );
}

export default App;
