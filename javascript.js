let listTasks = []
let newElement = document.querySelector(".newDiv") // Caixa para exibir as tarefas
let main = document.querySelector("main")

document.querySelector("button").addEventListener("click", ()=>{ /* Evento para cadastrar tarefa */
    let task = document.querySelector("#task").value.trim()// Valor do input
    if(task == ""){
        //alert("Digite uma tarefa!!!")
        const dialogTarefaVazia = document.querySelector("#tarefaVazia")
        const fecharPop = document.querySelector("#fecharTarefaVazia")
        dialogTarefaVazia.showModal()
        fecharPop.addEventListener("click", ()=>{
            dialogTarefaVazia.close()
        })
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
        //alert("Número máximo de Tarefas atingido!\nMuitas tarefas fazem mal para o bem estar!\nUma coisa de cada vez!")
        const dialogTarefaLimite = document.querySelector("#tarefaLimite")
        const fecharTarefa = document.querySelector("#fecharTarefaLimite")
        dialogTarefaLimite.showModal()
        fecharTarefa.addEventListener("click", ()=>{
            dialogTarefaLimite.close()
        })
        return
    }
    let buttonElementTask = document.createElement("button")
    buttonElementTask.addEventListener("click", (evt)=>{ // Criar evento nos botões
        let button = evt.target
        const desejaExcluir = document.querySelector("#desejaExcluir")
        const sim = document.querySelector("#simButton")
        const nao = document.querySelector("#naoButton")
        desejaExcluir.showModal()
        sim.addEventListener("click", ()=>{
            newElement.removeChild(button)
            deleteNewDiv()
            desejaExcluir.close()
        })
        nao.addEventListener("click", ()=>{
            desejaExcluir.close()
        })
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

document.addEventListener("DOMContentLoaded", ()=>{ // Ao carregar ele irá exibir esse Pop Up de boas vindas!
    const popUp = document.querySelector("#meuPopUp")
    const fechar = document.querySelector("#fechar")
    popUp.showModal()
    fechar.addEventListener("click", ()=>{
        popUp.close()
    })
})
