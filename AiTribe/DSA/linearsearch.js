const arr =[1,2,8,3,7,1];
const key = 8;

function search(arr,key){
    for (let i=0;i<arr.length;i++){
        if (arr[i]===key) {
            return i;
        }
      
    }
    return -1;``
}
console.log(search(arr,key))
