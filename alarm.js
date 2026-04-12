let time = document.getElementById('time');
let alarmPlaying = false;
let alarmTime = null;
let correctAnswer;
let questionCount = 0;

// Show current time every second
setInterval(() => {
    let localTime = new Date();
    time.innerHTML = localTime.toLocaleTimeString();
    checkAlarm();
}, 1000);

// Set alarm button
let alarmButton = document.getElementById('alarm-button');
alarmButton.addEventListener('click', function(e){
    e.preventDefault();
    setAlarm();
});

function setAlarm(){
    alarmTime = document.getElementById("alarm-time").value;
    alert(`Alarm set for ${alarmTime}`);
}

// Check if it's time for alarm
function checkAlarm(){
    if(!alarmTime) return;

    let now = new Date();
    let currentTime =
        now.getHours().toString().padStart(2, '0') + ':' +
        now.getMinutes().toString().padStart(2, '0');

    if(currentTime === alarmTime && !alarmPlaying){
        triggerAlarmSound();
    }
}

// Start alarm
function triggerAlarmSound(){
    alarmPlaying = true;

    let sound = document.getElementById('alarm-sound');
    sound.play();

    questionCount = 0;
    randomQuiz();

    document.getElementById('clear-alarm').style.display= 'none'
}

//  ONE question
function randomQuiz(){
    let num1 = Math.floor(Math.random() * 100) + 1;
    let num2 = Math.floor(Math.random() * 100) + 1;

    correctAnswer = num1 + num2;

    document.getElementById('question').innerText =
        `What is ${num1} + ${num2}?`;

    document.getElementById('answer-box').style.display = 'block';
}

// Handle answer input (ONLY ONCE)
document.getElementById('answer-box').addEventListener('keydown', function(event) {
    if (event.key === 'Enter') {

        let userAnswer = Number(this.value);

        if(userAnswer === correctAnswer){
            questionCount++;
            this.value = '';

            // Stop after 5 correct answers
            if(questionCount >= 5){
                alert("You solved all questions! Alarm stopped.");

                let sound = document.getElementById('alarm-sound');
                sound.pause();
                sound.currentTime = 0;

                alarmPlaying = false;
                alarmTime = null; // prevent retrigger

                document.getElementById('answer-box').style.display = 'none';
                document.getElementById('question').innerText = '';

                return;
            }

            // Next question
            randomQuiz();

        } else {
            alert("Wrong answer, try again!");
            this.value = '';
        }
    }
});

let clearButton = document.getElementById('clear-alarm');

clearButton.addEventListener('click', function () {
    // stop alarm time
    alarmTime = null;

    // stop sound if playing
    let sound = document.getElementById('alarm-sound');
    sound.pause();
    sound.currentTime = 0;


    //clear input
    document.getElementById('answer-box').value = '';

    // reset state
    alarmPlaying = false;
    questionCount = 0;

    // clear UI
    document.getElementById('answer-box').style.display = 'none';
    document.getElementById('question').innerText = '';

    alert("Alarm cleared!");
});