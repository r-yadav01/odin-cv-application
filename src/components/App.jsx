import { useState } from 'react';
import styles from './App.module.css';
import Forms from './Forms';
import BasicInfo from './BasicInfo';
import EducationInfo from './EductionalInfo';
import ProfessionalInfo from './ProfessionalInfo';

function App() {
  const [formFields, setFormFields] = useState({
    name: '',
    email: '',
    phoneNumber: '',
    address: '',
    school: '',
    degree: '',
    schoolStart: '2008-12-31',
    schoolEnd: '2008-12-31',
    schoolAddress: '',
    workStart: '2025-01-01',
    workEnd: '2025-01-01',
    workPosition: '',
    workCompany: '',
    workDetails: '',
    workCompanyAddress: '',
  });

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
            <h2>Basic Info</h2>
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
              address={formFields.schoolAddress}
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
