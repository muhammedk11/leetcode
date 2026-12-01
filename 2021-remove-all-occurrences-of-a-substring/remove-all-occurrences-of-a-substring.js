/**
 * @param {string} s
 * @param {string} part
 * @return {string}
 */
var removeOccurrences = function(s, part) {
    do {
        let index = s.indexOf(part);
        if(index!==-1){
            let arr = s.split("");
            arr.splice(index, part.length);
            s = arr.join("");
        }
 

    } while (s.includes(part));
   
    return s;
};
