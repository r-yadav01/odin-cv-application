import { formatDate } from './utils';

function EducationInfo({
  startDate,
  endDate,
  address,
  schoolName,
  qualificationTitle,
}) {
  startDate = startDate || '2008-12-31';
  endDate = endDate || '2008-12-31';
  address = address || 'New Delhi, India';
  schoolName = schoolName || 'IIT Delhi';
  qualificationTitle = qualificationTitle || 'B.Tech Computer Science';

  return (
    <article>
      <div>
        <time dateTime={startDate}>{formatDate(startDate)}</time> –{' '}
        <time dateTime={endDate}>{formatDate(endDate)}</time>
      </div>

      <div>
        <strong>{schoolName}</strong>
        <br />
        <span>{qualificationTitle}</span>
        <br />
        <span>{address}</span>
      </div>
    </article>
  );
}

export default EducationInfo;
