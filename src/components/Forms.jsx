function Forms({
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
}) {
  return (
    <div className='allForms'>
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
        <label htmlFor='email'>Email Address</label>
        <input
          type='email'
          name='email'
          id='email'
          placeholder={email}
          onChange={(e) => setEmail(e.target.value)}
        />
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
        Company Name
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
    </div>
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
