import readline from "readline";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const todos = [];


const showMenu = () => {
    console.log("\n1: Add a Task");
    console.log("2: View Tasks");
    console.log("3: Exit");
    rl.question("Choose an option: ", hnadleInput)
}


const hnadleInput = (option) => {
    if(option === "1"){
        rl.question("Enter the Task: ", (task)=> {
            todos.push(task);
            console.log("Task Added: ", task);
            showMenu();
        })
    } else if(option === "2"){
        console.log("\n Your Todo Lists")
        todos.forEach((currTask, index) => {
            console.log(`${index+1}. ${currTask}`)
        })
        showMenu();

    } else if(option === "3"){
        console.log("GoodByee Lots of Love");
        rl.close();
    } else {
        console.log("Invalid Option, Please try Again !");
        showMenu();
    }
}

showMenu();
