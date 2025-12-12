// Task 1: Verification Log
console.log("Status Manager Started");
// Global variable setup (required for Task 10 using setInterval/clearInterval)
let intervalId = null;

// Use const to target required elements for easier access later in the script
// We use querySelector or getElementById to retrieve specific DOM nodes [3].
const mainTitle = document.querySelector("#main-title");
const toggleButton = document.getElementById("toggle-button");
const statusOutput = document.querySelector("#status-output");
const timerButton = document.getElementById("timer-button");
const controlPanel = document.getElementById("control-panel");
const itemList = document.getElementById("item-list");

/* ======================================= */
// --- Task 3: Selecting and Changing Inner HTML ---
// Write the code here to select the mainTitle and update its innerHTML:
// Example: mainTitle.innerHTML = "New Title";
mainTitle.innerHTML = "DOM Project: Ready!";

/* ======================================= */
// --- Task 4: Attribute Modification ---
// Write the code here to use setAttribute() on the toggleButton element
// to add the required 'data-action' attribute.
toggleButton.setAttribute("data-action", "status-toggle");

/* ======================================= */
// --- Task 9: Looping and Applying Changes ---
// Define and call the highlightListItems() function here so it runs on load.
// You will need to use document.querySelectorAll('li') and a loop structure
// (like a 'for' loop or 'forEach') to iterate over all list items [3-5].
function highlightListItems()
{
    //go through all list elements and turn them blue
    const listItems = itemList.querySelectorAll('li');
    for(let i =0; i < listItems.length; i++)
    {
        listItems[i].style.color = "blue";
    }
}
window.addEventListener("DOMContentLoaded", highlightListItems);
/* ======================================= */
// --- Tasks 5, 6, 7 & 8: Toggle Functionality ---
// Define the functions (e.g., toggleStatus, createTimestamp) and event listeners
// here to handle the click event on the toggleButton [6, 7].


function toggleStatus(e)
{
    //task 6
    e.preventDefault();//prevent default anchor behavior

    //task 5 toggling the status value hidden
    statusOutput.classList.toggle("hidden");

    //task 7 applying a background to main title if visible (not hidden)
    if(!statusOutput.classList.contains("hidden"))
    {
        mainTitle.style.backgroundColor = "yellow";
        //when the div is visible then it creates a timestamp when opened
        createTimeStamp();
    } else {
        //hides the yellow background when div is not shown
        mainTitle.style.backgroundColor = ""; //hidden
        
    }
}
//task 5
toggleButton.addEventListener("click", toggleStatus)


//task8 creates a Timestamp
function createTimeStamp()
{
    const timeStamp = document.createElement("span");

    timeStamp.innerHTML = new Date().toLocaleTimeString();
    
    statusOutput.appendChild(timeStamp);

    //Add a line break after the timestamp
    statusOutput.appendChild(document.createElement("br"));
}


/* ======================================= */
// --- Task 10: Timed Animation ---
// Define the startFlashing() and stopFlashing() functions using
// setInterval() and clearInterval() [8, 9], and bind them to the
// timerButton using addEventListener for 'click' and 'dblclick' [10].

let flashingInterval;

//function to start Flashing and uses setInterval to togglle hiden class on control Panel
function startFlashing(){
    if(!flashingInterval)
    {
        flashingInterval = setInterval(() => {
            controlPanel.classList.toggle("hidden");
        }, 500);
    }
}

//function to stop Flashing and clear the interval to stop the control panel animation
function stopFlashing(){
    if(flashingInterval)
    {
        clearInterval(flashingInterval);
        flashingInterval = null; //reset 
    }
}

//bindingstart flashing to the timer button click
timerButton.addEventListener("click",startFlashing)
//binding stopflashing to the timer button to double click
timerButton.addEventListener("dblclick",stopFlashing)