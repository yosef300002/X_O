
var ii = 0;
var sqouer1 = ["","","","","","","","",""];
function viwe(id){
    if(document.getElementById(`${id}`).innerHTML!="X"&&document.getElementById(`${id}`).innerHTML!="O"){
    if(ii%2==0){
        document.getElementById(`${id}`).innerHTML = "X";
        for(var i = 0 ; i < 9 ; i++){
            if(`p${i+1}`==id){
                sqouer1[i] = "X";
                count("O");
            }
        }
        ii=1
    }else {
        document.getElementById(`${id}`).innerHTML = "O";
        for(var i = 0 ; i < 9 ; i++){
            if(`p${i+1}`==id){
                sqouer1[i] = "O";
                count("X");
            }
        }
        ii+=1
    }
    }else{
        console.log("hello worlde........");
    }
    winner();
}
function winner(){
    if(sqouer1[0]==sqouer1[1]&&sqouer1[1]==sqouer1[2]&&sqouer1[0]!=""&&sqouer1[1]!=""&&sqouer1[2]!=""){
        document.getElementById("p1").style.backgroundColor = "orange"
        document.getElementById("p2").style.backgroundColor = "orange"
        document.getElementById("p3").style.backgroundColor = "orange"
        w(sqouer1[0]);
        setTimeout(function(){location.reload()},3000);
    }else if(sqouer1[3]==sqouer1[4]&&sqouer1[4]==sqouer1[5]&&sqouer1[3]!=""&&sqouer1[4]!=""&&sqouer1[5]!=""){
        document.getElementById("p4").style.backgroundColor = "orange"
        document.getElementById("p5").style.backgroundColor = "orange"
        document.getElementById("p6").style.backgroundColor = "orange"
        w(sqouer1[3]);
        setTimeout(function(){location.reload()},3000);
    }else if(sqouer1[6]==sqouer1[7]&&sqouer1[8]==sqouer1[7]&&sqouer1[6]!=""&&sqouer1[7]!=""&&sqouer1[8]!=""){
        document.getElementById("p7").style.backgroundColor = "orange"
        document.getElementById("p8").style.backgroundColor = "orange"
        document.getElementById("p9").style.backgroundColor = "orange"
        w(sqouer1[6]);
        setTimeout(function(){location.reload()},3000);
    }else if(sqouer1[0]==sqouer1[3]&&sqouer1[6]==sqouer1[0]&&sqouer1[0]!=""&&sqouer1[3]!=""&&sqouer1[6]!=""){
        document.getElementById("p1").style.backgroundColor = "orange"
        document.getElementById("p4").style.backgroundColor = "orange"
        document.getElementById("p7").style.backgroundColor = "orange"
        w(sqouer1[0]);
        setTimeout(function(){location.reload()},3000);
    }else if(sqouer1[1]==sqouer1[4]&&sqouer1[4]==sqouer1[7]&&sqouer1[1]!=""&&sqouer1[4]!=""&&sqouer1[7]!=""){
        document.getElementById("p2").style.backgroundColor = "orange"
        document.getElementById("p5").style.backgroundColor = "orange"
        document.getElementById("p8").style.backgroundColor = "orange"
        w(sqouer1[1]);
        setTimeout(function(){location.reload()},3000);
    }else if(sqouer1[2]==sqouer1[5]&&sqouer1[5]==sqouer1[8]&&sqouer1[8]!=""&&sqouer1[2]!=""&&sqouer1[5]!=""){
        document.getElementById("p3").style.backgroundColor = "orange"
        document.getElementById("p6").style.backgroundColor = "orange"
        document.getElementById("p9").style.backgroundColor = "orange"
        w(sqouer1[2]);
        setTimeout(function(){location.reload()},3000);
    }else if(sqouer1[0]==sqouer1[4]&&sqouer1[4]==sqouer1[8]&&sqouer1[0]!=""&&sqouer1[4]!=""&&sqouer1[8]!=""){
        document.getElementById("p1").style.backgroundColor = "orange"
        document.getElementById("p5").style.backgroundColor = "orange"
        document.getElementById("p9").style.backgroundColor = "orange"
        w(sqouer1[0]);
        setTimeout(function(){location.reload()},3000);
    }else if(sqouer1[2]==sqouer1[4]&&sqouer1[4]==sqouer1[6]&&sqouer1[6]!=""&&sqouer1[4]!=""&&sqouer1[2]!=""){
        document.getElementById("p3").style.backgroundColor = "orange"
        document.getElementById("p5").style.backgroundColor = "orange"
        document.getElementById("p7").style.backgroundColor = "orange"
        w(sqouer1[2])
        setTimeout(function(){location.reload()},3000);
    }
}
function count(value){
    document.getElementById("rightt").innerHTML = value;
}
function w(value){
    document.getElementById("right").innerHTML = value; 

}
function re(){
    location.reload();
}