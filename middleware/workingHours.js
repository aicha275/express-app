const workingHours = (req, res, next) => {
  const date = new Date();

  const day = date.getDay();
  const hour = date.getHours();

  // Monday = 1, Friday = 5
  const isWeekDay = day >= 1 && day <= 5;

  // Working hours: 9h -> 17h
  const isWorkingHour = hour >= 9 && hour < 17;

  if (isWeekDay && isWorkingHour) {
    next();
  } else {
    res.send(`
      <h1>Application unavailable</h1>
      <p>The web application is only available during working hours.</p>
    `);
  }
};

module.exports = workingHours;