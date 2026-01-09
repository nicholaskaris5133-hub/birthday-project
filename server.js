

const express = require("express");
const nodemailer = require("nodemailer");

// TEST EMAIL CONFIG
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: 'YOUR_GMAIL@gmail.com',       // replace with your Gmail
    pass: 'Id@591877211'           // replace with Gmail App Password
  }
});

function sendTestEmail() {
    const mailOptions = {
   from: 'patriciahwanjiku119@gmail.com',       // same Gmail
    to: 'nicholaskaris5133@gmail.com',     // replace with recipient email
    subject: 'Test Email from Birthday App',
    text: 'Hello! This is a test email from your server.'
  };

  transporter.sendMail(mailOptions, (error, info) => {
    if (error) {
      console.log('Email Error:', error);
    } else {
      console.log('Email sent:', info.response);
    }
  });
}
//const twilio = require("twilio");

const app = express();
app.use(express.json());

// ================= CONFIG =================
const EMAIL_USER = "YOUR_GMAIL@gmail.com";
const EMAIL_PASS = "YOUR_GMAIL_APP_PASSWORD";

//const accountSid = "TWILIO_ACCOUNT_SID";
//const authToken = "TWILIO_AUTH_TOKEN";
//const client = twilio(accountSid, authToken);

const WHATSAPP_FROM = "whatsapp:+14155238886";
const WHATSAPP_TO = "whatsapp:+254707176024";;

// ================= FRONTEND =================
app.get("/", (req, res) => {
  res.send(`
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>Musical Birthday Wish</title>
<style>
body {
  margin: 0;
  height: 100vh;
  background: linear-gradient(135deg,#0f2027,#203a43,#2c5364);
  display:flex;
  justify-content:center;
  align-items:center;
  font-family:Arial;
  color:white;
  overflow:hidden;
}

/* Container with blur + rotating red-blue border */
.container {
  position: relative;
  padding: 25px;
  width: 360px;
  text-align: center;
  border-radius: 16px;
  backdrop-filter:linear-gradient( to left, blue,rgb(98 ,122 ,157 ), rgb(80 ,91 ,160 ));
  background: rgba(173,216,230,0.3);
  z-index: 2;
  overflow: hidden;
  border: 4px solid;
  border-image: linear-gradient(0deg, red, blue) 1;
  animation: rotateBorder 5s linear infinite;
}

@keyframes rotateBorder {
  0% { border-image: linear-gradient(0deg, red, blue) 1; box-shadow: 0 0 20px rgba(255,0,0,0.4); }
  50% { border-image: linear-gradient(180deg, red, blue) 1; box-shadow: 0 0 50px rgba(255,0,255,0.7); }
  100% { border-image: linear-gradient(360deg, red, blue) 1; box-shadow: 0 0 20px rgba(255,0,0,0.4); }
}

/* Dropping hearts */
#hearts {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index:1;
}

.heart-drop {
  position: absolute;
  width: 20px;
  height: 20px;
  transform: rotate(-45deg);
  animation: fall linear forwards;
  /* color & pulse handled dynamically in JS */
}
.heart-drop:before, .heart-drop:after {
  content: "";
  position: absolute;
  width: 20px;
  height: 20px;
  border-radius: 50%;
}

/* Falling animation */
@keyframes fall {
  0% { transform: translateY(-30px) rotate(-45deg); opacity:1; }
  100% { transform: translateY(110vh) rotate(-45deg); opacity:0; }
}

/* Buttons + textarea */
h1{color:gold;}
textarea{
  width:100%;
  height:90px;
  border-radius:8px;
  padding:10px;
  border:none;
  resize:none;
}
button{
  margin:6px;
  padding:10px 16px;
  border:none;
  border-radius:8px;
  background:gold;
  cursor:pointer;
}
button:hover{background:orange}
</style>
</head>
<body>

<!-- Dropping hearts -->
<div id="hearts"></div>

<div class="container">
  <h1>🎶 Birthday Wish 🎶</br><i>to my love</i></h1>
  <p>
    Happy Birthday to you<br>
    Happy Birthday to you<br>
    Happy Birthday dear love<br>
    Happy Birthday to patriciah
  </p>

  <button onclick="startSong()">▶ Start</button>
  <button onclick="stopSong()">⏹ Stop</button>

  <h3>💖 Our Achievements</h3>
  <textarea id="msg" placeholder="Write what we achieved together..."></textarea>

  <button onclick="sendMessage()">📤 Send</button>
</div>

<script>
// ================= MUSIC =================
const AudioContext = window.AudioContext || window.webkitAudioContext;
const audioCtx = new AudioContext();
let playing=false;
const notes=[264,264,297,264,352,330,264,264,297,264,396,352];

function playNote(f,t){
  const o=audioCtx.createOscillator();
  const g=audioCtx.createGain();
  o.type="triangle";
  o.frequency.value=f;
  g.gain.setValueAtTime(0.0001,t);
  g.gain.exponentialRampToValueAtTime(0.3,t+.02);
  g.gain.exponentialRampToValueAtTime(0.0001,t+.6);
  o.connect(g);g.connect(audioCtx.destination);
  o.start(t);o.stop(t+.6);
}

function startSong(){
  if(playing) return;
  playing=true;
  audioCtx.resume();
  function loop(){
    if(!playing) return;
    let t=audioCtx.currentTime;
    notes.forEach((n,i)=>playNote(n,t+i*.5));
    setTimeout(loop,notes.length*500);
  }
  loop();
}
function stopSong(){playing=false}

// ================= DROPPING HEARTS =================
function randomColor() {
  const colors = ['crimson','hotpink','red','orange','magenta','yellow','purple'];
  return colors[Math.floor(Math.random()*colors.length)];
}

function createHeart() {
  const heart = document.createElement('div');
  heart.classList.add('heart-drop');
  const size = 15 + Math.random()*15;
  heart.style.width = size + 'px';
  heart.style.height = size + 'px';
  heart.style.left = Math.random() * 100 + 'vw';
  heart.style.animationDuration = (3 + Math.random() * 2) + 's';
  const color = randomColor();
  heart.style.background = color;
  heart.style.setProperty('--color', color);

  // before & after pseudo elements for heart shape
  heart.style.position = 'absolute';
  heart.style.transform = 'rotate(-45deg)';
  heart.style.zIndex = '1';
  heart.style.borderRadius = '0';
  heart.innerHTML = '<div style="position:absolute;width:100%;height:100%;background:'+color+';border-radius:50%;top:-50%;"></div><div style="position:absolute;width:100%;height:100%;background:'+color+';border-radius:50%;left:50%;"></div>';

  document.getElementById('hearts').appendChild(heart);

  // Pulse animation
  let scale = 1;
  const pulse = setInterval(()=>{
    scale = scale === 1 ? 1.3 : 1;
    heart.style.transform = 'rotate(-45deg) scale('+scale+')';
  }, 300);

  setTimeout(()=>{
    clearInterval(pulse);
    heart.remove();
  }, 5000);
}
setInterval(createHeart, 300);

// ================= SEND MESSAGE =================
async function sendMessage(){
  const message=document.getElementById("msg").value;
  const pageInfo={
    browser:navigator.userAgent,
    platform:navigator.platform,
    time:new Date().toLocaleString(),
    title:document.title
  };

  const res=await fetch("/send",{
    method:"POST",
    headers:{"Content-Type":"application/json"},
    body:JSON.stringify({message,pageInfo})
  });

  const result = await res.json();
  alert(result.success ? "Sent ❤️" : "Failed ❌");
}
</script>

</body>
</html>
  `);
});

// ================= BACKEND SEND =================
app.post("/send", async (req, res) => {
  const { message, pageInfo } = req.body;

  const finalMessage = `
💖 Birthday Message 💖

${message}

--- PAGE INFO ---
Browser: ${pageInfo.browser}
Platform: ${pageInfo.platform}
Time: ${pageInfo.time}
Title: ${pageInfo.title}
`;

  try {
    await transporter.sendMail({
      from: EMAIL_USER,
      to: "nicholaskaris5133@gmail.com",
      subject: "Birthday Memories ❤️",
      text: finalMessage
    });

    await client.messages.create({
      from: WHATSAPP_FROM,
      to: WHATSAPP_TO,
      body: finalMessage
    });

    res.json({ success: true });
  } catch (e) {
    console.error(e);
    res.status(500).json({ success: false });
  }
});

// ================= START SERVER =================
app.listen(3000, '0.0.0.0', () => {
  console.log('Server running on port 3000');
});
