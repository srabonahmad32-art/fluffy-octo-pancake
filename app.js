function send(){
  const input=document.getElementById('msg');
  const chat=document.getElementById('chat');
  const user=document.createElement('p');
  user.textContent="You: "+input.value;
  chat.appendChild(user);

  const bot=document.createElement('p');
  bot.textContent="AI: Demo response from Bolting.now.us";
  chat.appendChild(bot);
  input.value="";
}