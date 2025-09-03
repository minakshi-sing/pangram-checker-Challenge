function isPangram(sentence, letters) {
let str=sentence.toLowerCase().match(/[a-z]/g);
let i=0;
let j=0;
while(i<str.length){
   if(letters.includes(str[i])){
 i++
}else{
  return false
}
}
while(j<letters.length){
  if(str.includes(letters[j])){
    j++
  }
  else{
    return false
  }
}
return true
}
