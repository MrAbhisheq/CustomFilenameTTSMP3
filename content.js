console.log("💉 Injecting into page context...");

const injectScript = src => {
  const script = document.createElement("script");
  script.src = chrome.runtime.getURL(src);
  script.onload = () => script.remove();
  (document.head || document.documentElement).append(script);
};

injectScript("xlsx.full.min.js");
injectScript("inject.js");

