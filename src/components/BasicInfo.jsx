function BasicInfo({ name, email, phoneNumber, address }) {
  name = name || 'Jon Doe';
  email = email || 'jon_doe@somedomain.com';
  phoneNumber = phoneNumber || '9876543210';
  address = address || "Somewhere on Earth's surface";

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
