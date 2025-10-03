
$('#myComputer').on('click', myComputer_ClickHandler)
$('#cmd').on('click', cmdClick_Handler)
$('#start').on('click', startClickHandler)
$('#myDocuments').on('click', myDocuments_ClickHandler)



function myComputer_ClickHandler() {
    const myComputerWindow = new Windows("MyComputer","My Computer",300,400,100,50)
}
function myDocuments_ClickHandler(){
    const myDocumentsWindow = new Windows("MyDocuments", "My Documents", 300, 500, 100,50)
}
function cmdClick_Handler() {
    const terminal = new Terminal()
    const cmdwindow = new Windows("Terminal","Terminal",undefined,undefined,undefined,undefined,terminal)
}

function startClickHandler() {
    const startMenu = document.getElementById('main-start-menu')
    startMenu.classList.toggle('start-hidden')
    startMenu.classList.toggle('start-visible')
    if (startMenu.classList.contains('start-visible')) {
        startMenu.style.zIndex = "15";
        const windowManager = document.getElementById('windowManager')
        windowManager.addEventListener('click', bodyClick);
        
    }
   ;
    
}
function bodyClick() {
    const startMenu = document.getElementById('main-start-menu')
    
    if (startMenu.classList.contains('start-hidden')) {
        const windowManager = document.getElementById('windowManager')
        windowManager.removeEventListener('click', bodyClick);
        return
              
    }
   
    startMenu.classList.toggle('start-hidden')
    startMenu.classList.toggle('start-visible')
    const windowManager = document.getElementById('windowManager')
    windowManager.removeEventListener('click', bodyClick);
      
}

