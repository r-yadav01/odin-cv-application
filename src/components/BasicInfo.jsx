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
        <a href={`tel:+41${phoneNumber}`}>+44 3245 5521 5521</a>
        <span>{address}</span>
      </address>
    </header>
  );
}

export default BasicInfo;
