function getUserInput(){
    const id = document.getElementById('empid').value.trim();
    const name = document.getElementById('empname').value.trim();

    if(!id || !name){
        alert("Please enter both ID and NAME!!!");
        return null;
    }else{
        return {id,name};
    }
}

function getTime(){
    const now = new Date();
    return now.toLocaleTimeString();
}

function checkIn(){
    const loglist = document.getElementById('loglist');
    const li = document.createElement("li");

    const employee = getUserInput();

    if(!employee){
        return;
    }

    li.textContent = `Check In ::: ID : ${employee.id} Name : ${employee.name} Time : ${getTime()}`

    loglist.appendChild(li);
}

function checkOut(){
  const employee = getUserInput();
  if(!employee){
    return;
  }
  const loglist = document.getElementById( 'loglist');
  const li = document.createElement('li');

  li.textContent = `Check out ::: ID : ${employee.id} Name : ${employee.name} Time : ${getTime()}`

  loglist.appendChild(li);
}

