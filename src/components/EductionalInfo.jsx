function EducationInfo({
  startDate = 'Jan 2026',
  endDate = 'Jan 2026',
  address = 'New Delhi, India',
  schoolName = 'IIT Delhi',
  qualificationTitle = 'B.Tech. Computer Science',
}) {
  return (
    <article>
      <div>
        <time dateTime={startDate}>{startDate}</time> –{' '}
        <time dateTime={endDate}>{endDate}</time>
        <br />
        <span>{address}</span>
      </div>

      <div>
        <strong>{schoolName}</strong>
        <br />
        <span>{qualificationTitle}</span>
      </div>
    </article>
  );
}

export default EducationInfo;
