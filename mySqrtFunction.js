const mySqrt = function(number){
let multiplication = 0;
if (number <0){
	return "invalid";
	}
for(let counter = 0; counter < number+1; counter++){
	multiplication = counter * counter
	if(multiplication > number){
		return counter-1;
	}
}
return "cannot find squareroot"


}

console.log(mySqrt(8));
console.log(mySqrt(14));
console.log(mySqrt(2));
console.log(mySqrt(5));
