  let time = document.getElementById('time');
  let alarmPlaying = false;
  let alarmTime = null;
       
        setInterval(() => {
             let localTime = new Date();
        time.innerHTML = localTime.toLocaleTimeString();//to show time in 12hr format
       checkAlarm()  }, 1000);


let alarmButton = document.getElementById('alarm-button');
alarmButton.addEventListener('click', function(e){
    e.preventDefault(); // stop page reload
    setAlarm();
});


   function setAlarm(){
    alarmTime = document.getElementById("alarm-time").value;
    alert(`Alarm set for ${alarmTime}`);
}

function checkAlarm(){
    if(!alarmTime) return; // do nothing if alarm isn't set

    let now = new Date();
    let currentTime = now.getHours().toString().padStart(2, '0') + ':' +  // to get hours in 2 digits
                      now.getMinutes().toString().padStart(2, '0');  // to get minutes in 2 digits

    if(currentTime === alarmTime && !alarmPlaying){
        triggerAlarmSound();
    }
}

function triggerAlarmSound(){
    alarmPlaying = true;
    let sound = document.getElementById('alarm-sound');
    sound.play();
}

// let alarmTime = document.getElementById("alarm-time").value;
// let actualTime = document.getElementById('time').value;
// if(alarmTime===actualTime){
// }

