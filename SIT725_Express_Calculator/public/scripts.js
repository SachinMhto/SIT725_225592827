const form = document.getElementById('calculator');
const output = document.getElementById('result');
const button = form.querySelector('button');

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  button.disabled = true;
  output.textContent = 'Calculating…';
  const params = new URLSearchParams(new FormData(form));
  try {
    const response = await fetch(`/add?${params.toString()}`);
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || 'Calculation failed.');
    output.textContent = `${data.num1} + ${data.num2} = ${data.result}`;
  } catch (error) {
    output.textContent = `Unable to calculate: ${error.message}`;
  } finally {
    button.disabled = false;
  }
});
