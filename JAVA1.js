let mood = prompt("How are you doing today? 1 for good, 2 for ok, 3 for bad");
moodCheck();
console.log("Mood level: " + mood + "");


function getRandomColor() {
    var letters = '0123456789ABCDEF';
    var color = '#';
    for (var i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)]
    }
    return color;
}

function flashColors() {
    var flashes = document.querySelectorAll('.flash');
    console.log(flashes.length);
    flashes.forEach(function(flash) {
        var randomColor = getRandomColor();
        flash.style.backgroundColor = randomColor;
    })
}

setInterval(flashColors, 100);

function moodCheck(){
    if(mood == 1 || mood == 2 || mood == 3) {
       if (mood == 1) {
        alert("That is good to hear!");
        } 

        if (mood == 2) {
            alert("Ok, not a bad time!");
        }

        if(mood == 3) {
            alert("Ok! Hopefully your day goes better after looking at this webpage!");
        }
    }else{
        alert("You need to type in a valid number between 1-3");
        window.location.reload(true);
    }   
}