function BasicInfo({
  name = 'Jon Doe',
  email = 'jon_doe@somedomain.com',
  phoneNumber = '9876543210',
  address = "ISS, Near Earth's surface",
}) {
  return (
    <header>
      <h1>{name}</h1>

      <address>
        <a href={`mailto:${email}`}>{email}</a>
        <a href={`tel:+41${phoneNumber}`}>{phoneNumber}</a>
        <span>{address}</span>
      </address>
    </header>
  );
}

export default BasicInfo;
