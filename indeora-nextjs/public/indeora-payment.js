/* Frontend adapter only. Remains inactive until the developer supplies same-origin server endpoints. */
(()=>{
 const form=document.getElementById('indeora-payment-form');if(!form)return;
 const button=document.getElementById('indeora-payment-submit');const status=document.getElementById('indeora-payment-status');
 const config=window.INDEORA_PAYMENT_CONFIG||{};
 const isLocalEndpoint=value=>{try{const u=new URL(value,location.origin);return typeof value==='string'&&value.startsWith('/')&&!value.startsWith('//')&&u.origin===location.origin;}catch{return false;}};
 const enabled=config.enabled===true&&isLocalEndpoint(config.createOrderUrl)&&isLocalEndpoint(config.verifyPaymentUrl);
 const unavailable='Le paiement en ligne sera disponible prochainement. Pour régler votre voyage dès maintenant, contactez notre équipe.';
 const ready='Vous serez redirigé vers la fenêtre de paiement Razorpay. Vos coordonnées de carte ne sont pas saisies sur cette page.';
 button.disabled=!enabled;if(enabled){status.textContent=ready;form.querySelector('.indeora-payment-provider').textContent='Paiement par carte · Razorpay';}
 let busy=false;let checkoutPromise;
 function amountInCents(value){const normalized=String(value).trim().replace(/\s/g,'').replace(',','.');if(!/^\d+(\.\d{1,2})?$/.test(normalized))return null;const [whole,fraction='']=normalized.split('.');const result=Number(whole)*100+Number(fraction.padEnd(2,'0'));return Number.isSafeInteger(result)&&result>0?result:null;}
 function reset(){busy=false;button.disabled=!enabled;form.removeAttribute('aria-busy');}
 function loadCheckout(){
  if(window.Razorpay)return Promise.resolve();
  if(!checkoutPromise)checkoutPromise=new Promise((resolve,reject)=>{
   const script=document.createElement('script');script.src='https://checkout.razorpay.com/v1/checkout.js';script.async=true;
   script.onload=()=>window.Razorpay?resolve():reject(new Error('checkout'));script.onerror=()=>{script.remove();checkoutPromise=null;reject(new Error('checkout'));};document.head.append(script);
  });return checkoutPromise;
 }
 async function post(url,body){const headers={'Content-Type':'application/json'};if(config.csrfToken)headers['X-CSRF-Token']=config.csrfToken;const response=await fetch(url,{method:'POST',credentials:'same-origin',headers,body:JSON.stringify(body),signal:AbortSignal.timeout(30000)});if(!response.ok)throw new Error('request');return response.json();}
 form.addEventListener('submit',async event=>{
  event.preventDefault();if(!enabled){status.textContent=unavailable;return;}if(busy||!form.reportValidity())return;
  const input=form.elements.amountEuro;const amount=amountInCents(input.value);
  input.setCustomValidity(amount===null?'Indiquez un montant en euros avec deux décimales maximum.':'');if(amount===null){input.reportValidity();return;}
  busy=true;button.disabled=true;form.setAttribute('aria-busy','true');status.textContent='Préparation de votre règlement…';
  try{
   const data=new FormData(form);
   const order=await post(config.createOrderUrl,{bookingReference:String(data.get('bookingReference')).trim(),payerName:String(data.get('payerName')).trim(),payerEmail:String(data.get('payerEmail')).trim(),paymentStage:data.get('paymentStage'),requestedAmount:amount,currency:'EUR'});
   // The server must validate the invoice and compute the amount independently.
   if(order.currency!=='EUR'||order.amount!==amount||!Number.isSafeInteger(order.amount)||order.amount<=0||!/^order_[A-Za-z0-9]+$/.test(order.orderId||'')||!/^rzp_(test|live)_[A-Za-z0-9]+$/.test(order.keyId||''))throw new Error('order');
   await loadCheckout();
   const checkout=new window.Razorpay({key:order.keyId,order_id:order.orderId,amount:order.amount,currency:'EUR',name:'Indeora Voyages',description:'Règlement de votre voyage',prefill:{name:data.get('payerName'),email:data.get('payerEmail')},theme:{color:'#c7ac78'},modal:{ondismiss:()=>{if(busy){status.textContent='La fenêtre de paiement a été fermée. Vous pouvez reprendre votre règlement.';reset();}}},handler:async result=>{
    status.textContent='Vérification de votre règlement…';
    try{
     if(result.razorpay_order_id!==order.orderId)throw new Error('order');
     const verified=await post(config.verifyPaymentUrl,{orderId:order.orderId,paymentId:result.razorpay_payment_id,signature:result.razorpay_signature});
     if(verified.status==='captured'&&verified.currency==='EUR'&&verified.amount===order.amount){status.textContent='Votre règlement a été confirmé. Merci pour votre confiance.';button.textContent='RÈGLEMENT CONFIRMÉ';busy=false;form.removeAttribute('aria-busy');button.disabled=true;}
     else{status.textContent='Votre règlement est en cours de vérification. Contactez notre équipe avant de réessayer.';busy=false;form.removeAttribute('aria-busy');button.disabled=true;}
    }catch{status.textContent='La confirmation est momentanément indisponible. Contactez notre équipe avant de réessayer votre règlement.';busy=false;form.removeAttribute('aria-busy');button.disabled=true;}
   }});
   checkout.on('payment.failed',()=>{status.textContent='Le paiement n’a pas abouti. Vérifiez les informations affichées dans la fenêtre Razorpay ou contactez notre équipe.';});
   status.textContent=ready;checkout.open();
  }catch{status.textContent='Le règlement ne peut pas être lancé pour le moment. Vérifiez votre référence et le montant convenu, ou contactez notre équipe.';reset();}
 });
 form.elements.amountEuro.addEventListener('input',()=>form.elements.amountEuro.setCustomValidity(''));
})();
