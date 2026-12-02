let num=prompt("Enter Number");
let arr=[];
for(let i=1;i<=num;i++){
    let str="";
    for(let j=0;j<i;j++){
        str= str + j+" "; 
    }
    arr.push(str);
}
for(let i=0;i<arr.length;i++){
    console.log(arr[i]);
}