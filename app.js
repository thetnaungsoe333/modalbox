// UI
let getsignupbtn = document.getElementById('signup-btn'),
    getfullscreenbtn = document.getElementById('fullscreen-btn'),
    getclfullscreenbtn = document.getElementById('closefullscreen-btn');

let getmodal = document.querySelector('.modal'),
    getbtnclose = document.querySelector('.btn-close');

    // console.log(getmodal);      // <div id="signupmodal" class="modal">

    getsignupbtn.addEventListener('click',function(){
        getmodal.style.display = "block";
    });

    getbtnclose.addEventListener('click',function(){
        getmodal.style.display = "none";
    });

    window.onclick = function(e){
        // console.log(e.target);      // <div id="signupmodal" class="modal" style="display: block;">

        if(e.target === getmodal){
            getmodal.style.display = "none";
        }

    }

    // console.log(document);      // HTMLDocument 
    // console.log(document.documentElement);      // <html>

    const getdocelement = document.documentElement;

    getfullscreenbtn.addEventListener('click',function(){
        if(getdocelement.requestFullscreen){
            getdocelement.requestFullscreen();
        }else if(getdocelement.webkitRequestFullscreen){
            getdocelement.webkitRequestFullscreen();
        }else if(getdocelement.msRequestFullscreen){
            getdocelement.msRequestFullscreen();
        }

        getclfullscreenbtn.style.display = "inline-block";

    });

    getclfullscreenbtn.addEventListener('click',function(){
        if(document.exitFullscreen){
            document.exitFullscreen();
        }else if(document.webkitExitFullscreen){
            document.webkitExitFullscreen();
        }else if(document.msExitFullscreen){
            document.msExitFullscreen();
        }
    });
    














