export function getBookeiScreenshots(lang: string): { schedule: string; dashboard: string } {
  switch (lang) {
    case 'pl':
      return {
        schedule: '/images/bookei-schedule-pl.png?v=4',
        dashboard: '/images/bookei-dashboard-pl.png?v=4',
      };
    case 'en':
      return {
        schedule: '/images/bookei-schedule-en.png?v=4',
        dashboard: '/images/bookei-dashboard-en.png?v=4',
      };
    case 'es':
      return {
        schedule: '/images/bookei-schedule-es.png?v=4',
        dashboard: '/images/bookei-dashboard-es.png?v=4',
      };
    case 'no':
      return {
        schedule: '/images/bookei-schedule-no.png?v=4',
        dashboard: '/images/bookei-dashboard-no.png?v=4',
      };
    default:
      return {
        schedule: '/images/alansm-booking-weekly-schedule.png?v=4',
        dashboard: '/images/alansm-booking-dashboard.png?v=4',
      };
  }
}
