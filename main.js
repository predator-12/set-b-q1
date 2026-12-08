let user=[]

if(localStorage.getItem("users")){
    user=JSON.parse(localStorage.getItem("users"))
    displayuserList()
}

studentForm.addEventListener('submit',(event)=>
{
    event.preventDefault()
    const studentIdInput=studentId.value
    const studentNameInput=studentName.value
    const studentCourseInput=studentCourse.value
    if (studentIdInput && studentNameInput && studentCourseInput) {
        const editIndex=editStatus.value
        if(editIndex==""){
        user.push({id:studentIdInput,name:studentNameInput,course:studentCourseInput})
        }else{
            user[editIndex]={id:studentIdInput,name:studentNameInput,course:studentCourseInput}
        }
    } else {
        alert("Please fill in all fields.")
    }
    studentForm.reset()
    localStorage.setItem("users",JSON.stringify(user))
    displayuserList()
})

// display data
function displayuserList() {
    tableBody.innerHTML = ''
    user.forEach((item,index)=>{
        tableBody.innerHTML +=
           `<tr>
              <td>${index + 1}</td>
              <td>${item.id}</td>
              <td>${item.name}</td>
              <td>${item.course}</td>
              <td>
                  <button onclick="editStudent(${index})" class="btn btn-warning">Edit</button>
                  <button onclick="deleteStudent(${index})" class="btn btn-danger">Delete</button>
              </td>
          </tr>`
    })
}

// edit
function editStudent(studentIndex) {
    const studentDetails = user[studentIndex]
    studentId.value = studentDetails.id
    studentName.value = studentDetails.name
    studentCourse.value = studentDetails.course
    editStatus.value = studentIndex
}

// delete
function deleteStudent(studentIndex) {
    if (confirm("Are you sure you want to delete this student?")) {
        user.splice(studentIndex, 1)
        localStorage.setItem("users", JSON.stringify(user))
        displayuserList()
    }
}

