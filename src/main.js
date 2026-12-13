import { PREP_TIME } from './js/menu';

const form = document.querySelector('.form');
const orderLog = document.querySelector('.order-log');

const makeOrder = (delay, shouldResolve) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (shouldResolve) {
        resolve(delay);
      } else {
        reject(delay);
      }
    }, delay);
  });
};

function addOrderRow(drinkName) {
  const li = document.createElement('li');
  li.classList.add('row-pending');
  li.textContent = `⏳ ${drinkName} · у роботі…`;
  orderLog.append(li);

  return li;
}

const onFormSubmit = e => {
  e.preventDefault();
  const formData = new FormData(form);
  const drink = formData.get('drink');
  const state = formData.get('state');
  const delay = PREP_TIME[drink];
  const shouldResolve = state === 'fulfilled';
  const row = addOrderRow(drink);

  makeOrder(delay, shouldResolve)
    .then(delay => {
      row.classList.replace('row-pending', 'row-ok');
      row.textContent = `✅ ${drink} · готове · ${delay} ms`;
    })
    .catch(delay => {
      row.classList.replace('row-pending', 'row-err');
      row.textContent = `❌ ${drink} · скасоване · ${delay} ms`;
    })
    .finally(() => {
      row.textContent += ` · ${new Date().toLocaleTimeString('uk-UA')}`;
    });
};

form.addEventListener('submit', onFormSubmit);
