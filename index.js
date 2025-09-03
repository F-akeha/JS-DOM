let heading = document.getElementById("heading");
heading = "This is first heading";
let p = document.getElementById("new_p");
p = "This is new paragraph added by javascript";
let ul_menu = document.getElementById("ul_menu");
ul_menu.innerHTML +=
    `<ul>
        <li>second item</li>
        <li>third item</li>
    </ul>`;
let std_names = document.getElementById("std_names");
std_names.innerHTML +=
    `<option>Fakeha</option>
    <option>Memoona</option>
    <option>Saman</option>    
    <option>Saleha</option>`;

//   calculate result
function calculateResult() {
    let num1 = parseInt(document.getElementById("txt_num1").value);
    // document.writeln(num1);
    let num2 = parseInt(document.getElementById("txt_num2").value);
    let operator = document.getElementById("txt_operand").value;
    let result = 0;

    if (operator === "+") {
        result = num1 + num2;
        document.getElementById("txt_result").value = result;
    }
    else if (operator === "-") {
        result = num1 - num2;
        document.getElementById("txt_result").value = result;
    }
    else if (operator === "*") {
        result = num1 * num2;
        document.getElementById("txt_result").value = result;
    }
    else if (operator === "/") {
        result = num1 / num2;
        document.getElementById("txt_result").value = result;
    }
    else {
        document.writeln("Some error caught!");
    }
}
