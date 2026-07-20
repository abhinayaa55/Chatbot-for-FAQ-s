const faqs = [
{
question:"what is your name",
answer:"I am a FAQ Chatbot."
},
{
question:"what is html",
answer:"HTML stands for HyperText Markup Language."
},
{
question:"what is css",
answer:"CSS is used to style web pages."
},
{
question:"what is javascript",
answer:"JavaScript is used to make web pages interactive."
},
{
question:"who created you",
answer:"I was created as a simple FAQ chatbot project."
}
];

function sendMessage(){

const input=document.getElementById("userInput");
const chat=document.getElementById("chatBox");

let question=input.value.toLowerCase();

chat.innerHTML += `<p class="user"><b>You:</b> ${input.value}</p>`;

let found=false;

for(let i=0;i<faqs.length;i++){

if(question.includes(faqs[i].question)){

chat.innerHTML += `<p class="bot"><b>Bot:</b> ${faqs[i].answer}</p>`;
found=true;
break;
}
}

if(!found){
chat.innerHTML += `<p class="bot"><b>Bot:</b> Sorry, I don't know the answer.</p>`;
}

input.value="";
chat.scrollTop=chat.scrollHeight;
}