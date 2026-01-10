function formatDate(inputtedDate = '2025-12-31') {
  const [year, month] = inputtedDate.split('-');

  const dateObj = new Date(year, month - 1);

  const formatter = new Intl.DateTimeFormat('en-US', {
    month: 'long',
    year: 'numeric',
  });

  const formattedDate = formatter.format(dateObj);

  return formattedDate;
}

export { formatDate };
