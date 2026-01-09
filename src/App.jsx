import { useState } from 'react';
import styles from './App.module.css';
import Forms from './components/Forms';
import BasicInfo from './components/BasicInfo';
import EducationInfo from './components/EductionalInfo';
import ProfessionalInfo from './components/ProfessionalInfo';

function App() {
  const [formFields, setFormFields] = useState({
    name: undefined,
    email: undefined,
    phoneNumber: undefined,
    address: undefined,
    school: undefined,
    degree: undefined,
    schoolStart: undefined,
    schoolEnd: undefined,
    workStart: undefined,
    workEnd: undefined,
    workPosition: undefined,
    workCompany: undefined,
    workDetails: undefined,
    workCompanyAddress: undefined,
  });

  // console.clear();
  // console.log({ name, email, phoneNumber });

  return (
    <>
      <main className={styles.wrapper}>
        <section className={styles.forms}>
          <Forms
            setFormFields={setFormFields}
            formFields={formFields}
          />
        </section>

        <div className={styles.cv}>
          <section className={styles.basicInfo}>
            <h2>Educational History</h2>
            <BasicInfo
              name={formFields.name}
              email={formFields.email}
              phoneNumber={formFields.phoneNumber}
              address={formFields.address}
            />
          </section>

          <section className={styles.educationInfo}>
            <h2>Educational Background</h2>
            <EducationInfo
              schoolName={formFields.school}
              qualificationTitle={formFields.degree}
              startDate={formFields.schoolStart}
              endDate={formFields.schoolEnd}
            />
          </section>

          <section className={styles.professionalInfo}>
            <h2>Work History</h2>
            <ProfessionalInfo
              startDate={formFields.workStart}
              endDate={formFields.workEnd}
              companyAddress={formFields.workCompanyAddress}
              positionTitle={formFields.workPosition}
              companyName={formFields.workCompany}
              workInfo={formFields.workDetails}
            />
          </section>
        </div>
      </main>
    </>
  );
}

export default App;
