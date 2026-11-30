const openbtn = document.querySelector(".openbtn");
const formopen = document.querySelector(".formopen");
const cross = document.querySelector(".cross");
const setting = document.querySelector(".setting");
const settingshow = document.querySelector(".setting-div");
const dashbord = document.querySelector(".dashbord");
const chartbar = document.querySelector(".bar-canvas");
const totalblance = document.querySelector(".total-balance");
const tbody = document.querySelector(".tbodytable");
const table = document.querySelector("table");
const totalexpense = document.querySelector(".total-expense");
const totalincome = document.querySelector(".total-income");
const transactioncount = document.querySelector(".count");
console.log(transactioncount);
console.log(totalblance);
// import  {Utils} from './graph.js'
const form = document.querySelector("form");
let availbleblance;
let slectsvalue;
let count = 0;

console.log(form);

console.log("setting 1");

function open() {
  openbtn.addEventListener("click", () => {
    formopen.style.display = "flex";
  });
}
open();
function close() {
  cross.addEventListener("click", () => {
    formopen.style.display = "none";
  });
}
close();

const transactions = [
  {
    date: "07 Sep 2026",
    time: "10:30 AM",
    description: "Grocery Shopping",
    category: "Food",
    type: "Expense",
    amount: "₹1,250",
  },
  {
    date: "06 Sep 2026",
    time: "08:15 PM",
    description: "Netflix Subscription",
    category: "Entertainment",
    type: "Expense",
    amount: "₹649",
  },
  {
    date: "05 Sep 2026",
    time: "09:00 AM",
    description: "Salary Received",
    category: "Income",
    type: "Income",
    amount: "₹35,000",
  },
  {
    date: "04 Sep 2026",
    time: "02:45 PM",
    description: "Electricity Bill",
    category: "Utilities",
    type: "Expense",
    amount: "₹2,100",
  },
  {
    date: "03 Sep 2026",
    time: "06:20 PM",
    description: "Online Shopping",
    category: "Shopping",
    type: "Expense",
    amount: "₹1,799",
  },
];
localStorage.setItem("transactionsData", JSON.stringify(transactions));

function trasnsactionData(data) {
  tbody.innerHTML = "";
  data.forEach((val, index) => {
    tbody.innerHTML += `   
              <tr>

                <td>
                  <div class="date-time">
                    <span>${val.date}</span>
                    <small>${val.time}</small>
                  </div>
                </td>
 
                <td>
                  <div class="description">
                    <div class="user-icon">${val.type[0]}</div>

                    <div>
                      <small>${val.description}</small>
                      <span>${val.type}</span>
                    </div>
                  </div>
                </td>

                <td>
                 ${val.category}
                </td>

                <td class="amount">
                  ${val.amount}
                </td>

                <td>
                  <div class="actions">
                    <button onclick="update(${index})">✏️</button>
                    <button onclick="del(${index})">🗑️</button>
                  </div>
                </td>

              </tr>
        
`;
  });
}

trasnsactionData(transactions);

function settings() {
  setting.addEventListener("click", () => {
    settingshow.style.display = "flex";
  });
}
settings();

function dashbords() {
  dashbord.addEventListener("click", () => {
    settingshow.style.display = "none";
  });
}
dashbords();

function forms() {
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    let today = new Date();

    let hour = today.getHours();
    let minute = String(today.getMinutes()).padStart(2, "0");
    let ampm = hour >= 12 ? "PM" : "AM";
    hour = hour % 12 || 12;
    let times = `${String(hour).padStart(2, "0")}:${minute} ${ampm}`;
    let day = today.getDate();
    let month = today.toLocaleString("en-US", {
      month: "short",
    });
    let year = today.getFullYear();
    let newdate = `${String(day).padStart(2, "0")} ${month} ${String(
      year
    ).padStart(2, "0")}`;

    let selects = e.target[0].value;
    let description = e.target[1].value;
    let amount = e.target[2].value;
    let date = (e.target[3].value = newdate);
    let category = e.target[4].value;

    availbleblance = amount;
    slectsvalue = selects;
    calculation(selects, amount, category);

    let object = {
      date: date,
      time: times,
      type: selects,
      description: description,
      amount: amount,
      category: category,
    };

    transactions.unshift(object);
    count++;
    transactioncount.innerHTML = count;

    trasnsactionData(transactions);

    form.reset();
    formopen.style.display = "none";
  });
}
forms();

function del(index) {
  transactions.splice(index, 1);
  trasnsactionData(transactions);

}
function update(){
    formopen.style.display = "flex";
  
}

function calculation(amount, selects, category) {
  if (selects === "Income" && category === "Salary") {
    totalincome.innerHTML = `${amount}`;
    totalblance.innerHTML = `${amount}`;

  }
}
