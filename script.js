const btn = document.querySelector("#speak-btn");
const ans = document.querySelector('#ans');
const spydiv = document.querySelector('.first-page')
const maindiv = document.querySelector('.login-page')
const output = document.querySelector('#ans')
const recognition = new SpeechRecognition() || webkitSpeechRecognition()
recognition.lang = "hi-IN"
output.innerHTML = " "
recognition.onresult = (event)=>{
    const text = event.results[0][0].transcript
    if (text == "खुल जा सिम सिम") {
        console.log('donee .. ');
        setTimeout(() => {
            maindiv.classList.remove('hide')
            spydiv.style.display = "none"
        }, 1500);
        output.innerHTML = "correct , you entered";
        output.style.color = "green"
    }else {
    output.innerHTML = "incorrect , please try again!";
    output.style.color = "red";
    setTimeout(() => {
      output.innerHTML = " ";
    }, 1500);
  }
    
}
btn.addEventListener('click',()=>{
    console.log("hello world");
    recognition.start()
})

recognition.error= (event)=>{
    console.log('error',event.error);   
}