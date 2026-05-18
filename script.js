const canvas = document.getElementById('paintCanvas');
const ctx = canvas.getContext('2d');//الفرشة [2d]
const clearBtn = document.getElementById('clearBtn');
const colorButtons = document.querySelectorAll('.color-btn');


//حجم اللوحة 
canvas.width = 600 ;
canvas.height = 400 ;

//
let isDrawing = false ; 
let currentColor = '#000000';


// اعدادات الفرشة 
ctx.lineWidth = 5 ; 
ctx.lineCap = 'round' ;
ctx.strokeStyle = currentColor; 


//دالة بداية الرسم
function startDrawing (e){
    isDrawing =true ;
    draw(e) ;
    
}

//عشان يوفق رسم لما اسيب الماوس 
function stopDrawing (){
    isDrawing = false ;
    ctx.beginPath();
}

//هنا الرسم الاساسي 

function draw(e){
    if (!isDrawing) return ;

    //مكان المواس بالزبط 
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX -rect.left ;
    const y = e.clientY - rect.top

    ctx.lineTo(x, y);
    ctx.stroke();
    ctx.beginPath;
    ctx.moveTo(x ,y);

}

canvas.addEventListener('mousedown' , startDrawing);
canvas.addEventListener('mouseup' , stopDrawing);
canvas.addEventListener('mousemove' , draw);


//تغير الالوان 
colorButtons.forEach(button => {
    button.addEventListener('click', () =>{
        currentColor = button.getAttribute('data-color');
        ctx.strokeStyle = currentColor;

        colorButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
    });
})


//زر المسح 
clearBtn.addEventListener('click', () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
});
