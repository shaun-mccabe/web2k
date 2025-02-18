class Windows {
    /**
     * This class will be responsible for building and maintaining windows for the application;
     * 
     */
    constructor(windowName, windowTitle, windowLength, windowWidth, xLocation, ylocation, contents = {}) {
        this.windowName = windowName;
        this.windowTitle = windowTitle;
        this.windowLength = windowLength;
        this.windowWidth = windowWidth;
        this.xLocation = xLocation;
        this.ylocation = ylocation;
        this.contents = contents;
        this.draggableWindow = this.createWindow()
        this.isDragging = false
    }

    createWindow() {
        
        let newWindow = document.createElement('div');
        newWindow.className = `${this.windowName} window`;
        newWindow.id = this.windowName;

        let titleBar = document.createElement('div');
        titleBar.className = "w2k-titlebar";
        titleBar.id = `title-${this.windowName}`
        
        let title = document.createElement('div');
        title.className = "title";
        title.innerText = this.windowTitle;

        let content = document.createElement('div')
        content.className = "window-contents"
        content.innerText = this.contents;
        //options group -->

        let windowOptions = document.createElement('div');
        windowOptions.className = "window-options";

        let MinButton = document.createElement('div');
        MinButton.className = 'sm_box close';
        MinButton.innerText = "_"
        let closeButton = document.createElement('div');
        closeButton.className = 'sm_box close';
        closeButton.innerText = 'X';
        

        windowOptions.appendChild(closeButton);
        windowOptions.appendChild(MinButton);
       

        titleBar.appendChild(title)
        titleBar.appendChild(windowOptions)

        newWindow.appendChild(titleBar)
        newWindow.appendChild(content)


        document.querySelector('#windowManager').appendChild(newWindow)
        document.querySelector(`#title-${this.windowName}`).addEventListener("click", this.mouseDownHandler,)


        return document.querySelector(`#${this.windowName}`)

}

mouseDownHandler(e) {
    console.log("Mouse Down")
    console.log(e)
    this.isDragging = true;
    offsetX = e.clientX - this.draggableWindow.offset().left;
    offsetY = e.clientY - this.draggableWindow.offset().top;

    $(document).on("mousemove", mouseMoveHandler);
    $(document).on("mouseup", mouseUpHandler);;
}

    mouseUpHandler(e) {
    console.log("mouseup")
    isDragging = false;
    $(document).off("mousemove", mouseMoveHandler);
    $(document).off("mouseup", mouseUpHandler);
 }

    mouseMoveHandler(e) {
    console.log("mouseMove")
    if (!isDragging) return;
    
    let posX = e.clientX - offsetX;
    let posY = e.clientY - offsetY;

    this.draggableWindow.css({ left: posX + "px", top: posY + "px", position: "absolute" });
}

}

