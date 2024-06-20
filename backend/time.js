export default function getCurrentEasternTimeHour() {
    const now = new Date();

    // Create a formatter for Eastern Time
    const options = {
      hour: 'numeric',
      hour12: false,
      timeZone: 'America/New_York',
    };
    const formatter = new Intl.DateTimeFormat('en-US', options);

    // Format the current date and time in Eastern Time and parse the hour
    const easternTimeHour = formatter.formatToParts(now).find(part => part.type === 'hour').value;

    return parseInt(easternTimeHour, 10)-1;
}
