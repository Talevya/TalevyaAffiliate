import { signIn } from './affiliate_api.js';
const form=document.querySelector('#signin'),password=document.querySelector('#password'),toggle=document.querySelector('#toggle'),status=document.querySelector('#status'),submit=form.querySelector('[type=submit]');
toggle.addEventListener('click',()=>{const show=password.type==='password';password.type=show?'text':'password';toggle.textContent=show?'Hide':'Show';toggle.setAttribute('aria-label',show?'Hide password':'Show password');toggle.setAttribute('aria-pressed',String(show));});
form.addEventListener('submit',async event=>{event.preventDefault();submit.disabled=true;status.textContent='';try{await signIn(form.email.value.trim(),password.value);}catch(error){status.textContent=error.message;}finally{submit.disabled=false;}});
document.querySelector('#join').addEventListener('click',()=>{status.textContent='Affiliate registration is not available yet.';});
