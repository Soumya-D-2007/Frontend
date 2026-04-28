
let count =0;
let timefunction=setInterval(()=>{
    count=count+1;
    if(count>10){
        clearInterval(timefunction)
    }else{
         console.log(count);
    }
    
}, 2000);