alert("JS working")
let days = ["Mon","Tue","Wed","Thu","Fri","Sat"];

function generate() {
    let subjects = document.getElementById("subjects").value.split(",");
    let faculty = document.getElementById("faculty").value.split(",");
    let slots = document.getElementById("slots").value.split(",");
    let labs = document.getElementById("labs").value.split(",");

    let secSelect = document.getElementById("sections");
    let sections = Array.from(secSelect.selectedOptions).map(o => o.value);

    let output = document.getElementById("output");
    output.innerHTML = "";

    sections.forEach(section => {
        let table = "<h2>Section " + section + "</h2>";
        table += "<table><tr><th>Time</th>";

        days.forEach(d => table += "<th>"+d+"</th>");
        table += "</tr>";

        let timetable = [];

        for (let i = 0; i < slots.length; i++) {
            timetable[i] = [];

            table += "<tr><td>"+slots[i]+"</td>";

            for (let j = 0; j < days.length; j++) {

                // lunch break fixed
                if (i === 3) {
                    table += "<td>Break</td>";
                    timetable[i][j] = "Break";
                    continue;
                }

                // free hour (1 per day)
                if (i === Math.floor(Math.random()*slots.length)) {
                    table += "<td>Free</td>";
                    timetable[i][j] = "Free";
                    continue;
                }

                // LAB (3 continuous hrs)
                if (i < slots.length-2 && Math.random() < 0.2) {
                    let lab = labs[Math.floor(Math.random()*labs.length)];
                    let fac = faculty[Math.floor(Math.random()*faculty.length)];

                    for (let k = 0; k < 3; k++) {
                        timetable[i+k][j] = lab+"("+fac+")";
                    }

                    table += "<td>"+lab+"("+fac+")</td>";
                    continue;
                }

                let s = subjects[Math.floor(Math.random()*subjects.length)];
                let f = faculty[Math.floor(Math.random()*faculty.length)];

                timetable[i][j] = s+"("+f+")";
                table += "<td>"+s+"("+f+")</td>";
            }

            table += "</tr>";
        }

        table += "</table>";
        output.innerHTML += table;
    });
}

function checkClashes() {
    alert("Clash check basic version: Avoid assigning same faculty manually to same slot.");
}