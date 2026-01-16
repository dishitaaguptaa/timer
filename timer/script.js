// const endDate = new Date("11 Jan, 2026 21:58:00").getTime();
// const startDate = new Date().getTime();

// let x = setInterval(function updateTimer() {
//     const now = new Date().getTime();

//     const distanceCover = now - startDate;
//     //time -> miliseconds
//     const distancePending = endDate - now;


//     //calculate distance, min, hrs, secs
//     //1 day = 24 * 60 * 60 * 1000 ms
//     const oneDayInMs = (24 *  60 * 60 * 1000);
//     const oneHourInMs = (60 * 60 * 1000);
//     const oneMinInMs = (60 * 1000);
//     const oneSecInMs = (1000);

//     const days = Math.floor(distancePending / oneDayInMs);

//     const hrs =Math.floor((distancePending%(oneDayInMs) / (oneHourInMs)));

//     const mins =Math.floor((distancePending%(oneHourInMs) / (oneMinInMs)));

//     const secs =Math.floor((distancePending%(oneMinInMs) / (oneSecInMs)));

//     //populate in UI
//     document.getElementById("days").innerHTML = days;
//     document.getElementById("hrs").innerHTML = hrs;
//     document.getElementById("mins").innerHTML = mins;
//     document.getElementById("secs").innerHTML = secs;

//     //calculate width percentage for progress bar
//     const totalDistance = endDate - startDate;

//     const percentageDistance = (distanceCover/totalDistance)*100;

//     //set width for progress bar
//     document.getElementById("progress-bar").style.width = percentageDistance + "%";

//     if(distancePending < 0) {
//         clearInterval(x);
//         document.getElementById("countdown").innerHTML = "EXPIRED";
//         document.getElementById("progress-bar").style.width = "100%";
//         alert("Timer ended");
//     } 
// }, 1000);




let x;               // interval variable
let startDate;
let endDate;

document.getElementById("startBtn").addEventListener("click", function () {

    const dateValue = document.getElementById("dateInput").value;
    const timeValue = document.getElementById("timeInput").value;

    if (!dateValue || !timeValue) {
        alert("Please select both date and time");
        return;
    }

    // Combine date + time
    endDate = new Date(`${dateValue} ${timeValue}`).getTime();
    startDate = new Date().getTime();

    // Stop any previous timer
    clearInterval(x);

    x = setInterval(updateTimer, 1000);
});

function updateTimer() {
    const now = new Date().getTime();

    const distancePending = endDate - now;
    const distanceCovered = now - startDate;
    const totalDistance = endDate - startDate;

    if (distancePending < 0) {
        clearInterval(x);
        document.getElementById("countdown").innerHTML = "EXPIRED";
        document.getElementById("progress-bar").style.width = "100%";
        alert("Timer Ended");
        return;
    }

    const oneDayInMs = 24 * 60 * 60 * 1000;
    const oneHourInMs = 60 * 60 * 1000;
    const oneMinInMs = 60 * 1000;
    const oneSecInMs = 1000;

    const days = Math.floor(distancePending / oneDayInMs);
    const hrs = Math.floor((distancePending % oneDayInMs) / oneHourInMs);
    const mins = Math.floor((distancePending % oneHourInMs) / oneMinInMs);
    const secs = Math.floor((distancePending % oneMinInMs) / oneSecInMs);

    //populate in UI
    document.getElementById("days").innerHTML = days;
    document.getElementById("hrs").innerHTML = hrs;
    document.getElementById("mins").innerHTML = mins;
    document.getElementById("secs").innerHTML = secs;

    const percentage = (distanceCovered / totalDistance) * 100;
    document.getElementById("progress-bar").style.width = percentage + "%";
}
