const menuToggle=document.getElementById("menuToggle");
const siteNav=document.getElementById("siteNav");
if(menuToggle&&siteNav){
  menuToggle.addEventListener("click",()=>{const open=siteNav.classList.toggle("open");menuToggle.setAttribute("aria-expanded",String(open));menuToggle.setAttribute("aria-label",open?"Close navigation":"Open navigation");});
  siteNav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{siteNav.classList.remove("open");menuToggle.setAttribute("aria-expanded","false");menuToggle.setAttribute("aria-label","Open navigation");}));
}
const year=document.getElementById("year");if(year)year.textContent=new Date().getFullYear();

const chatButton=document.getElementById("warkfinChatButton");
const chatStatus=document.getElementById("warkfinChatStatus");
let chatOpenRequested=false;
let chatWaitTimer=null;
let chatConnectionStarted=false;
function showChatFallback(){
  if(chatStatus)chatStatus.textContent="Chat unavailable — retry";
}
function launchEmbeddedChat(){
  const api=window.Tawk_API;
  if(!window.warkfinTawkReady||!api||typeof api.showWidget!=="function"||typeof api.maximize!=="function"||typeof api.start!=="function")return false;
  try{
    if(!chatConnectionStarted){
      chatConnectionStarted=true;
      api.start({showWidget:true});
    }
    api.showWidget();
    api.maximize();
    return true;
  }catch(error){
    chatConnectionStarted=false;
    showChatFallback();
    return false;
  }
}
function openWarkfinChat(){
  chatOpenRequested=true;
  if(chatStatus)chatStatus.textContent="Connecting…";
  /* Load the third-party chat only after a deliberate visitor action. */
  window.dispatchEvent(new Event("warkfin:load-tawk"));
  if(launchEmbeddedChat())return;
  let attempts=0;
  const waitForChat=()=>{
    if(launchEmbeddedChat())return;
    attempts+=1;
    if(attempts<60)chatWaitTimer=window.setTimeout(waitForChat,250);
    else showChatFallback();
  };
  if(chatWaitTimer)window.clearTimeout(chatWaitTimer);
  waitForChat();
}
window.addEventListener("warkfin:tawk-ready",()=>{
  if(chatOpenRequested)launchEmbeddedChat();
});
window.addEventListener("warkfin:tawk-started",()=>{
  chatConnectionStarted=true;
  if(chatOpenRequested&&window.Tawk_API&&typeof window.Tawk_API.maximize==="function"){
    window.Tawk_API.showWidget();
    window.Tawk_API.maximize();
  }
});
if(chatButton)chatButton.addEventListener("click",openWarkfinChat);
document.addEventListener("click",event=>{
  const link=event.target.closest("[data-open-warkfin-chat]");
  if(link){event.preventDefault();openWarkfinChat();}
});
const guideContent={
 registration:{answer:"For UNICAL, JAMB, NYSC and other online registration support, tell us the exact portal or process and your deadline. Never send passwords or one-time codes in chat.",service:"Online registration"},
 printing:{answer:"For printing and document services, let us know the document type, number of pages, colour or black-and-white preference, and finishing needed. We will confirm the current charge before proceeding.",service:"Printing and document services"},
 academic:{answer:"For project formatting, typing, presentations and academic document support, tell us the document type, page count and deadline. Please do not share confidential research data in a public enquiry.",service:"Academic document support"},
 ict:{answer:"For computer, browsing, passport photo, training or general ICT help, briefly describe the device or task and when you need assistance.",service:"General ICT support"}
};
const guideAnswer=document.getElementById("guideAnswer"),guideContact=document.getElementById("guideContact");
document.querySelectorAll("[data-guide]").forEach(button=>button.addEventListener("click",()=>{
 const item=guideContent[button.dataset.guide];if(!item)return;
 document.querySelectorAll("[data-guide]").forEach(b=>{const selected=b===button;b.classList.toggle("selected",selected);b.setAttribute("aria-pressed",String(selected));});
 if(guideAnswer)guideAnswer.textContent=item.answer;
 if(guideContact){guideContact.href="#support";guideContact.removeAttribute("target");guideContact.removeAttribute("rel");guideContact.setAttribute("data-open-warkfin-chat","");}
}));
const requestForm=document.getElementById("requestForm");
if(requestForm){
 requestForm.addEventListener("submit",event=>{
  event.preventDefault();
  if(!requestForm.reportValidity())return;
  const data=new FormData(requestForm);
  const name=String(data.get("name")||"").trim(),phone=String(data.get("phone")||"").trim(),customerType=String(data.get("customerType")||"").trim(),studentCategory=String(data.get("studentCategory")||"").trim(),service=String(data.get("service")||"").trim(),message=String(data.get("message")||"").trim();
  const digits=phone.replace(/[^0-9]/g,"");
  const status=document.getElementById("formStatus");
  if(digits.length<8||digits.length>15){if(status)status.textContent="Please enter a valid phone number (8–15 digits).";return;}
  const body=["Good day Warkfin ICT Center.","","My name is "+name+". I would like to enquire about your service.","","Contact number: "+phone,"Customer relationship: "+customerType,"UNICAL / customer category: "+studentCategory,"Service required: "+service,"Additional details: "+(message||"I would appreciate your guidance on the next steps."),"","Please let me know the process, availability and current charges before proceeding.","","Thank you."].join("\n");
  if(status){
   status.replaceChildren();
   status.append(document.createTextNode("Your enquiry message is ready. Review it, then open WhatsApp to send it to Warkfin ICT Center."));
   const summary=document.createElement("textarea");
   summary.readOnly=true;summary.rows=7;summary.value=body;summary.setAttribute("aria-label","Enquiry message to review");
   summary.style.cssText="display:block;width:100%;margin-top:8px;padding:10px;border:1px solid #d8dee8;border-radius:8px;font:12px/1.5 sans-serif";
   status.append(summary);
   const link=document.createElement("a");
   link.className="btn btn-primary";link.href="https://wa.me/2348166017588?text="+encodeURIComponent(body);
   link.target="_blank";link.rel="noopener noreferrer";link.textContent="Continue to Warkfin WhatsApp Business ↗";
   link.style.cssText="display:inline-flex;margin-top:10px";
   status.append(link);
  }
 });
}
