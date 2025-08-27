const toDoList = new Map([
    ["task1", {id: 1, task: 'Reading Book'}],
    ["task2", {id: 2, task: 'Doing Exercises'}]
])


function addTask(task){
    let id

    function take_id(){
        for (let values of toDoList.values()){
            id = Math.floor(Math.random() * 10) + 1
            if (id == values.id){
                take_id()
            }else{
                return id
            }
        }
    }


    let task_id = take_id()
    let task_name = "task" + task_id
    let task_values = {id: task_id, task: task}

    toDoList.set(task_name, task_values)

}

function removeTask(id){
    for (let [key, values] of toDoList.entries()){
        if (values.id === id){
            toDoList.delete(key)
            return `You deleted ${values.task}`
        }
    }
    
    return `Task Not Found`

}

function printTasks(){
    return toDoList
}

addTask("Playing Chess")
// console.log(removeTask(2))

console.log(printTasks())