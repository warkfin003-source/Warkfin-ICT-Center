const TAWK_CHAT_URL="https://tawk.to/chat/6b377927ddf5454313e23562/1kb8b2hle/";
const menuToggle=document.getElementById("menuToggle");
const siteNav=document.getElementById("siteNav");
if(menuToggle&&siteNav){
  menuToggle.addEventListener("click",()=>{const open=siteNav.classList.toggle("open");menuToggle.setAttribute("aria-expanded",String(open));menuToggle.setAttribute("aria-label",open?"Close navigation":"Open navigation");});
  siteNav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{siteNav.classList.remove("open");menuToggle.setAttribute("aria-expanded","false");menuToggle.setAttribute("aria-label","Open navigation");}));
}
const year=document.getElementById("year");if(year)year.textContent=new Date().getFullYear();

const chatLauncher=document.getElementById("warkfinChatLauncher");
const chatButton=document.getElementById("warkfinChatButton");
const chatNotice=document.getElementById("warkfinChatNotice");
const noticeClose=document.getElementById("warkfinNoticeClose");
const noticeOpen=document.getElementById("warkfinNoticeOpen");
const chatStatus=document.getElementById("warkfinChatStatus");
let chatReady=false;
let chatOpenRequested=false;
let noticeDismissed=false;
function setChatStatus(status){
  if(!chatStatus)return;
  chatStatus.textContent=status==="online"?"Our team is available":status==="away"?"Leave a message anytime":status==="offline"?"Leave an enquiry anytime":"We're here to help";
}
function openWarkfinChat(){
  chatOpenRequested=true;
  if(chatNotice)chatNotice.hidden=true;
  if(window.Tawk_API&&typeof window.Tawk_API.showWidget==="function"&&typeof window.Tawk_API.maximize==="function"){
    window.Tawk_API.showWidget();
    window.Tawk_API.maximize();
    return;
  }
  if(chatReady){
    window.open(TAWK_CHAT_URL,"_blank","noopener,noreferrer");
    return;
  }
  let attempts=0;
  const waitForChat=()=>{
    if(window.Tawk_API&&typeof window.Tawk_API.showWidget==="function"&&typeof window.Tawk_API.maximize==="function"){
      window.Tawk_API.showWidget();
      window.Tawk_API.maximize();
    }else if(++attempts<16){
      window.setTimeout(waitForChat,250);
    }else{
      window.open(TAWK_CHAT_URL,"_blank","noopener,noreferrer");
    }
  };
  waitForChat();
}
if(chatButton)chatButton.addEventListener("click",openWarkfinChat);
if(noticeOpen)noticeOpen.addEventListener("click",openWarkfinChat);
if(noticeClose)noticeClose.addEventListener("click",()=>{noticeDismissed=true;if(chatNotice)chatNotice.hidden=true;});
document.addEventListener("click",event=>{
  const link=event.target.closest("[data-open-warkfin-chat]");
  if(link){event.preventDefault();openWarkfinChat();}
});
if(chatLauncher){
  window.setTimeout(()=>{
    if(!chatOpenRequested&&!noticeDismissed&&chatNotice&&chatNotice.hidden){
      chatNotice.hidden=false;
    }
  },7000);
}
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
  openWarkfinChat();
  const showSummary=()=>{
   if(status){status.replaceChildren();status.append(document.createTextNode("Your enquiry summary is ready. Paste it into the Warkfin chat when it opens:"));const summary=document.createElement("textarea");summary.readOnly=true;summary.rows=7;summary.value=body;summary.setAttribute("aria-label","Enquiry summary to copy");summary.style.cssText="display:block;width:100%;margin-top:8px;padding:10px;border:1px solid #d8dee8;border-radius:8px;font:12px/1.5 sans-serif";status.append(summary);summary.focus();summary.select();}
  };
  if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(body).then(()=>{if(status)status.textContent="Your enquiry summary has been copied. Paste it into the Warkfin private live chat.";}).catch(showSummary);}else{showSummary();}
 });
}
