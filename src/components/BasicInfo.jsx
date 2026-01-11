import styles from './BasicInfo.module.css';

function BasicInfo({ name, email, phoneNumber, address }) {
  name = name || 'Jon Doe';
  email = email || 'jon_doe@somedomain.com';
  phoneNumber = phoneNumber || '9876543210';
  address = address || 'Somewhere under the rainbow';

  return (
    <>
      <h3>{name}</h3>

      <div className={styles.address}>
        <div>
          Email: <a href={`mailto:${email}`}>{email}</a>
        </div>
        <div>
          Contact Number: <a href={`tel:+41${phoneNumber}`}>{phoneNumber}</a>
        </div>
        <div>Address: {address}</div>
      </div>
    </>
  );
}

export default BasicInfo;
