// -- SECOND ASSIGNMENT --

// Write filterTasks(tasks, criteria) as a higher-order function that accepts a filter function.
function filterTasks(tasks = [],criteria= ()=> true){
    return tasks.filter(criteria);
}

// Write sortTasks(tasks, key, order) to sort by priority, dueDate or title in either direction.
function sortTasks(tasks = [], key = "dueDate", order = "asc") {

  const priorityOrder = { low: 1, medium: 2, high: 3 };
  const direction = order === "desc" ? -1 : 1;

  return [...tasks].sort((a, b) => {
    if (key === "priority") {
      const valA = priorityOrder[a.priority?.toLowerCase()] || 0;
      const valB = priorityOrder[b.priority?.toLowerCase()] || 0;
      return (valA - valB) * direction;
    }

    if (key === "dueDate") {
      return (new Date(a.dueDate) - new Date(b.dueDate)) * direction;
    }

    if (key === "title") {
      return (a.title < b.title ? -1 : a.title > b.title ? 1 : 0) * direction;
    }

    return 0;
  })
}

// Write createTaskIdGenerator() using a closure to produce sequential IDs (task-001, task-002, ...).
function createTaskIdGenerator(start = 0) {
  let count = start;
  return () => {
    count += 1;
    return `T-${String(count).padStart(3, "0")}`;
  };
}

// Write taskStats(tasks) returning counts by status and by priority, and 
function taskStats(tasks = []) {
  return tasks.reduce(
    (stats, task) => {
      stats.byStatus[task.status] = (stats.byStatus[task.status] || 0) + 1;
      stats.byPriority[task.priority] = (stats.byPriority[task.priority] || 0) + 1;
      return stats;
    },
    { byStatus: {}, byPriority: {} }
  );
}

// formatTaskForDisplay(task) returning a formatted string.
function formatTaskForDisplay(task) {
  return `[${task.id}] ${task.title} (${task.subject}) - ${task.status} | Priority: ${task.priority} | Due: ${task.dueDate}`;
}

// Bonus: add createTaskLogger() that keeps a timestamped history of all task operations.
function createTaskLogger(){
    const history = []
    
    function log(action,taskTitle=""){
        const entry = {
            timestamp : new Date().toISOString(),
            action,
            taskTitle
        }
        history.push(entry)
    }
    
    function getLogs(){
        return [...history]
    }
    
    return {log , getLogs}
}



module.exports = {
    filterTasks,
    sortTasks,
    createTaskIdGenerator,
    taskStats,
    formatTaskForDisplay,
    createTaskLogger,
    
}


