class Windows {
    /**
     * This class will be responsible for building and maintaining windows for the application;
     * 
     */
    constructor(windowName, windowTitle, windowHeight, windowWidth, xLocation, ylocation, contents = {}) {
        this.windowName = windowName;
        this.windowTitle = windowTitle;
        this.windowHeight = windowHeight;
        this.windowWidth = windowWidth;
        this.xLocation = xLocation;
        this.ylocation = ylocation;
        this.contents = contents;
        this.draggableWindow = null
        this.isDragging = false
        this.offsetX = 0;
        this.offsetY = 0;

        

        this.mouseDownHandler = this.mouseDownHandler.bind(this);
        this.mouseMoveHandler = this.mouseMoveHandler.bind(this);
        this.mouseUpHandler = this.mouseUpHandler.bind(this);

        this.createWindow();
    }

    createWindow() {
        
        let newWindow = document.createElement('div');
        newWindow.className = `${this.windowName} window w2k-border`;
        newWindow.id = this.windowName;
        newWindow.style.width = `${this.windowWidth}px`;
        newWindow.style.height = `${this.windowHeight}px`;
        newWindow.style.position = "absolute";
        newWindow.style.left = `${this.xLocation}px`
        newWindow.style.top = `${this.ylocation}px`

        this.draggableWindow = newWindow;
        console.log(`This Draggable window: ${this.draggableWindow.offsetLeft}`)

        let titleBar = document.createElement('div');
        titleBar.className = "w2k-titlebar";
        titleBar.id = `title-${this.windowName}`
        
        let title = document.createElement('div');
        title.className = "title";
        title.innerText = this.windowTitle;

        //Managing the contents of the windows
        let content = document.createElement('div')
        content.className = "window-contents"
        content.style.height = "calc(100% - 40px)";
        if (typeof this.contents === "string") {
            content.innerText = this.contents;
        } else if (this.contents instanceof HTMLElement) {
            content.appendChild(this.contents);
        }


        //options group -->

        let windowOptions = document.createElement('div');
        windowOptions.className = "window-options";

        let minButton = document.createElement('div');
        minButton.className = 'sm_box close';
        minButton.innerText = "_"
        let closeButton = document.createElement('div');
        closeButton.className = 'sm_box close';
        closeButton.innerText = 'X';
        

        windowOptions.appendChild(closeButton);
        windowOptions.appendChild(minButton);
       

        titleBar.appendChild(title)
        titleBar.appendChild(windowOptions)

        //Adding everything to to the new window, then Appending the new window to the screen
        newWindow.appendChild(titleBar)
        newWindow.appendChild(content)


        document.querySelector('#windowManager').appendChild(newWindow)
      
        //Adding Event listeners

        titleBar.addEventListener("mousedown", this.mouseDownHandler);
        document.addEventListener("mouseup", this.mouseUpHandler);
        document.addEventListener("mousemove", this.mouseMoveHandler);

        closeButton.addEventListener("click", () => this.closeWindow());
        minButton.addEventListener("click", () => this.minimizeWindow());

        this.bringToFront();

        console.log(this)
        

    }
    /* -----------------------------------------------------------
      THe binding isn't working for the  mouse down handler.
    ----------------------------------------------------------- */

    mouseDownHandler(e) {
        this.isDragging = true;
        console.log(this)
        this.offsetX = e.clientX - this.draggableWindow.offsetLeft;
        this.offsetY = e.clientY - this.draggableWindow.offsetTop;
        this.bringToFront();
}

    mouseUpHandler(e) {
        this.isDragging = false;
       
 }

    mouseMoveHandler(e) {
        if (!this.isDragging) return;
        this.draggableWindow.style.left = `${e.clientX - this.offsetX}px`;
        this.draggableWindow.style.top = `${e.clientY - this.offsetY}px`
}

    bringToFront() {
        const allWindows = document.querySelectorAll(".window");
        allWindows.forEach((win) => (win.style.zIndex = "1"));
        this.draggableWindow.style.zIndex = "10";
    }

    closeWindow() {
        this.draggableWindow.remove();
    }

    minimizeWindow() {
        this.draggableWindow.style.display = "none";
    }
}


