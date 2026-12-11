let todos = JSON.parse(localStorage.getItem("Todos")) || [];

document.getElementById("btn").addEventListener("click", function()
{
    Sendto(); 
}); 

document.getElementById("todo").addEventListener("keydown", function(event) {
    if (event.key === "Enter")
    {
        Sendto();
    }

}); 

function Sendto()
{
    let inhalt = document.getElementById("todo").value.trim(); 

    if (inhalt == "")
    { 
        alert("Ungültiger wert!"); 
    }
    else 
    {
        let nextID = todos.reduce((m, t) => Math.max(m, t.id), 0) + 1    
        todos.push({id: nextID, text: `${inhalt}`, done: false});    
        Speichern(); 
        Darstellen();
    }
}


function Darstellen()
{
    const liste = document.getElementById("liste"); 
    liste.innerHTML = ""; 

    for(let i = 0; i < todos.length; i++)
    {

        let todo = todos[i]; 

        const TodoContainer = document.createElement("li"); 
        TodoContainer.className = "Card"; 
        liste.appendChild(TodoContainer)

        const Element = document.createElement("span");
        Element.id = todo.id 
        Element.className = "span"; 
        Element.textContent = todo.text;

        const img = document.createElement("img"); 
        img.src = "delete.svg"; 
        img.className = "img"; 
        
        TodoContainer.appendChild(Element); 
        TodoContainer.appendChild(img); 

        if (todo.done == true)
        {
            TodoContainer.style.backgroundColor = "rgba(60, 255, 0, 0.3)";  
            Element.style.textDecoration = "line-through"; 
        }

        TodoContainer.addEventListener("click", function(){
            todo.done = !todo.done 
            Darstellen(); 
            Speichern(); 
        }); 

        img.addEventListener("click", function(e)
        {
            e.stopPropagation(); 
            todos = todos.filter(t => t.id !== todo.id); 
            Speichern(); 
            Darstellen(); 
        }); 
    }
}


Darstellen(); 


function Speichern()
{
    localStorage.setItem("Todos", JSON.stringify(todos));
}