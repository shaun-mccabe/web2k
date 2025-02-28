setInterval(() => {
    Clock.innerText = setClock()

}, 5000)


function setClock() {
    const now = new Date();
    const options = {hour: "2-digit", minute:"2-digit"}
   const timeString = now.toLocaleTimeString('en-us',options)
    return `${timeString}`
}