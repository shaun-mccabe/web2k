
$('#myComputer').on('click', myComputerClick_Handler)

function myComputerClick_Handler() {
    console.log("Clicked")
    const myComputerWindow = new Windows("MyComputer","My Computer",200,300,100,100)
}