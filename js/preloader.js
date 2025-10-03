//{location: FileName} ex Header:clock.js

const preloadTheseFiles = 
{
    header: ["clock.js"],
    scripts: [""]
}


const Clock = document.getElementById("taskbar-clock");
Clock.innerText = setClock();


document.addEventListener('contextmenu', event => event.preventDefault());
$('body').on('mousedown', (e) => {
    e.preventDefault()
    console.log(e)
    const manager = $('#windowManager')
    console.log(manager)
    if (e.button == 2 && e.target === manager[0]) {
        
       console.log("window Manager!")
    }
    
})
