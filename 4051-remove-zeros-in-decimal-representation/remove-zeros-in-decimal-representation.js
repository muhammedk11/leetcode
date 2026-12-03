/**
 * @param {number} n
 * @return {number}
 */
var removeZeros = function(n) {
    n=n.toString();
   let number="";
    for(let key of n){
     if(key!=0){
         number+=key
     }
    }
    return Number(number)

};
