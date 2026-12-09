// Update this value only after confirming the complete WhatsApp number with country code.
const WHATSAPP_NUMBER = "919199101999";
const nav = document.getElementById("nav");
const menu = document.querySelector(".menu-toggle");
menu.addEventListener("click",()=>{const open=nav.classList.toggle("open");menu.setAttribute("aria-expanded",String(open));});
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>nav.classList.remove("open")));
document.getElementById("year").textContent=new Date().getFullYear();
document.querySelectorAll('input[type="file"][data-preview]').forEach(input=>{
  input.addEventListener("change",()=>{
    const target=document.getElementById(input.dataset.preview);target.innerHTML="";
    const file=input.files&&input.files[0];if(!file)return;
    const url=URL.createObjectURL(file);const media=document.createElement(file.type.startsWith("video/")?"video":"audio");
    media.controls=true;media.src=url;target.appendChild(media);
    const note=document.createElement("small");note.textContent="Preview only on this device — this file is not uploaded.";target.appendChild(note);
  });
});
document.getElementById("booking-form").addEventListener("submit",e=>{
  e.preventDefault();const data=new FormData(e.currentTarget);
  const lines=["Hello Saurav Events! I want to enquire about a booking.","","Name: "+(data.get("name")||""),"Customer phone: "+(data.get("customerPhone")||""),"Service: "+(data.get("service")||""),"Event date: "+(data.get("date")||"Not decided"),"Location: "+(data.get("location")||"Not decided"),"Details: "+(data.get("details")||"Not provided")];
  const url="https://wa.me/"+WHATSAPP_NUMBER+"?text="+encodeURIComponent(lines.join("\n"));
  document.getElementById("form-status").textContent="Opening WhatsApp with your booking details…";
  window.open(url,"_blank","noopener");
});
document.getElementById("contact-whatsapp").href="https://wa.me/"+WHATSAPP_NUMBER+"?text="+encodeURIComponent("Hello Saurav Events, I would like to enquire about your services.");
document.getElementById("copy-upi").addEventListener("click",async()=>{
 try{await navigator.clipboard.writeText("6201358025@ybl");document.getElementById("copy-upi").textContent="Copied!";}
 catch(e){document.getElementById("copy-upi").textContent="6201358025@ybl";}
});
