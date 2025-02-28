
$('#myComputer').on('click', myComputerClick_Handler)
$('#start').on('click', startClickHandler)
$('#main-start-menu').on("change", () => {
    console.log("changed")
})
// $('#main-start-menu').on("mouseleave", startMouseOutHandler)



function myComputerClick_Handler() {
    console.log("Clicked")
    const myComputerWindow = new Windows("MyComputer","My Computer",300,400,100,50)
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

