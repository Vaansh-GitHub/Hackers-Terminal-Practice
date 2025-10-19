console.log('Script Loading...');

let button=document.getElementsByClassName("but")[0];
button.addEventListener("click",()=>{
    button.style.display="none";
    console.log('Hello');
    hackSystem();
});

function addProcess(content)
{
    let cont=document.querySelector(".container");

    let div=document.createElement("div");

    let p=document.createElement("p");
    p.innerHTML=content;
    p.className="content";

    let e1=document.createElement("p");
    e1.innerHTML=".";
    e1.className="ellipses1";

    let e2=document.createElement("p");
    e2.innerHTML=".";
    e2.className="ellipses2";

    let e3=document.createElement("p");
    e3.innerHTML=".";
    e3.className="ellipses3";

    div.append(p);
    div.append(e1);
    div.append(e2);
    div.append(e3);

    cont.append(div);
    return div;
}
function addDone(content)
{
    let cont=document.querySelector(".container");

    let div=document.createElement("div");

    let p=document.createElement("p");
    p.innerHTML=content;
    p.className="content";

    div.append(p);
    cont.append(div);
}
async function hackSystem()
{
    let prom1 = new Promise((resolve,reject)=>{
    let div=addProcess("Initializing Hacking");
    setTimeout(()=>{
        div.style.display="none";
        addDone("Initializing Done.");
        resolve();
    },2000+Math.random()*6000);
    })

    let value1=await prom1;
    console.log(value1);

    let prom2 = new Promise((resolve,reject)=>{
    let div=addProcess("Reading Your Files");
    setTimeout(()=>{
        div.style.display="none";
        addDone("Reading Done.");
        resolve();
    },2000+Math.random()*6000);
    })

    let value2=await prom2;
    console.log(value2);

    let prom3 = new Promise((resolve,reject)=>{
    let div=addProcess("Password Files Detected");
    setTimeout(()=>{
        div.style.display="none";
        addDone("Password Reading Done.");
        resolve();
    },2000+Math.random()*6000);
    })

    let value3=await prom3;
    console.log(value3);

    let prom4 = new Promise((resolve,reject)=>{
    let div=addProcess("Sending all passwords and personal files to server");
    setTimeout(()=>{
        div.style.display="none";
        addDone("Transfer Done.");
        resolve();
    },2000+Math.random()*6000);
    })

    let value4=await prom4;
    console.log(value4);

    let prom5 = new Promise((resolve,reject)=>{
    let div=addProcess("Cleaning Up");
    setTimeout(()=>{
        div.style.display="none";
        addDone("Clean up  Done.");
        resolve();
    },2000+Math.random()*6000);
    })

    let value5=await prom5;
    console.log(value5);
}