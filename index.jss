// script.js
const USERS = {
admin: { password: 'secret123', name: 'Administrator' },
user: { password: 'pass1234', name: 'Sample User' }
};
const form=document.getElementById('loginForm');
const username=document.getElementById('username');
const password=document.getElementById('password');
const remember=document.getElementById('remember');
const loginBtn=document.getElementById('loginBtn');
const message=document.getElementById('message');
const userMeta=document.getElementById('userMeta');
const passMeta=document.getElementById('passMeta');
const togglePassword=document.getElementById('togglePassword');


function setMessage(text,type='help'){message.className=type;message.textContent=text;}
function validateFields(){
const uOk=username.value.trim().length>=3;
const pOk=password.value.length>=6;
loginBtn.disabled=!(uOk&&pOk);
userMeta.textContent=uOk?'':'min 3 chars';
passMeta.textContent=pOk?'':'min 6 chars';
}
username.addEventListener('input',validateFields);
password.addEventListener('input',validateFields);
togglePassword.addEventListener('click',()=>{
const showing=password.type==='text';
password.type=showing?'password':'text';
togglePassword.textContent=showing?'Show':'Hide';
togglePassword.setAttribute('aria-label',showing?'Show password':'Hide password');
password.focus();
});
form.addEventListener('submit',(e)=>{
e.preventDefault();
setMessage('');
if(!form.checkValidity()){setMessage('Please fill out all fields correctly.','error');return;}
const u=username.value.trim();
const p=password.value;
if(USERS[u]&&USERS[u].password===p){
setMessage(Welcome, ${USERS[u].name}! Login successful.,'success');
if(remember.checked){try{localStorage.setItem('demo_username',u);}catch(_){}}
}else{setMessage('Invalid username or password.','error');}
});
(function init(){try{const saved=localStorage.getItem('demo_username');if(saved){username.value=saved;}}catch(_){ }validateFields();})();