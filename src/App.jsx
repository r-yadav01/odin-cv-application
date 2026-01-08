import { useState } from 'react';
import './App.css';
import BasicInfo from './components/BasicInfo';
import EducationInfo from './components/EductionalInfo';
import ProfessionalInfo from './components/ProfessionalInfo';

function App() {
  const [name, setName] = useState();
  const [email, setEmail] = useState();
  const [phoneNumber, setPhoneNumber] = useState();
  const [school, setSchool] = useState();
  const [degree, setDegree] = useState();
  const [schoolStart, setSchoolStart] = useState();
  const [schoolEnd, setSchoolEnd] = useState();
  const [workStart, setWorkStart] = useState();
  const [workEnd, setWorkEnd] = useState();
  const [workPosition, setWorkPosition] = useState();
  const [workCompany, setWorkCompany] = useState();
  const [workDetails, setWorkDetails] = useState();

  // console.clear();
  console.log({ name, email, phoneNumber });

  const formFieldSetterFns = {
    setName,
    setEmail,
    setPhoneNumber,
    setSchool,
    setDegree,
    setSchoolStart,
    setSchoolEnd,
    setWorkStart,
    setWorkEnd,
    setWorkPosition,
    setWorkCompany,
    setWorkDetails,
  };

  return (
    <>
      <main className='wrapper'>
        <section>
          <Forms {...formFieldSetterFns} />
        </section>
        <section>
          <h2>Educational History</h2>
          <BasicInfo
            name={name}
            email={email}
            phoneNumber={phoneNumber}
          />
        </section>

        <section>
          <h2>Educational Background</h2>
          <EducationInfo />
        </section>

        <section>
          <h2>Work History</h2>
          <ProfessionalInfo />
        </section>
      </main>
    </>
  );
}

export default App;
