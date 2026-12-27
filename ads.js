(()=>{const A=window.Capacitor?.isNativePlatform?.()&&window.Capacitor.Plugins.AdMob;if(!A)return;
const REWARD="ca-app-pub-3940256099942544/5224354917",BREAK="ca-app-pub-3940256099942544/1033173712";
const ready=A.initialize().catch(()=>{});let busy=false;const give=get;
get=async(c,l,t)=>{if(busy)return;busy=true;say("Loading ad…");try{await ready;await A.prepareRewardVideoAd({adId:REWARD,isTesting:true});const r=await A.showRewardVideoAd();if(r)give(c,l,t)}catch(e){say("Ad not available. Check your internet.")}busy=false};
A.addListener("onRewardedVideoAdDismissed",()=>{busy=false});
const end=finish;finish=()=>{const over=end();if(over)setTimeout(async()=>{try{await ready;await A.prepareInterstitial({adId:BREAK,isTesting:true});await A.showInterstitial()}catch(e){}},4000);return over};
})();
