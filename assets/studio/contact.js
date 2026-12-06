/* Static contact form with optional Formspree delivery. */
class PortfolioContact extends HTMLElement {
  connectedCallback(){
    if(this.shadowRoot){
      this.observer.observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
      this.updateLanguage();
      return;
    }
    this.labels=[];
    const config=window.contactConfig;
    const root=this.attachShadow({mode:'open'});
    const node=(tag,parent=root)=>parent.appendChild(document.createElement(tag));
    const style=node('style');
    style.textContent=`:host{display:block;color:inherit;font:inherit}section,form{display:grid;gap:.8rem}a,button{display:inline-flex;align-items:center;min-height:44px;color:inherit}button{background:transparent;border:1px solid currentColor;padding:.4em .9em;font:inherit;cursor:pointer}nav{display:flex;gap:1rem;flex-wrap:wrap}label{display:grid;gap:.2em}input,textarea{box-sizing:border-box;width:100%;min-height:44px;padding:.6rem;font:inherit;color:inherit;background:transparent;border:1px solid currentColor}textarea{min-height:6rem}p{margin:0}img{max-width:100%;height:auto}:focus-visible{outline:3px solid #7197ff;outline-offset:2px}.trap{position:absolute;left:-10000px}`;
    const label=(el,zh,en)=>{this.labels.push([el,zh,en]);return el};
    const section=node('section'), nav=node('nav',section);
    const link=(zh,en,url)=>{const a=label(node('a',nav),zh,en);a.href=url;return a};
    link(config.email,config.email,'mailto:'+config.email);
    const copy=label(node('button',nav),'复制邮箱','Copy email');
    if(config.resume) link('下载简历 PDF','Download résumé PDF',config.resume).download='';
    for(const [name,url] of Object.entries(config.platforms)) if(url) link(name,name,url);
    link('电话 · 138-8899-7566','Phone · 138-8899-7566','tel:+8613888997566');
    if(config.wechatQr){const img=node('img',section);img.src=config.wechatQr;img.alt='微信二维码 / WeChat QR code';img.width=180;img.height=180;img.loading='lazy';img.decoding='async'}
    const status=node('p',section);status.setAttribute('role','status');
    this.feedback=(zh,en)=>{this.message=[zh,en];this.updateLanguage()};
    this.status=status;
    copy.onclick=async()=>{try{await navigator.clipboard.writeText(config.email);this.feedback('邮箱已复制。','Email copied.')}catch{this.feedback('请选中邮箱地址复制。','Select the email address to copy it.')}};
    if(config.formAction){
      const form=node('form',section);form.method='post';form.action=config.formAction;
      const field=(tag,name,zh,en)=>{const wrap=node('label',form);label(node('span',wrap),zh,en);const el=node(tag,wrap);el.name=name;el.required=true;return el};
      field('input','email','回复邮箱','Reply email').type='email';field('textarea','message','留言内容','Message');
      const trap=node('input',form);trap.name='_gotcha';trap.autocomplete='off';trap.tabIndex=-1;trap.className='trap';trap.setAttribute('aria-label','Leave empty');trap.setAttribute('aria-hidden','true');
      const send=label(node('button',form),'发送留言','Send message');send.type='submit';
      form.onsubmit=async event=>{event.preventDefault();if(send.disabled||trap.value)return;send.disabled=true;this.feedback('正在发送…','Sending…');
        try{const res=await fetch(form.action,{method:'POST',headers:{Accept:'application/json'},body:new FormData(form)});if(!res.ok)throw Error();form.reset();this.feedback('留言已发送。','Message sent.')}
        catch{this.feedback('发送失败，请稍后重试或通过邮箱联系。','Delivery failed. Try again or email me.')}
        finally{send.disabled=false}
      };
    }else{label(node('p',section),'项目合作与作品反馈可直接发送到上方邮箱。','For collaborations and feedback, use the email address above.')}
    this.observer=new MutationObserver(()=>this.updateLanguage());this.observer.observe(document.documentElement,{attributes:true,attributeFilter:['lang']});this.updateLanguage();
  }
  updateLanguage(){const en=document.documentElement.lang.startsWith('en');for(const [el,zh,english] of this.labels)el.textContent=en?english:zh;if(this.message)this.status.textContent=this.message[en?1:0]}
  disconnectedCallback(){this.observer?.disconnect()}
}
customElements.define('portfolio-contact',PortfolioContact);
