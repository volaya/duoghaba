(function(){
  'use strict';

  /* Cabecera: fondo sólido al hacer scroll */
  var header=document.querySelector('.site-header');
  var onScroll=function(){header.classList.toggle('scrolled',window.scrollY>30);};
  window.addEventListener('scroll',onScroll,{passive:true});
  onScroll();

  /* Video del hero: garantizar reproducción automática */
  var video=document.getElementById('video-hero');
  if(video){video.play().catch(function(){});}

  /* Botón de sonido (empieza silenciado por las políticas de autoplay) */
  var btn=document.getElementById('btn-sonido');
  if(btn&&video){
    var setLabel=function(){btn.textContent=video.muted?'Activar sonido':'Silenciar';};
    btn.addEventListener('click',function(){
      video.muted=!video.muted;
      if(!video.muted){video.play().catch(function(){});}
      setLabel();
    });
    setLabel();
  }

  /* Menú móvil */
  var toggle=document.querySelector('.nav-toggle');
  if(toggle){
    toggle.addEventListener('click',function(){document.body.classList.toggle('nav-open');});
  }
  document.querySelectorAll('.site-nav a').forEach(function(a){
    a.addEventListener('click',function(){document.body.classList.remove('nav-open');});
  });

  /* Aparición de elementos al hacer scroll */
  var reducido=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var objetivos=document.querySelectorAll('.reveal');
  if(reducido||!('IntersectionObserver' in window)){
    objetivos.forEach(function(el){el.classList.add('visible');});
  }else{
    var io=new IntersectionObserver(function(entradas){
      entradas.forEach(function(e){
        if(e.isIntersecting){e.target.classList.add('visible');io.unobserve(e.target);}
      });
    },{threshold:.15,rootMargin:'0px 0px -8% 0px'});
    objetivos.forEach(function(el){io.observe(el);});
  }

  /* Galería de vídeos: ventana emergente con reproductor de YouTube */
  var modal=document.getElementById('video-modal');
  var cajaEmbed=document.getElementById('video-modal-embed');
  if(modal&&cajaEmbed){
    var cierraVideo=function(){
      modal.hidden=true;
      cajaEmbed.innerHTML='';
      document.body.style.overflow='';
    };
    document.querySelectorAll('.video-thumb').forEach(function(btn){
      btn.addEventListener('click',function(){
        var id=btn.getAttribute('data-yt');
        var inicio=btn.getAttribute('data-start');
        var src='https://www.youtube-nocookie.com/embed/'+encodeURIComponent(id)+'?autoplay=1&rel=0';
        if(inicio){src+='&start='+parseInt(inicio,10);}
        cajaEmbed.innerHTML='<iframe src="'+src+'" title="Vídeo de YouTube" '
          +'allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" '
          +'allowfullscreen></iframe>';
        modal.hidden=false;
        document.body.style.overflow='hidden';
        var cerrar=modal.querySelector('.video-modal-cerrar');
        if(cerrar){cerrar.focus();}
      });
    });
    modal.querySelectorAll('[data-cierra]').forEach(function(el){
      el.addEventListener('click',cierraVideo);
    });
    document.addEventListener('keydown',function(e){
      if(e.key==='Escape'&&!modal.hidden){cierraVideo();}
    });
  }
})();
