function tab(){
    let table=document.getElementById('table').value;
    let tabofnum="";
    if(table.trim()===""){
        alert('PLEASE ENTER THE NUMBER');
    }else{
        for (let i = 1;i<=10; i++) {
            tabofnum += `${table} X ${i} = ${table*i}\n`
        }
       document.getElementById('result').innerText=tabofnum;
    }
}