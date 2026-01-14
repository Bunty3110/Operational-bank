'use strict';

/////////////////////////////////////////////////
/////////////////////////////////////////////////

const account1 = {
  owner: 'Praveen Pardhi',
  movements: [200, 455.23, -306.5, 25000, -642.21, -133.9, 79.97, 1300],
  interestRate: 0.02, // %
  pin: 2307,

  movementsDates: [
    '2025-11-18T21:31:17.178Z',
    '2025-12-23T07:42:02.383Z',
    '2025-01-28T09:15:04.904Z',
    '2025-04-01T10:17:24.185Z',
    '2025-05-08T14:11:59.604Z',
    '2025-05-27T17:01:17.194Z',
    '2025-07-11T23:36:17.929Z',
    '2025-07-12T10:51:36.790Z',
  ],

  locale: 'pt-PT', // de-DE
};

const account2 = {
  owner: 'Vaibhav Phalkey',
  movements: [5000, 3400, -150, -790, -3210, -1000, 8500, -30],
  interestRate: 0.015,
  pin: 2307,

  movementsDates: [
    '2025-11-01T13:15:33.035Z',
    '2025-11-30T09:48:16.867Z',
    '2025-12-25T06:04:23.907Z',
    '2025-01-25T14:18:46.235Z',
    '2025-02-05T16:33:06.386Z',
    '2025-04-10T14:43:26.374Z',
    '2025-06-25T18:49:59.371Z',
    '2025-07-26T12:01:20.894Z',
  ],
  currency: 'USD',
  locale: 'en-US',
};
const account3 = {
  owner: 'Yash Jagadamwar',
  movements: [200, 455.23, -306.5, 25000, -642.21, -133.9, 79.97, 1300],
  interestRate: 0.002, // %
  pin: 2307,

  movementsDates: [
    '2025-11-18T21:31:17.178Z',
    '2025-12-23T07:42:02.383Z',
    '2025-01-28T09:15:04.904Z',
    '2025-04-01T10:17:24.185Z',
    '2025-05-08T14:11:59.604Z',
    '2025-05-27T17:01:17.194Z',
    '2025-07-11T23:36:17.929Z',
    '2025-07-12T10:51:36.790Z',
  ],

  locale: 'pt-PT', // de-DE
};
const account4 = {
  owner: 'Twinkle Dadwe',
  movements: [200, 455.23, -306.5, 25000, -642.21, -133.9, 79.97, 1300],
  interestRate: 0.002, // %
  pin: 2307,

  movementsDates: [
    '2025-11-18T21:31:17.178Z',
    '2025-12-23T07:42:02.383Z',
    '2025-01-28T09:15:04.904Z',
    '2025-04-01T10:17:24.185Z',
    '2025-05-08T14:11:59.604Z',
    '2025-05-27T17:01:17.194Z',
    '2025-07-11T23:36:17.929Z',
    '2025-07-12T10:51:36.790Z',
  ],

  locale: 'pt-PT', // de-DE
};
const account5 = {
  owner: 'Pallavi Rathod',
  movements: [4300, 421000, 1700, 5320, 3724, 73426, 66590, 5435],
  interestRate: 0.02, // %
  pin: 2307,

  movementsDates: [
    '2025-11-18T21:31:17.178Z',
    '2025-12-23T07:42:02.383Z',
    '2025-01-28T09:15:04.904Z',
    '2025-04-01T10:17:24.185Z',
    '2025-05-08T14:11:59.604Z',
    '2025-05-27T17:01:17.194Z',
    '2025-07-11T23:36:17.929Z',
    '2025-07-12T10:51:36.790Z',
  ],

  locale: 'pt-PT', // de-DE
};

const accounts = [account1, account2, account3, account4, account5];

/////////////////////////////////////////////////
// Elements
const labelWelcome = document.querySelector('.welcome');
const labelDate = document.querySelector('.date');
const labelBalance = document.querySelector('.balance__value');
const labelSumIn = document.querySelector('.summary__value--in');
const labelSumOut = document.querySelector('.summary__value--out');
const labelSumInterest = document.querySelector('.summary__value--interest');
const labelTimer = document.querySelector('.timer');

const containerApp = document.querySelector('.app');
const containerMovements = document.querySelector('.movements');

const btnLogin = document.querySelector('.login__btn');
const btnTransfer = document.querySelector('.form__btn--transfer');
const btnLoan = document.querySelector('.form__btn--loan');
const btnClose = document.querySelector('.form__btn--close');
const btnSort = document.querySelector('.btn--sort');

const inputLoginUsername = document.querySelector('.login__input--user');
const inputLoginPin = document.querySelector('.login__input--pin');
const inputTransferTo = document.querySelector('.form__input--to');
const inputTransferAmount = document.querySelector('.form__input--amount');
const inputLoanAmount = document.querySelector('.form__input--loan-amount');
const inputCloseUsername = document.querySelector('.form__input--user');
const inputClosePin = document.querySelector('.form__input--pin');

/////////////////////////////////////////////////

const formatDate = function (date) {
  const calcDaysPassed = (date1, date2) =>
    Math.round(Math.abs(date1 - date2) / (1000 * 60 * 60 * 24));
  const dayPassed = calcDaysPassed(new Date(), date);
  if (dayPassed === 0) return `Today`;
  if (dayPassed === 1) return `Yesteday`;
  if (dayPassed < 7) return `${dayPassed} days ago`;
  else {
    const day = `${date.getDate()}`.padStart(2, 0);
    const year = `${date.getFullYear()}`;
    const month = `${date.getMonth() + 1}`.padStart(2, 0);
    return `${day}/${month}/${year}`;
  }
};
const formatCur = function (value) {
  return new Intl.NumberFormat('en-GB', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(value);
};

const displayMovements = function (acc, sort = false) {
  containerMovements.innerHTML = '';
  const movs = sort
    ? acc.movements.slice().sort((a, b) => a - b)
    : acc.movements;
  movs.forEach(function (mov, i) {
    const date = new Date(acc.movementsDates[i]);
    const displayDate = formatDate(date);
    const formattedMov = formatCur(mov);
    const type = mov < 0 ? 'withdrawal' : 'deposit';
    const html = `<div class="movements__row">
          
          <div class="movements__type movements__type--${type}">${type}</div>
          <div class="movements__date">${displayDate}</div>
          <div class="movements__value">${formattedMov}</div>
        </div>`;
    containerMovements.insertAdjacentHTML('afterbegin', html);
  });
};

const calcDisplayBalance = function (acc) {
  acc.balance = acc.movements.reduce((acc, mov) => acc + mov, 0);
  console.log(acc.balance);
  labelBalance.textContent = `${formatCur(acc.balance)}`;
};
const displaysummarycalc = function (ac) {
  const inc = ac.movements.filter(m => m > 0).reduce((acc, m) => acc + m, 0);
  labelSumIn.textContent = `${formatCur(inc)}`;
  const outc = ac.movements.filter(m => m < 0).reduce((acc, m) => acc + m, 0);
  labelSumOut.textContent = `${formatCur(outc)}`;
  const inter = ac.movements
    .filter(m => m > 0)
    .map(dep => dep * ac.interestRate)
    .reduce((acc, m) => acc + m, 0);
  labelSumInterest.textContent = `${formatCur(inter)}`;
};

const usrnm = function (acc) {
  acc.forEach(function (id) {
    id.username = id.owner
      .toLowerCase()
      .split(' ')
      .map(name => name[0])
      .join('');
  });
};
usrnm(accounts);
const uiUpdate = function (acc) {
  displayMovements(acc);
  calcDisplayBalance(acc);
  displaysummarycalc(acc);
};
console.log(accounts);
const startLogOutTimer = function () {
  const tick = function () {
    const min = String(Math.trunc(time / 60)).padStart(2, 0);
    const sec = String(time % 60).padStart(2, 0);
    labelTimer.textContent = `${min}:${sec}`;

    if (time === 0) {
      labelWelcome.textContent = `Log In`;
      containerApp.style.opacity = 0;
    }
    time--;
  };
  let time = 120;
  tick();
  const timer = setInterval(tick, 1000);
  return timer;
};
let curAcc, timer;

btnLogin.addEventListener('click', function (e) {
  e.preventDefault();
  curAcc = accounts.find(acc => acc.username === inputLoginUsername.value);
  console.log(curAcc);
  if (curAcc?.pin === Number(inputLoginPin.value)) {
    inputLoginUsername.value = inputLoginPin.value = '';
    inputLoginPin.blur();
    inputCloseUsername.value = inputClosePin.value = '';
    containerApp.style.opacity = 100;
    if (timer) clearInterval(timer);
    timer = startLogOutTimer();
    const now = new Date();
    const options = {
      hour: 'numeric',
      minute: 'numeric',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      weekday: 'long',
    };

    labelDate.textContent = new Intl.DateTimeFormat('en-GB', options).format(
      now
    );
    labelWelcome.textContent = `Welcome ${curAcc.owner.split(' ')[0]}`;
    uiUpdate(curAcc);
  }
});
btnTransfer.addEventListener('click', function (e) {
  e.preventDefault();
  const recieverAcc = accounts.find(
    acc => acc.username === inputTransferTo.value
  );
  const amount = Number(inputTransferAmount.value);
  console.log(amount, recieverAcc);
  inputTransferTo.value = inputTransferAmount.value = '';
  inputTransferAmount.blur();
  if (
    amount > 0 &&
    amount <= curAcc.balance &&
    recieverAcc?.username !== curAcc.username
  ) {
    curAcc.movements.push(-amount);
    recieverAcc.movements.push(amount);
    curAcc.movementsDates.push(new Date().toISOString());
    recieverAcc.movementsDates.push(new Date().toISOString());
    console.log(accounts);
    clearInterval(timer);
    timer = startLogOutTimer();
    uiUpdate(curAcc);
  }
});
btnLoan.addEventListener('click', function (e) {
  e.preventDefault();
  const amount = Math.floor(+inputLoanAmount.value);
  if (curAcc.movements.some(mov => mov >= amount / 10)) {
    curAcc.movements.push(amount);
    curAcc.movementsDates.push(new Date().toISOString());
    clearInterval(timer);
    timer = startLogOutTimer();
    uiUpdate(curAcc);
  }
  inputLoanAmount.value = '';
});
btnClose.addEventListener('click', function (e) {
  e.preventDefault();
  if (
    curAcc.username === inputCloseUsername.value &&
    curAcc.pin === Number(inputClosePin.value)
  ) {
    const index = accounts.findIndex(
      acc => acc.username === inputCloseUsername.value
    );

    inputCloseUsername.value = inputClosePin.value = '';
    accounts.splice(index, 1);
    console.log(accounts);
    containerApp.style.opacity = 0;
  }
});
let sorted = false;
btnSort.addEventListener('click', function (e) {
  e.preventDefault();
  displayMovements(curAcc, !sorted);
  sorted = !sorted;
});
