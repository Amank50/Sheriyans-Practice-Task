const addtaskbtn = document.querySelector("#add-task");
const formcontainer = document.querySelector(".form");
const closeh1 = document.querySelector("#close");
const form = document.querySelector("form");
const todo_list = document.querySelector(".todo-list");
const box1count = document.querySelector("#box1count");
const box4count = document.querySelector("#box4count");
const box3count = document.querySelector("#box3count");
const box2count = document.querySelector("#box2count");
const clearbtn = document.querySelector("#clear");
const wearning = document.querySelector(".warning");
const yes = document.querySelector("#ok");
const no = document.querySelector("#no");
const search = document.querySelector("input");
const searchbtn = document.querySelector("#searchbtn");
const totaltask = document.querySelector("#totaltask");
const progress = document.querySelector("#progtask");
const paddingtask = document.querySelector("#pandtask");
const complettask = document.querySelector("#priotasks");
const four = document.querySelector(".four");
const one = document.querySelector(".one");
const two = document.querySelector(".two");
const three = document.querySelector(".three");

let truetask;

function open() {
  addtaskbtn.addEventListener("click", () => {
    formcontainer.style.display = "flex";
  });
}
open();
function close() {
  closeh1.addEventListener("click", () => {
    formcontainer.style.display = "none";
  });
}
close();

const tasks = [
  {
    id: 1,
    title: "Complete JavaScript Project",
    description: "Build a full CRUD app with JavaScript",
    priority: "High",
    personal: "Development",
    status: "Pending",
    date: "2026-08-05",
  },
  {
    id: 2,
    title: "Study Data Structures",
    description: "Practice arrays, objects, stack and queue",
    priority: "Medium",
    personal: "Study",
    status: "Progress",
    date: "2026-08-07",
  },
  {
    id: 3,
    title: "Go to Gym",
    description: "Complete chest and shoulder workout",
    priority: "Low",
    personal: "Health",
    status: "Pending",
    date: "2026-08-02",
  },
  {
    id: 4,
    title: "Learn DOM",
    description: "Practice event delegation and DOM manipulation",
    priority: "High",
    personal: "Development",
    status: "Pending",
    date: "2026-08-10",
  },
  {
    id: 5,
    title: "Complete Assignment",
    description: "Finish college assignment and submit it",
    priority: "Medium",
    personal: "Study",
    status: "Progress",
    date: "2026-08-12",
  },
];

let taskaddcount = tasks.length;
box1count.innerHTML = taskaddcount;
let statuscount = 0;

let panddings = tasks.filter((val) => {
  return val.status === "Pending";
});

let paddingcount = panddings.length;
box3count.innerHTML = paddingcount;

let completcount = 0;

let progressd = tasks.filter((val) => {
  return val.status === "Progress";
});
let inprogrescount = progressd.length;
box2count.innerHTML = inprogrescount;
let findbyindex = null;

one.innerHTML = taskaddcount;
two.innerHTML = paddingcount;
three.innerHTML = inprogrescount;

function dataui(data) {
  todo_list.innerHTML = "";
  data.forEach((val, index) => {
    todo_list.innerHTML += `
                            <div class="todo-task hide">
                   
                         <div class="todo-titel">
                            <h1>${val.title}</h1>
                            <p>${val.description}</p>
                            <div class="todo-levels">
                                <div class="levels ${val.priority
                                  .toLowerCase()
                                  .replace()}">${val.priority}</div>
                                <div class="pur ${val.personal
                                  .toLowerCase()
                                  .replace()} ">${val.personal}</div>
                            </div>
                        </div>
                        <div class="todo-action">
                            <div class="date-status">
                                <p>${val.date}</p>
                            <h2 class="statusvalue ${val.status
                              .toLowerCase()
                              .replace()}">
                        ${val.status}
                        </h2>
                            </div>
                            <div class="edit-delete">
                                 <button class="done" data-id="${index}"><i class="ri-chat-check-line"></i></button>
                               <button id="edit" onclick="updates('${
                                 val.title
                               }')"><i class="ri-edit-2-fill"></i></button>
                                <button id="delete" onclick="delettask(
                                 ${index}
                                )"><i class="ri-delete-bin-6-line"></i></button>
                            </div>
                        </div>
                       </div>`;
    console.log(val.priority.toLowerCase().replace());
  });
}

dataui(tasks);

function creattask() {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    let title = event.target[0].value;
    let description = event.target[1].value;
    let priority = event.target[2].value;
    let personal = event.target[3].value;

    let today = new Date();

    let date = today.toLocaleTimeString();
    let arr = ["Pending", "Completed", "Progress"];
    let mat = Math.floor(Math.random() * 3);

    if (
      title.trim() === "" ||
      description.trim() === "" ||
      priority.trim() === "" ||
      personal.trim() === ""
    )
      return;
    if (arr[mat].toLowerCase() === "pending") {
      paddingcount++;
    }

    if (arr[mat].toLowerCase() === "progress") {
      inprogrescount++;
    }
    let obj = {
      title,
      description,
      priority,
      personal,
      status: arr[mat],
      date: date,
    };
    if (findbyindex !== null) {
      tasks[findbyindex] = obj;
      tasks[findbyindex].status;
      findbyindex = null;
    } else {
      tasks.unshift(obj);
      taskaddcount++;
      box1count.innerHTML = taskaddcount;
      box3count.innerHTML = paddingcount;
      box2count.innerHTML = inprogrescount;
    }

    dataui(tasks);

    form.reset();
    formcontainer.style.display = "none";
  });
}

creattask();

function delettask(index) {
  let deletedTask = tasks[index];
  tasks.splice(index, 1);
  taskaddcount--;
  box1count.innerHTML = taskaddcount;
  one.innerHTML = taskaddcount;

  if (deletedTask.status === "Pending") {
    paddingcount--;
    box3count.innerHTML = paddingcount;
    two.innerHTML = paddingcount;
  }

  if (deletedTask.status === "Progress") {
    inprogrescount--;
    box2count.innerHTML = inprogrescount;
    three.innerHTML = inprogrescount;
  }

  if (deletedTask.status === "Completed") {
    completcount--;
    box4count.innerHTML = completcount;
    four.innerHTML = completcount;
  }

  dataui(tasks);
}

function clear() {
  clearbtn.addEventListener("click", () => {
    wearning.style.display = "flex";
    yes.addEventListener("click", () => {
      tasks.length = 0;
      taskaddcount = 0;
      box1count.innerHTML = taskaddcount;
      paddingcount = 0;
      box3count.innerHTML = paddingcount;
      completcount = 0;
      box4count.innerHTML = completcount;
      inprogrescount = 0;
      box2count.innerHTML = inprogrescount;
      wearning.style.display = "none";

      if (tasks.length === 0) {
        image();
      }
    });
    no.addEventListener("click", () => {
      wearning.style.display = "none";
    });
  });
}

clear(tasks);

function updates(title) {
  formcontainer.style.display = "flex";
  let tasksupdate = tasks.find((val) => {
    return val.title === title;
  });
  findbyindex = tasks.findIndex((val) => {
    return val.title === title;
  });

  form[0].value = tasksupdate.title;
  form[1].value = tasksupdate.description;
  form[2].value = tasksupdate.priority;
  form[3].value = tasksupdate.personal;
}

function donetask() {
  todo_list.addEventListener("click", (event) => {
    if (event.target.classList.contains("done")) {
      let index = event.target.dataset.id;

      if (tasks[index].status === "Completed") {
        return;
      }

      let oldStatus = tasks[index].status;

      if (oldStatus === "Pending") {
        paddingcount--;
        box3count.innerHTML = paddingcount;
        two.innerHTML = paddingcount;
      }

      if (oldStatus === "Progress") {
        inprogrescount--;
        box2count.innerHTML = inprogrescount;
        three.innerHTML = inprogrescount;
      }
 
      tasks[index].status = "Completed";
      completcount++;
      box4count.innerHTML = completcount;
      four.innerHTML = completcount;

      event.target.disabled = true;
      dataui(tasks);
    }
  });
}
donetask();

function searching() {
  searchbtn.addEventListener("click", () => {
    let inpsearch = search.value.trim().toLowerCase();
    let taskfilter = tasks.filter((val) => {
      return val.title.toLowerCase().includes(inpsearch);
    });

    if (taskfilter.length > 0) {
      dataui(taskfilter);
    } else {
      image();
    }
  });
}
searching();

function image() {
  todo_list.innerHTML = ` <div class="imagetwo">
  <img src="assert/twwo.png" alt="" id="imag404">
 </div>`;
}
function totaltaskbtn() {
  totaltask.addEventListener("click", () => {
    if (tasks.length !== 0) {
      dataui(tasks);
    } else {
      image();
    }
  });
}
totaltaskbtn();

function progtaskbtn() {
  progress.addEventListener("click", () => {
    let prog = tasks.filter((val) => {
      return val.status === "Progress";
    });

    if (prog.length !== 0) {
      dataui(prog);
    } else {
      image();
    }
  });
}
progtaskbtn();

function panddingbtn() {
  paddingtask.addEventListener("click", () => {
    let pandding = tasks.filter((val) => {
      return val.status === "Pending";
    });

    if (pandding.length !== 0) {
      dataui(pandding);
    } else {
      image();
    }
  });
}
panddingbtn();

function comletedbtn() {
  complettask.addEventListener("click", () => {
    let completed = tasks.filter((val) => {
      return val.status === "Completed";
    });
    if (completed.length !== 0) {
      dataui(completed);
    } else {
      image();
    }
  });
}
comletedbtn();
