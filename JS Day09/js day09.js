const para=document.getElementsByTagName("p");
console.log[para];
for(let i=0;i<para.length;i++){
    if(i%2===0){
        para.style.color="blue"
    }
    else {
        para.style.color="green"
    }
}
para[para.length-1].style.fontweight="bold"
// textcontent
// innertext
// innerhtml

const demo=document.getElementById("demo")
demo.textcontent="This is a new para"

// create a new element and append
const newpara=document.createElement("p")
newpara.textContent="This is a dynamically created paragraph";
console.log(newpara)

document.getElementByTd("content").append(newpara);
(newpara)

const image=document.createElement  