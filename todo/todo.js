//import { log } from "console";
import fs from "fs"  ;  // ES module
// import { parse } from "path";
/* Common JS module 
    const fs = require('fs');
*/

const filePath = "./tasks.json";


const loadTasks = () => {
    try {
        const dataBuffer = fs.readFileSync(filePath);
        const dataJSON = dataBuffer.toString();
        return  JSON.parse(dataJSON);
    } catch (error) {
        return [];
    }
}




const listTask = (tasks) => {
//  const tasks = loadTasks();
  tasks.forEach((task, index) => console.log(`${index + 1} - ${task.task}`));
};


const addTask = (task) => {
    const tasks = loadTasks();
    tasks.push({task});
    saveTasks(tasks);
    console.log("Task added: ",task);
    console.log(`Task have bee saved`);
    
}


//ToDo: Remove task by index

const removeTask = (index) => {
    const tasks = loadTasks();
    if((index-1)>=0 ) {
         const removedTask = tasks.splice(index - 1, 1);  // splice removes the task
    saveTasks(tasks);
    console.log(`Task removed: ${removedTask[0].task}`);
    console.log(`Task have bee saved`);
    }
    else {
        console.log(`There is some error`);
        
    }

}


const saveTasks = (tasks) => {
    const dataJSON = JSON.stringify(tasks);
    fs.writeFileSync(filePath,dataJSON);
    
    
}



const command = process.argv[2];
const argument = process.argv[3];

if(command === "add") {
    addTask(argument);
}
else if (command === "list") {
    listTask();
}
else if (command === "remove"){
  //  removeTask(parseInt(argument)); it is converting string index to integer index(whole number)
    const index = parseInt(argument);  // Convert to number
    removeTask(index);
}
else {
    console.log("Command not found");
    
}












/*import fs from "fs";  // Import Node.js file system module

const filePath = "./tasks.json"; // File to store tasks

// Load existing tasks from file
const loadTasks = () => {
    try {
        const dataBuffer = fs.readFileSync(filePath);
        const dataJSON = dataBuffer.toString();
        return JSON.parse(dataJSON); // Return array of tasks
    } catch (error) {
        return []; // If file doesn't exist, return an empty array
    }
}

// Save tasks to file
const saveTasks = (tasks) => {
    const dataJSON = JSON.stringify(tasks);
    fs.writeFileSync(filePath, dataJSON);
    console.log(`Tasks have been saved`);
}

// Add a new task
const addTask = (description) => {
    const tasks = loadTasks();
    tasks.push({ description }); // Store task with 'description' key
    saveTasks(tasks);
    console.log("Task added: ", description);
}

// List all tasks
const listTasks = () => {
    const tasks = loadTasks();
    console.log("Your Tasks:");
    tasks.forEach((task, index) => console.log(`${index + 1} - ${task.description}`));
}

// Remove task by index (1-based)
const removeTask = (index) => {
    const tasks = loadTasks();

    // Validate index
    if (index < 1 || index > tasks.length) {
        console.log("Invalid task number.");
        return;
    }

    const removedTask = tasks.splice(index - 1, 1); // Remove task
    saveTasks(tasks);
    console.log(`Task removed: ${removedTask[0].description}`);
}

// Command-line argument handling
const command = process.argv[2];
const argument = process.argv[3];

if (command === "add") {
    addTask(argument);
} else if (command === "list") {
    listTasks();
} else if (command === "remove") {
    removeTask(parseInt(argument)); // Pass task number as integer
} else {
    console.log("Command not found");
} */