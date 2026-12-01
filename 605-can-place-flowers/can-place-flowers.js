/**
 * @param {number[]} flowerbed
 * @param {number} n
 * @return {boolean}
 */
var canPlaceFlowers = function(flowerbed, n) {
    let count=0
    for (let key=0;key<flowerbed.length;key++){
        if (flowerbed[key]==0 && flowerbed[key+1]!=1 && flowerbed[key-1]!=1){
            console.log(key,flowerbed[key])
                count++;
                flowerbed[key]=1

        }
      
    }
     return count>=n?true:false
    
};
