export function random(len:number){
    const characters = "qwertyuiopasdfghjklzxcvbnm1234567890"
    const length = characters.length;
    let ans = "";
    for(let i = 0;i<len;i++){
        ans+=characters[Math.floor(Math.random()*length)]
    }
    return ans
}