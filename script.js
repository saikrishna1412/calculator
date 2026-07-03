let expression = "";

const history = document.getElementById("history");
const result = document.getElementById("result");

function append(value){

    expression += value;

    history.innerHTML = expression;
}

function clearDisplay(){

    expression = "";

    history.innerHTML = "";

    result.innerHTML = "0";

}

function calculate(){

    try{

        let exp = expression.replace(/%/g,"/100");

        let ans = eval(exp);

        result.innerHTML = ans;

        expression = ans.toString();

    }

    catch{

        result.innerHTML = "Error";

    }

}

function plusMinus(){

    if(expression=="") return;

    try{

        expression=(-eval(expression)).toString();

        history.innerHTML=expression;

        result.innerHTML=expression;

    }

    catch{

        result.innerHTML="Error";

    }

}