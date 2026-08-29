const start_button = document.getElementById('start-btn');
const eventstatus = document.getElementById('event-status');

start_button.addEventListener('click', function () {

    let scores = {
        red: 0,
        blue: 0,
        green: 0,
        yellow: 0
    };

    eventstatus.textContent = 'Sports Day is starting...';

    Opening_Ceremony(scores, Race100);

});


function updateScores(scores) {

    document.getElementById("redScore").textContent = scores.red;
    document.getElementById("blueScore").textContent = scores.blue;
    document.getElementById("greenScore").textContent = scores.green;
    document.getElementById("yellowScore").textContent = scores.yellow;

}


function Opening_Ceremony(scores, Race100) {

    eventstatus.textContent = 'Opening Ceremony is in progress...';

    setTimeout(function () {

        console.log("Opening Ceremony is done");

        eventstatus.textContent = 'Opening Ceremony is done.';

        Race100(scores, LongJump);

    }, 1000);

}


function Race100(scores, LongJump) {


    setTimeout(function () {


        const red_time = Math.random().toFixed(3) * 10 + 10;
        const blue_time = Math.random().toFixed(3) * 10 + 10;
        const green_time = Math.random().toFixed(3) * 10 + 10;
        const yellow_time = Math.random().toFixed(3) * 10 + 10;

        const times = {
            red: red_time,
            blue: blue_time,
            green: green_time,
            yellow: yellow_time
        };

        console.log("100M Race Times:", times);

        let winner = Object.keys(times).reduce((a, b) => {
            return times[a] < times[b] ? a : b;
        });

        console.log("100M Winner:", winner);
        console.log("Previous Scores:", scores);

        scores[winner] += 100;

        updateScores(scores);

        console.log("Updated Scores:", scores);

        eventstatus.textContent = '100M Race completed.';

        LongJump(scores, HighJump);

    }, 3000);

}


function LongJump(scores, HighJump) {


    setTimeout(function () {


        let pick_random =
            Math.floor(Math.random() * Object.keys(scores).length);

        let winner = Object.keys(scores)[pick_random];

        console.log("Long Jump Winner:", winner);
        console.log("Previous Scores:", scores);

        scores[winner] += 50;

        updateScores(scores);

        console.log("Updated Scores:", scores);

        eventstatus.textContent = 'Long Jump completed.';

        HighJump(scores, Award_ceremony);

    }, 2000);

}


function HighJump(scores, Award_ceremony) {


    let winner = prompt('Enter the HighJump winner:');

    if (!winner) {

        console.log("No input provided. High Jump skipped.");

        eventstatus.textContent = 'High Jump skipped.';

        Award_ceremony(scores);

        return;
    }

    winner = winner.toLowerCase().trim();

    if (!scores.hasOwnProperty(winner)) {

        console.log("Invalid color entered. High Jump skipped.");

        eventstatus.textContent = 'Invalid input. High Jump skipped.';

        Award_ceremony(scores);

        return;
    }

    console.log("High Jump Winner:", winner);
    console.log("Previous Scores:", scores);

    scores[winner] += 30;

    updateScores(scores);

    console.log("Updated Scores:", scores);

    eventstatus.textContent = 'High Jump completed.';

    Award_ceremony(scores);

}


function Award_ceremony(scores) {

    eventstatus.textContent = 'Award Ceremony completed.';

    console.log("Final Scores:", scores);

    let winner = Object.keys(scores).reduce(function (a, b) {
        return scores[a] > scores[b] ? a : b;
    });

    console.log("Winner:", winner);
    console.log("Winning Score:", scores[winner]);

    document.getElementById("results").textContent =
        "Winner: " + winner + " | Score: " + scores[winner];

}
