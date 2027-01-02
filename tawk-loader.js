/* Warkfin Support Desk — external loader, permitted by the site's script-src 'self' policy. */
(function(){
  "use strict";
  window.Tawk_API=window.Tawk_API||{};
  /* Only connect after a visitor deliberately opens the Support Desk. */
  window.Tawk_API.autoStart=false;
  window.Tawk_LoadStart=new Date();

  window.warkfinTawkReady=false;

  window.Tawk_API.onBeforeLoad=function(){
    if(typeof window.Tawk_API.hideWidget==="function")window.Tawk_API.hideWidget();
  };

  window.Tawk_API.onLoad=function(){
    if(typeof window.Tawk_API.hideWidget==="function")window.Tawk_API.hideWidget();
    var status=typeof window.Tawk_API.getStatus==="function"?window.Tawk_API.getStatus():"";
    var label=document.getElementById("warkfinChatStatus");
    if(label)label.textContent=status==="online"?"Our team is available":status==="away"?"Leave a message anytime":status==="offline"?"Leave an enquiry anytime":"We're here to help";
    window.warkfinTawkReady=true;
    window.dispatchEvent(new Event("warkfin:tawk-ready"));
  };

  window.Tawk_API.onStatusChange=function(status){
    var label=document.getElementById("warkfinChatStatus");
    if(label)label.textContent=status==="online"?"Need a hand?":status==="away"?"Leave a message anytime":"Leave an enquiry anytime";
  };

  window.Tawk_API.onChatStarted=function(){
    window.dispatchEvent(new Event("warkfin:tawk-started"));
  };

  window.Tawk_API.onChatMaximized=function(){
    var launcher=document.getElementById("warkfinChatLauncher");
    if(launcher)launcher.classList.add("chat-is-open");
  };

  window.Tawk_API.onChatMinimized=function(){
    if(typeof window.Tawk_API.hideWidget==="function")window.Tawk_API.hideWidget();
    var launcher=document.getElementById("warkfinChatLauncher");
    if(launcher)launcher.classList.remove("chat-is-open");
  };

  window.Tawk_API.onChatHidden=function(){
    var launcher=document.getElementById("warkfinChatLauncher");
    if(launcher)launcher.classList.remove("chat-is-open");
  };

  var script=document.createElement("script");
  script.async=true;
  script.src="https://embed.tawk.to/6b377927ddf5454313e23562/1kb8b2hle";
  script.charset="UTF-8";
  script.setAttribute("crossorigin","*");
  script.onerror=function(){
    var status=document.getElementById("warkfinChatStatus");
    if(status)status.textContent="Chat connection unavailable — please retry";
  };
  (document.head||document.body).appendChild(script);
})();
