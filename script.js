function searchResources(){

let topic = document.getElementById("topic").value;

let youtube =
"https://www.youtube.com/results?search_query=" + topic;

let notes =
"https://www.google.com/search?q=" + topic + "+notes+pdf";

let html = `
<h3>Resources for ${topic}</h3>

<a href="${youtube}" target="_blank">📺 Watch Videos</a><br><br>

<a href="${notes}" target="_blank">📄 Download Notes</a>
`;

document.getElementById("resources").innerHTML = html;

}



function generatePlan(){

let subject = document.getElementById("syllabus").value;

let plan = `
Day 1: Basics of ${subject} <br>
Day 2: Important Concepts <br>
Day 3: Practice Problems <br>
Day 4: Advanced Topics <br>
Day 5: Mini Project <br>
Day 6: Revision <br>
Day 7: Mock Test
`;

document.getElementById("plan").innerHTML = plan;

}