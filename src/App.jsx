import { useState } from 'react';
import './App.css';

function App() {
  const [name, setName] = useState('rohan yadav');
  const [email, setEmail] = useState('email@somewhere.com');
  const [phoneNumber, setPhoneNumber] = useState('9876543210');
  const [school, setSchool] = useState('falanaCollege');
  const [degree, setDegree] = useState('B.Sc in Entire Political Science');
  const [schoolStart, setSchoolStart] = useState('2026-03');
  const [schoolEnd, setSchoolEnd] = useState('2026-03');
  const [workStart, setWorkStart] = useState();
  const [workEnd, setWorkEnd] = useState();
  const [workPosition, setWorkPosition] = useState();
  const [workCompany, setWorkCompany] = useState();
  const [workDetails, setWorkDetails] = useState();

  // console.clear();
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

        <form className='form'>
          <label htmlFor='schoolName'>School</label>
          <input
            type='text'
            id='schoolName'
            name='school'
            onChange={(e) => {
              setSchool(e.target.value);
            }}
          />

          <label htmlFor='degreeName'>Degree</label>
          <input
            type='text'
            id='degreeName'
            name='degree'
            onChange={(e) => {
              setDegree(e.target.value);
            }}
          />

          <label htmlFor='startDate'>Start Date</label>
          <input
            type='month'
            id='startDate'
            name='schoolStartDate'
            onChange={(e) => {
              const formattedDate = formatDate(e.target.value);
              setSchoolStart(formattedDate);
            }}
          />

          <label htmlFor='endDate'>End Date</label>
          <input
            type='month'
            id='endDate'
            name='schoolEndDate'
            onChange={(e) => {
              const formattedDate = formatDate(e.target.value);
              setSchoolEnd(formattedDate);
            }}
          />
        </form>

        <form className='form'>
          <label htmlFor='companyName'>Company Name</label>
          <input
            type='text'
            id='companyName'
            name='company'
            onChange={(e) => {
              setWorkCompany(e.target.value);
            }}
          />

          <label htmlFor='position'>Position Title</label>
          <input
            type='text'
            id='position'
            name='position'
            onChange={(e) => setWorkPosition(e.target.value)}
          />

          <label htmlFor='startDate'>Start Date</label>
          <input
            type='month'
            id='startDate'
            name='workStartDate'
            onChange={(e) => {
              const formattedDate = formatDate(e.target.value);
              setWorkStart(formattedDate);
            }}
          />

          <label htmlFor='endDate'>End Date</label>
          <input
            type='month'
            id='endDate'
            name='workEndDate'
            onChange={(e) => {
              const formattedDate = formatDate(e.target.value);
              setWorkEnd(formattedDate);
            }}
          />

          <label htmlFor='work'>What Did You Do?</label>
          <textarea
            name='workDetails'
            id='work'
            onChange={(e) => {
              setWorkDetails(e.target.value);
            }}
          ></textarea>
        </form>

        <article className='cv'>
          <section className='basicInfo'>
            <h1>{name}</h1>
            <ul>
              <li>{email}</li>
              <li>{phoneNumber}</li>
            </ul>
          </section>

          <section className='educationInfo'>
            <h2>Educational History</h2>

            <p>
              <time dateTime={schoolStart}>{schoolStart}</time> –{' '}
              <time dateTime={schoolEnd}>{schoolEnd}</time>
            </p>

            <h3>{school}</h3>
            <p>{degree}</p>
            <address>Berlin, Germany</address>
          </section>

          <section>
            <h2>Work History</h2>

            <p>
              <time dateTime={workStart}>{workStart}</time> –{' '}
              <time dateTime={workEnd}>{workEnd}</time>
            </p>

            <p>{workPosition}</p>
            <p>{workCompany}</p>

            <p>{workDetails}</p>
          </section>
        </article>
      </main>
    </>
  );
}

function formatDate(inputtedDate) {
  const [year, month] = inputtedDate.split('-');

  const dateObj = new Date(year, month - 1);

  const formatter = new Intl.DateTimeFormat('en-US', {
    month: 'long',
    year: 'numeric',
  });

  const formattedDate = formatter.format(dateObj);

  return formattedDate;
}

export default App;
