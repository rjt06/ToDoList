let taskListArr = [];
const count = document.querySelector('.count');
const inputText = document.querySelector(".input");
const taskBoxSection = document.querySelector(".task-box-section")
let totalTask = 0;
let completedTask = 0;

function listCount() {
  count.innerHTML = `${completedTask}/${totalTask}`
}

function calculateLineFilled() {
  document.querySelector('.line-filled').style.width = completedTask / totalTask * 28 + 'rem';
}

function generateTask() {
  taskBox = document.createElement('div');
  taskBox.classList.add('task-box');
  const taskCheckbox = document.createElement('input');
  taskCheckbox.type = 'checkbox';
  taskCheckbox.classList.add('task-checkbox');
  const checkBoxDiv = document.createElement('div');
  checkBoxDiv.classList.add('ckeckbox-div');
  checkBoxDiv.style.position = "relative";
  checkBoxDiv.appendChild(taskCheckbox);
  const taskText = document.createElement('div');
  taskText.classList.add('task-text');
  taskText.innerHTML = inputText.value;
  const taskEdit = document.createElement('ion-icon');
  taskEdit.name = 'create';
  taskEdit.classList.add('task-edit');
  const taskDelete = document.createElement('ion-icon')
  taskDelete.name = 'trash';
  taskDelete.classList.add('task-delete');
  taskBox.appendChild(checkBoxDiv);
  taskBox.appendChild(taskText);
  taskBox.appendChild(taskEdit);
  taskBox.appendChild(taskDelete);
  taskBoxSection.appendChild(taskBox);

  taskBox.addEventListener('click', function (e) {
    if (e.target.classList.contains("task-edit")) {
      const taskTextInput = document.createElement('input');
      taskTextInput.classList.add('input');
      taskTextInput.value = taskText.innerText;
      const editOkBtn = document.createElement('ion-icon');
      editOkBtn.classList.add('edit-ok-btn');
      editOkBtn.name = 'add-circle';
      editOkBtn.style.color = "var(--color3)";
      e.target.parentElement.appendChild(taskTextInput);
      e.target.parentElement.appendChild(editOkBtn);
      checkBoxDiv.remove();
      taskCheckbox.remove();
      taskEdit.remove();
      taskDelete.remove();
      taskText.remove();

      editOkBtn.addEventListener('click', (e) => {
        taskText.innerText = taskTextInput.value;
        checkBoxDiv.appendChild(taskCheckbox);
        e.target.parentElement.appendChild(checkBoxDiv);
        e.target.parentElement.appendChild(taskText);
        e.target.parentElement.appendChild(taskEdit);
        e.target.parentElement.appendChild(taskDelete);
        taskTextInput.remove();
        editOkBtn.remove();
      })
    } else if (e.target.classList.contains("task-delete")) {
      totalTask = totalTask - 1;
      listCount();
      calculateLineFilled();
      e.target.parentElement.remove();
    }


  })


  const checkedline = document.createElement('div');
  checkedline.classList.add('checked-line');
  taskCheckbox.addEventListener('click', (e) => {
    e.target.parentElement.appendChild(checkedline);
    if (taskCheckbox.checked) {
      completedTask += 1;
      listCount();
      calculateLineFilled();
      checkedline.style.width = "46.4rem";
    } else if (!taskCheckbox.checked) {
      completedTask = completedTask - 1;
      listCount();
      calculateLineFilled();
      checkedline.style.width = "0rem";
    }
  })

}

document.querySelector('.add-btn').addEventListener('click', () => {
  if (inputText.value === "") {
  } else {
    totalTask += 1;
    listCount();
    calculateLineFilled();
    taskListArr.push(inputText.value.trim());
    generateTask();
    inputText.value = '';
  }

})

