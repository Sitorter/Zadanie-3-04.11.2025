/*

Wersja A jest błędna, bo najpierw sprawdza podzielność przez 3 i zwraca „Fizz”, więc dla 15 nie dojdzie do „FizzBuzz”

Kolejność warunków jest ważna, bo program działa od góry, FizzBuzz musi być pierwsze

typeof sprawdza typ danych, tu czy to liczba

NaN znaczy „Not a Number”, zwracamy gdy dane nie są liczbą

 */



function fizzBuzz(input){

    let output = undefined;

    if(typeof input !== 'number'){
        return NaN;
    }
    if(input%3==0 && input%3==0){
        output = "FizzBuzz";
    }
    if(input%3==0){
        output = "Fizz";
    }
    if(input%5==0){
        output = "Buzz";
    }
    if(output==undefined){
        return input;
    }else{
        return output;
    }
}

console.log(fizzBuzz(3));
console.log(fizzBuzz(5));
console.log(fizzBuzz(15));
console.log(fizzBuzz(7));
console.log(fizzBuzz("test"));