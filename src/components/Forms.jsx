import styles from './Forms.module.css';

function Forms({ setFormFields, formFields }) {
  function handleFieldUpdate(e) {
    const { name, value } = e.target;
    const updatedFormFields = { ...formFields, [name]: value };

    setFormFields(updatedFormFields);
  }

  return (
    <>
      <form
        className={styles.form}
        onSubmit={(e) => {
          e.preventDefault();
        }}
      >
        <fieldset className={styles.basicInfo}>
          <legend>Basic Info</legend>
          <div className={styles.singleField}>
            <label htmlFor='name'>Full Name</label>
            <input
              type='text'
              id='name'
              name='name'
              value={formFields.name}
              placeholder='john doe'
              onChange={handleFieldUpdate}
            />
          </div>
          <div className={styles.singleField}>
            <label htmlFor='email'>Email Address</label>
            <input
              type='email'
              name='email'
              id='email'
              value={formFields.email}
              placeholder='example@email.com'
              onChange={handleFieldUpdate}
            />
          </div>
          <div className={styles.singleField}>
            <label htmlFor='phoneNumber'>Phone Number</label>
            <input
              type='tel'
              id='phoneNumber'
              name='phoneNumber'
              value={formFields.phoneNumber}
              placeholder='9876543210'
              onChange={handleFieldUpdate}
            />
          </div>
          <div className={styles.singleField}>
            <label htmlFor='address'>Address</label>
            <input
              type='text'
              id='address'
              name='address'
              value={formFields.address}
              placeholder='if homeless, can be ignored'
              onChange={handleFieldUpdate}
            />
          </div>
        </fieldset>

        <fieldset className={styles.educationalInfo}>
          <legend>Educational background</legend>
          <div className={styles.singleField}>
            <label htmlFor='schoolName'>School</label>
            <input
              type='text'
              id='schoolName'
              name='school'
              value={formFields.school}
              placeholder='your school name'
              onChange={handleFieldUpdate}
            />
          </div>
          <div className={styles.singleField}>
            <label htmlFor='degreeName'>Degree</label>
            <input
              type='text'
              id='degreeName'
              name='degree'
              value={formFields.degree}
              placeholder='qualification title'
              onChange={handleFieldUpdate}
            />
          </div>
          <div className={styles.singleField}>
            <label htmlFor='startDate'>Start Date</label>
            <input
              type='date'
              id='startDate'
              name='schoolStart'
              value={formFields.schoolStart}
              onChange={handleFieldUpdate}
            />
          </div>
          <div className={styles.singleField}>
            <label htmlFor='endDate'>End Date</label>
            <input
              type='date'
              id='endDate'
              name='schoolEnd'
              value={formFields.schoolEnd}
              onChange={handleFieldUpdate}
            />
          </div>
          <div className={styles.singleField}>
            <label htmlFor='schoolAddress'>School Address</label>
            <input
              type='text'
              id='schoolAddress'
              name='schoolAddress'
              value={formFields.schoolAddress}
              placeholder='where is your school located'
              onChange={handleFieldUpdate}
            />
          </div>
        </fieldset>

        <fieldset className={styles.professionalInfo}>
          <legend>Professional background</legend>
          <div className={styles.singleField}>
            <label htmlFor='companyName'>Company Name</label>
            <input
              type='text'
              id='companyName'
              name='workCompany'
              value={formFields.workCompany}
              placeholder='your previous work place'
              onChange={handleFieldUpdate}
            />
          </div>
          <div className={styles.singleField}>
            <label htmlFor='position'>Position Title</label>
            <input
              type='text'
              id='position'
              name='workPosition'
              value={formFields.workPosition}
              placeholder='your role at this company'
              onChange={handleFieldUpdate}
            />
          </div>
          <div className={styles.singleField}>
            <label htmlFor='startDate'>Start Date</label>
            <input
              type='date'
              id='startDate'
              name='workStart'
              value={formFields.workStart}
              onChange={handleFieldUpdate}
            />
          </div>
          <div className={styles.singleField}>
            <label htmlFor='endDate'>End Date</label>
            <input
              type='date'
              id='endDate'
              name='workEnd'
              value={formFields.workEnd}
              onChange={handleFieldUpdate}
            />
          </div>
          <div className={styles.singleField}>
            <label htmlFor='company_address'>Company address</label>
            <input
              type='text'
              id='company_address'
              name='workCompanyAddress'
              value={formFields.workCompanyAddress}
              placeholder='company address'
              onChange={handleFieldUpdate}
            />
          </div>
          <div className={styles.singleField}>
            <label htmlFor='work'>What Did You Do?</label>
            <textarea
              name='workDetails'
              id='work'
              value={formFields.workDetails}
              placeholder='what did you worked upon at this company?'
              onChange={handleFieldUpdate}
            ></textarea>
          </div>
        </fieldset>
      </form>
    </>
  );
}

export default Forms;
