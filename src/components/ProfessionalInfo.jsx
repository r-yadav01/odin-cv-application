import { formatDate } from './utils';

function ProfessionalInfo({
  startDate = 'Jan 2026',
  endDate = 'Jan 2026',
  companyAddress = 'Earth',
  companyName = 'Another AI startup',
  positionTitle = 'Engineer',
  workInfo = 'Did some enginnering work; oo wait, does that makes me an engineer?? noo waaayy..',
}) {
  return (
    <article>
      <div>
        <time dateTime={startDate}>{formatDate(startDate)}</time> –{' '}
        <time dateTime={endDate}>{formatDate(endDate)}</time>
        <br />
        <span>{companyAddress}</span>
      </div>

      <div>
        <strong>{companyName}</strong>
        <br />
        <span>{positionTitle}</span>
        <p>{workInfo}</p>
      </div>
    </article>
  );
}

export default ProfessionalInfo;
