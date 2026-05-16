let password = "";

let gift1Done = false;
let gift2Done = false;
let gift3Done = false;

function press(num){

    if(password.length < 4){

        password += num;

        document.getElementById(
            "b" + password.length
        ).innerHTML = num;
    }
}

function checkPassword(){

    if(password === "1234"){

        document.getElementById(
            "passwordScreen"
        ).style.display = "none";

        document.getElementById(
            "videoScreen"
        ).style.display = "flex";

        document.getElementById(
            "birthdayVideo"
        ).play();
    }

    else{

        document.getElementById(
            "message"
        ).innerHTML = "Wrong Password ❌";

        password = "";

        document.getElementById("b1").innerHTML = "";
        document.getElementById("b2").innerHTML = "";
        document.getElementById("b3").innerHTML = "";
        document.getElementById("b4").innerHTML = "";
    }
}

function showGiftScreen(){

    document.getElementById(
        "videoScreen"
    ).style.display = "none";

    document.getElementById(
        "giftScreen"
    ).style.display = "flex";
}

function openGift1(){

    gift1Done = true;

    document.getElementById(
        "giftScreen"
    ).style.display = "none";

    document.getElementById(
        "gift1Screen"
    ).style.display = "flex";

    document.getElementById(
        "cakeVideo"
    ).play();

    checkAllGifts();
}

function openGift2(){

    gift2Done = true;

    document.getElementById(
        "giftScreen"
    ).style.display = "none";

    document.getElementById(
        "gift2Screen"
    ).style.display = "flex";

    checkAllGifts();
}

function openGift3(){

    gift3Done = true;

    document.getElementById(
        "giftScreen"
    ).style.display = "none";

    document.getElementById(
        "gift3Screen"
    ).style.display = "flex";

    checkAllGifts();
}

function backToGifts(){

    document.getElementById(
        "gift1Screen"
    ).style.display = "none";

    document.getElementById(
        "gift2Screen"
    ).style.display = "none";

    document.getElementById(
        "gift3Screen"
    ).style.display = "none";

    document.getElementById(
        "giftScreen"
    ).style.display = "flex";
}

function checkAllGifts(){

    if(
        gift1Done &&
        gift2Done &&
        gift3Done
    ){

        document.getElementById(
            "finalNextBtn"
        ).style.display = "block";
    }
}

function showSurpriseScreen(){

    document.getElementById(
        "giftScreen"
    ).style.display = "none";

    document.getElementById(
        "surpriseScreen"
    ).style.display = "flex";
}

function openFinalSurprise(){

    document.getElementById(
        "surpriseScreen"
    ).style.display = "none";

    document.getElementById(
        "finalVideoScreen"
    ).style.display = "flex";
}

function playFinalVideo(){

    let video = document.getElementById(
        "finalVideo"
    );

    video.style.display = "block";

    document.getElementById(
        "playBtn"
    ).style.display = "none";

    video.play();

    video.onended = function(){

        document.getElementById(
            "endBtn"
        ).style.display = "block";
    };
}

function showEndMessage(){

    document.getElementById(
        "finalVideoScreen"
    ).style.display = "none";

    document.getElementById(
        "endScreen"
    ).style.display = "flex";
}