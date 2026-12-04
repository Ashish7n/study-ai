// -- SECOND ASSIGNMENT --
const {
    filterTasks,
    sortTasks,
    createTaskIdGenerator,
    taskStats,
    formatTaskForDisplay,
    createTaskLogger
} = require("./taskUtils");

const sampleTasks = [
    { id: "T-1", title: "Learn the dp", subject: "DSA", status: "Started", priority: "medium", dueDate: "2026-12-06" },
    { id: "T-2", title: "Focus on basics", subject: "JavaScript", status: "Completed", priority: "High", dueDate: "2026-12-06" },
    { id: "T-3", title: "Matrix multiplication practice", subject: "Maths", status: "Completed", priority: "low", dueDate: "2026-12-06" },
    { id: "T-4", title: "Start the loops", subject: "JavaScript", status: "Started", priority: "High", dueDate: "2026-12-01" }
];

console.log("Filtered (Completed):", filterTasks(sampleTasks, (task) => task.status === "Completed"));
console.log("Sorted by dueDate (asc):", sortTasks(sampleTasks, "dueDate", "asc"));
console.log("Sorted by priority (desc):", sortTasks(sampleTasks, "priority", "desc"));
console.log("Sorted by title (asc):", sortTasks(sampleTasks, "title", "asc"));

const taskIdGenerator = createTaskIdGenerator();
console.log("Next IDs:", taskIdGenerator(), taskIdGenerator(), taskIdGenerator());

console.log("Task Stats:", taskStats(sampleTasks));
console.log("Formatted Task:", formatTaskForDisplay(sampleTasks[0]));

const logger = createTaskLogger();
logger.log("FILTER", "Completed tasks");
logger.log("SORT", "Due date ascending");
console.log("Logs:", logger.getLogs());
