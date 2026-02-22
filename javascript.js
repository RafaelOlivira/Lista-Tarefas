let listTasks = []
let newElement = document.querySelector(".newDiv") // Caixa para exibir as tarefas
let main = document.querySelector("main")

document.querySelector("button").addEventListener("click", ()=>{ /* Evento para cadastrar tarefa */
    let task = document.querySelector("#task").value.trim()// Valor do input
    if(task == ""){
        alert("Digite uma tarefa!!!")
        document.querySelector("#task").value = ""
        return
    }
    listTasks.push(task) // Adiciona a lista
    document.querySelector("#task").value = ""
    showTasks(task) // Função para adicionar tarefas na nova caixa
})

function showTasks(task){ // Exibindo as tarefas na caixa
    if(!newElement.classList.contains("tasksCreated")){ // Verifica se a div contains tasksCreated, se Não ele adiciona um H2 e a classe tasksCreated
        let h2Tasks = document.createElement("h2")
        h2Tasks.id = "h2-newDiv"
        h2Tasks.textContent = "Tarefas Criadas:"
        newElement.appendChild(h2Tasks)
        newElement.classList.add("tasksCreated")
    }
    if(newElement.childElementCount == 12){
        alert("Número máximo de Tarefas atingido!\nMuitas tarefas fazem mal para o bem estar!\nUma coisa de cada vez!")
        return
    }
    let buttonElementTask = document.createElement("button")
    buttonElementTask.addEventListener("click", (evt)=>{ // Criar evento nos botões
        let button = evt.target
        newElement.removeChild(button)
        deleteNewDiv()
    })
    buttonElementTask.textContent = task
    buttonElementTask.title = "Clique para remover a tarefa!"
    newElement.appendChild(buttonElementTask)
}

function deleteNewDiv( ){
    if(newElement.childElementCount == 1){
        h2Tasks = document.querySelector("#h2-newDiv")
        newElement.removeChild(h2Tasks)
        newElement.classList.remove("tasksCreated")
    }
}
