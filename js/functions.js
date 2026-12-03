/* eslint-disable no-unused-vars */
function isMeetingInWorkday(workdayStart, workdayEnd, meetingStart, meetingDuration) {
  const toMinutes = (time) => {
    const [hours, minutes] = time.split(':').map(Number);
    return hours * 60 + minutes;
  };

  const startWork = toMinutes(workdayStart);
  const endWork = toMinutes(workdayEnd);
  const startMeeting = toMinutes(meetingStart);
  const endMeeting = startMeeting + meetingDuration;

  return startMeeting >= startWork && endMeeting <= endWork;
}

function checkLength(string, maxLength) {
  return string.length <= maxLength;
}

function isPalindrome(string) {
  const normalized = string.toLowerCase().replaceAll(' ', '');
  const reversed = normalized.split('').reverse().join('');
  return normalized === reversed;
}
