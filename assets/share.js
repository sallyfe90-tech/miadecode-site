(function(){
  var box=document.querySelector('.share'); if(!box) return;
  var url=location.href.split('#')[0], title=document.querySelector('h1')?document.querySelector('h1').textContent:document.title;
  var u=encodeURIComponent(url), t=encodeURIComponent(title);
  var links={wa:'https://wa.me/?text='+t+'%20'+u, fb:'https://www.facebook.com/sharer/sharer.php?u='+u, x:'https://x.com/intent/post?text='+t+'&url='+u, li:'https://www.linkedin.com/sharing/share-offsite/?url='+u, mail:'mailto:?subject='+t+'&body='+u};
  box.querySelectorAll('[data-net]').forEach(function(a){a.href=links[a.dataset.net];});
  var nat=box.querySelector('.native'), ok=box.querySelector('.share-ok');
  if(navigator.share){nat.hidden=false;nat.addEventListener('click',function(){navigator.share({title:title,url:url}).catch(function(){});});}
  box.querySelector('.copy').addEventListener('click',function(){
    var done=function(){ok.textContent='Lien copié !';setTimeout(function(){ok.textContent='';},2500);};
    if(navigator.clipboard){navigator.clipboard.writeText(url).then(done,function(){prompt('Copie ce lien :',url);});}else{prompt('Copie ce lien :',url);}
  });
})();
