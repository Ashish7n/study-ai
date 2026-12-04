
// -- FIRST ASSIGNMENT -- 

// Define a student object with id, name, email, enrolledSubjects and createdAt.
const student = {
    id : "N0701",
    name:"Ashish Kandi",
    email:"ashishdev@gmail.com",
    enrolledSubjects:["JavaScript","Maths","DSA"],
    createdAt:"02/12/2026"
}


// Define a tasks array of at least 3 task objects, each with 
// id, title, subject, status, priority and dueDate.
const tasks = [
    {
        id:"T-1",
        title:"Learn the dp",
        subject:"DSA",
        status:"Started",
        priority:"medium",
        dueDate:"2026-12-06"
    },
    {
        id:"T-2",
        title:"Focus on basics",
        subject:"JavaScript",
        status:"Completed",
        priority:"High",
        dueDate:"2026-12-06"
    },
    {
        id:"T-3",
        title:"Matrix multiplication practice",
        subject:"Maths",
        status:"Completed",
        priority:"low",
        dueDate:"2026-12-06"
    },
    {
        id:"T-4",
        title:"Start the loops",
        subject:"JavaScript",
        status:"Started",
        priority:"High",
        dueDate:"2026-12-01"
    }
]


// Write getTasksByStatus(tasks, status) and getStudentSummary(student, tasks),
// then test both by logging the results.
function getTasksByStatus(tasks,status){
    return tasks.filter((task)=> task.status===status);
}

function getStudentSummary(student,tasks){
    const completedTasks = getTasksByStatus(tasks,"Completed")
    const result = `Name : ${student.name} ,Id : ${student.id} , Enrolled subjects : ${student.enrolledSubjects.join(" , ")}  Completed ${completedTasks.length} Tasks of Total ${tasks.length}`
    return result
}

// Bonus: add getOverdueTasks(tasks) that returns tasks due before today, using new Date().
function getOverdueTasks(tasks){
    const today = new Date().setHours(0,0,0,0);
    return tasks.filter((task)=> 
        new Date(task.dueDate) < today && (task.status) !== "Completed"
    )
}

console.log(getStudentSummary(student, tasks));
console.log("Pending Tasks:", getTasksByStatus(tasks, "Completed"));
console.log("Overdue Tasks:", getOverdueTasks(tasks));

