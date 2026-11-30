const hammingWeight = function(number){
let count = 0;
let digit = 0;
while(number > 0){
	digit = number % 2;
	if(digit == 1){
	count++;
	}
	number = Math.floor(number/2);
	
}
return count;
}

