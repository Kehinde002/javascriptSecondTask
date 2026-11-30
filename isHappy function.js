const isHappy= function(x){
	let digit = x;
	let result = 0;
	let squareDigit = 0;
	let total  = 0;
	while(digit > 0){
	  let lastDigit = digit%10;
	  digit =math.floor(digit/10); 
	  squareDigit = result*result;
	  total +=squareDigit;
	  if (total === 1){
	  	return true;
	}
	else{
		return false;
	}
}
}
	  
