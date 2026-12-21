const form = document.querySelector('form');
const device = document.querySelector('#device');
const issue = form.elements.issue;
const details = document.querySelector('#details');
const feedback = document.querySelector('#feedback');
const manual = document.querySelector('#manual');

function resetFeedback() {
  feedback.textContent = '';
  manual.hidden = true;
  document.querySelector('#count').textContent = details.value.length + ' / 500';
}

form.addEventListener('input', resetFeedback);
document.querySelector('#example').onclick = () => {
  if ((device.value || details.value) &&
      !confirm('Replace your current report with the printer example?')) return;
  device.value = 'D203';
  issue.value = 'Printer';
  details.value = 'At 10:15 am, the printer displayed “Paper jam”. Paper is stuck in the main tray and the status light is blinking.';
  resetFeedback();
  details.focus();
};

form.onsubmit = async event => {
  event.preventDefault();
  resetFeedback();
  if (!details.value.trim()) {
    feedback.textContent = 'Describe the problem first.';
    details.focus();
    return;
  }
  const subject = 'Lab A - ' + device.value.trim().toUpperCase() + ' - ' + issue.value;
  const body = subject + '\n\n' + details.value.trim();
  if (event.submitter?.id === 'copy') {
    try {
      await navigator.clipboard.writeText(body);
      feedback.textContent = 'Report copied. You can paste it into a message.';
    } catch {
      manual.hidden = false;
      manual.value = body;
      manual.select();
      feedback.textContent = 'Copy the selected text manually.';
    }
  } else {
    feedback.textContent = 'If your email app did not open, copy the report instead.';
    location.href = 'mailto:helpdesk@example.org?subject=' + encodeURIComponent(subject)
      + '&body=' + encodeURIComponent(body);
  }
};
