const canvas=document.getElementById("canvas");
const ctx=canvas.getContext("2d");
canvas.width=innerWidth;
canvas.height=innerHeight;

const colors=[
  "#ff6ec7","#ffd86f","#8cfffb","#ff9f1c","#ff4d6d",
  "#c77dff","#4cc9f0","#80ff72","#f72585","#ffd166"
];

let auto=false,interval;

addEventListener("resize",()=>{
  canvas.width=innerWidth;
  canvas.height=innerHeight;
});

canvas.addEventListener("click",e=>flower(e.clientX,e.clientY));

document.getElementById("auto").onclick=()=>{
  auto=!auto;
  if(auto){
    interval=setInterval(()=>{
      flower(Math.random()*canvas.width,Math.random()*canvas.height);
    },200);
  }else clearInterval(interval);
};

document.getElementById("clear").onclick=()=>{
  ctx.clearRect(0,0,canvas.width,canvas.height);
};

function flower(x,y){
  let petals=8;
  let size=0;
  let color=colors[Math.floor(Math.random()*colors.length)];
  let stemH=40+Math.random()*40;

  function draw(){
    ctx.save();
    ctx.translate(x,y);

    // stem
    ctx.strokeStyle="#3cff7a";
    ctx.lineWidth=2;
    ctx.beginPath();
    ctx.moveTo(0,0);
    ctx.lineTo(0,stemH);
    ctx.stroke();

    // petals
    ctx.fillStyle=color;
    for(let i=0;i<petals;i++){
      ctx.rotate((Math.PI*2)/petals);
      ctx.beginPath();
      ctx.ellipse(0,size,size/2,size,0,0,Math.PI*2);
      ctx.fill();
    }

    // center
    ctx.fillStyle="#ffd86f";
    ctx.beginPath();
    ctx.arc(0,0,size/3,0,Math.PI*2);
    ctx.fill();

    ctx.restore();

    if(size<25){
      size+=1.2;
      requestAnimationFrame(draw);
    }
  }
  draw();
}
