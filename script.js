var a = "me"
var b = 2
var c
console.log(c);
console.log(typeof a);
console.log(typeof b);
console.log(a * b);
console.log(b === a.length);
console.log(b > a.length);


var money = prompt("Введите сумму:");
money = Number(money);

if (isNaN(money) || money <= 0) {
    console.log("Invalid Number");
} else {
    var percent = 0;
    if (money >= 100 && money <= 500) {
        percent = 5;
    } else if (money > 500 && money <= 1000) {
        percent = 10;
    } else if (money > 1000) {
        percent = 15;
    }

    var percentMoney = money * (percent / 100);
    var final = money - percentMoney;

    final = final.toFixed(2); 

    console.log("Сумма: " + money + "$");
    console.log("Скидка: " + percent + "%");
    console.log("Итого: " + final + "$");
}

