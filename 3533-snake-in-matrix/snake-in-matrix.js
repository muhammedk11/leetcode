/**
 * @param {number} n
 * @param {string[]} commands
 * @return {number}
 */
var finalPositionOfSnake = function(n, commands) {
    count=0;
    for(let key of commands){
        switch(key){
            case "DOWN":count+=n;
                        console.log(count) 
                        break;
            case "RIGHT":count+=1;
                        console.log(count)
                        break;
            case "LEFT":count-=1;
                        console.log(count)
                        break;
            case "UP":count-=n;
                        console.log(count)
                        break;
                     
            default: console.log("invalid move")

        }
    }
    return count
};