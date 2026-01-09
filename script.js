
const scroll = new LocomotiveScroll({
  el: document.querySelector("#main"),
  smooth: true,
});

var timeout;

function SecondAnim() {
  let xScroll = 1;
  let yScroll = 1;

  let xPrev = 0;
  let yPrev = 0;

  window.addEventListener("mousemove", function (dets) {
    clearTimeout(timeout);

    let xdiff = dets.clientX - xPrev;
    let ydiff = dets.clientY - yPrev;

    xScroll = gsap.utils.clamp(0.8, 1.2, xdiff);
    yScroll = gsap.utils.clamp(0.8, 1.2, ydiff);

    xPrev = dets.clientX;
    yPrev = dets.clientY;

    Circle(xScroll, yScroll);
    timeout = setTimeout(() => {
      document.querySelector("#mini-circle").style.transform = `translate(${
        dets.clientX
      }px , ${dets.clientY}px) scale(${1} , ${1})`;
    }, 100);
  });
}
SecondAnim();

const firstAnim = () => {
  var tl = gsap.timeline();

  tl.from("#nav", {
    y: "-10",
    duration: 1,
    opacity: 0,
    ease: Expo.easeInOut,
  });
  tl.to(".bound", {
    y: 0,
    ease: Expo.easeInOut,
    stagger: 0.2,
    duration: 1.5,
  });

  tl.from(".anchor", {
    y: -10,
    opacity: 0,
    duration: 1,
    ease: Power2.easeInOut,
  });
};

function Circle(xScroll, yScroll) {
  window.addEventListener("mousemove", function (dets) {
    document.querySelector(
      "#mini-circle"
    ).style.transform = `translate(${dets.clientX}px , ${dets.clientY}px) scale(${xScroll} , ${yScroll})`;
  });
}
firstAnim();
Circle();


function thirdAnim () {
    let Elems = document.querySelectorAll('.elem');
    Elems.forEach(Elem => {

     var rotate = 0;
     var differ = 0;



     
        Elem.addEventListener('mousemove' , function(dets){

       var diff =   dets.clientY - Elem.getBoundingClientRect().top;

       differ = dets.clientX - rotate;
       rotate = dets.clientX

            gsap.to(Elem.querySelector('img') , {
                opacity : 1,
                ease : Power3,
                top : diff,
                left : dets.clientX,
                rotate : gsap.utils.clamp(-20 , 20, differ * 0.5)
            })
        })
         Elem.addEventListener('mouseleave' , function(dets){

    //    var diff =   dets.clientY - Elem.getBoundingClientRect().top;

       differ = dets.clientX - rotate;
       rotate = dets.clientX

            gsap.to(Elem.querySelector('img') , {
                opacity : 0,
                ease : Power3,
                
            })
        })
    })
    
}


thirdAnim();

let menu = document.getElementById('menu');
let cross = document.getElementById('cross');

let tl = gsap.timeline({ paused: true });

tl.to('#tagso', {
  right: 0,
  duration: 0.5
})
.from('#tagso h5', {
  x: 100,
  stagger: 0.4,
  duration: 0.5,
  opacity: 0
})
.from('#tagso i', {
  opacity: 0
});

menu.addEventListener('click', function () {
  tl.play();
});

cross.addEventListener('click', function () {
  tl.reverse();
});
