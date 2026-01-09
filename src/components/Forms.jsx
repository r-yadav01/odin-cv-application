function Forms({ setFormFields, formFields }) {
  function handleFieldUpdate(e) {
    const { name, value } = e.target;
    const updatedFormFields = { ...formFields, [name]: value };

    setFormFields(updatedFormFields);
  }

  function handleDateUpdate(e) {
    const newValue = e.target.value;
    const formattedDate = formatDate(newValue);

    // e.target.value = newValue;

    console.log({ formattedDate });

    const { name } = e.target;
    const updatedFormFields = { ...formFields, [name]: formattedDate };

    setFormFields(updatedFormFields);
  }

  return (
    <>
      <form
        className='form'
        onSubmit={(e) => {
          e.preventDefault();
        }}
      >
        <label htmlFor='name'>Full Name</label>
        <input
          type='text'
          id='name'
          name='name'
          value={formFields.name}
          placeholder='john doe'
          onChange={handleFieldUpdate}
        />
        <label htmlFor='email'>Email Address</label>
        <input
          type='email'
          name='email'
          id='email'
          value={formFields.email}
          placeholder='example@email.com'
          onChange={handleFieldUpdate}
        />
        <label htmlFor='phoneNumber'>Phone Number</label>
        <input
          type='tel'
          id='phoneNumber'
          name='phoneNumber'
          value={formFields.phoneNumber}
          placeholder='9876543210'
          onChange={handleFieldUpdate}
        />

        <label htmlFor='address'>Address</label>
        <input
          type='text'
          id='address'
          name='address'
          value={formFields.address}
          onChange={handleFieldUpdate}
        />
      </form>

      <form
        className='form'
        onSubmit={(e) => {
          e.preventDefault();
        }}
      >
        <label htmlFor='schoolName'>School</label>
        <input
          type='text'
          id='schoolName'
          name='school'
          value={formFields.school}
          placeholder='your school name'
          onChange={handleFieldUpdate}
        />
        <label htmlFor='degreeName'>Degree</label>
        <input
          type='text'
          id='degreeName'
          name='degree'
          value={formFields.degree}
          placeholder='qualification title'
          onChange={handleFieldUpdate}
        />

        <label htmlFor='startDate'>Start Date</label>
        <input
          type='month'
          id='startDate'
          name='schoolStart'
          // value={formFields.schoolStartDate}
          onChange={handleDateUpdate}
        />
        <label htmlFor='endDate'>End Date</label>
        <input
          type='month'
          id='endDate'
          name='schoolEnd'
          // value={formFields.schoolEndDate}
          onChange={handleDateUpdate}
        />
      </form>

      <form
        className='form'
        onSubmit={(e) => {
          e.preventDefault();
        }}
      >
        <label htmlFor='companyName'>Company Name</label>
        <input
          type='text'
          id='companyName'
          name='workCompany'
          value={formFields.workCompany}
          placeholder='your previous work place'
          onChange={handleFieldUpdate}
        />
        <label htmlFor='position'>Position Title</label>
        <input
          type='text'
          id='position'
          name='workPosition'
          value={formFields.workPosition}
          placeholder='work title'
          onChange={handleFieldUpdate}
        />
        <label htmlFor='startDate'>Start Date</label>
        <input
          type='month'
          id='startDate'
          name='workStart'
          // value={formFields.workStart}
          onChange={handleDateUpdate}
        />
        <label htmlFor='endDate'>End Date</label>
        <input
          type='month'
          id='endDate'
          name='workEnd'
          // value={formFields.workEnd}
          onChange={handleDateUpdate}
        />

        <label htmlFor='company_address'>Company address</label>
        <input
          type='text'
          id='company_address'
          name='workCompanyAddress'
          value={formFields.workCompanyAddress}
          placeholder='company address'
          onChange={handleFieldUpdate}
        />
        <label htmlFor='work'>What Did You Do?</label>
        <textarea
          name='workDetails'
          id='work'
          value={formFields.workDetails}
          placeholder='what did you worked at this company?'
          onChange={handleFieldUpdate}
        ></textarea>
      </form>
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

export default Forms;
