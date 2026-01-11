import { formatDate } from './utils';

function ProfessionalInfo({
  startDate,
  endDate,
  companyAddress,
  companyName,
  positionTitle,
  workInfo,
}) {
  startDate = startDate || '2012-12-31';
  endDate = endDate || '2012-12-31';
  companyAddress = companyAddress || 'Somewhere over the rainbow';
  companyName = companyName || 'Another AI startup';
  positionTitle = positionTitle || 'Software Developer';
  workInfo =
    workInfo ||
    'Did some software modification/creation work; oou wait, does that makes me an engineer?? noo waaayy..';

  return (
    <article>
      <div>
        <time dateTime={startDate}>{formatDate(startDate)}</time> –{' '}
        <time dateTime={endDate}>{formatDate(endDate)}</time>
      </div>

      <div>
        <strong>{companyName}</strong>
        <div>Company location: {companyAddress}</div>
        <div>My role: {positionTitle}</div>
        <p>{workInfo}</p>
      </div>
    </article>
  );
}

export default ProfessionalInfo;
