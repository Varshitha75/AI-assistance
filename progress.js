let studyData = [];
let labels = [];

let ctx = document.getElementById("progressChart").getContext("2d");

let chart = new Chart(ctx, {
    type: "line",   // changed from bar to line
    data: {
        labels: labels,
        datasets: [{
            label: "Study Hours",
            data: studyData,
            borderWidth: 3,
            fill: false,
            tension: 0.3
        }]
    },
    options: {
        responsive: true,
        scales: {
            y: {
                beginAtZero: true,
                title: {
                    display: true,
                    text: "Hours Studied"
                }
            }
        }
    }
});

function updateProgress(){

    let hours = document.getElementById("studyHours").value;

    if(hours === ""){
        alert("Please enter study hours");
        return;
    }

    studyData.push(Number(hours));

    let date = new Date().toLocaleDateString();
    labels.push(date);

    chart.update();

    document.getElementById("studyHours").value = "";
}