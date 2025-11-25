
// Interactive JS for Ilmaa site
document.addEventListener('DOMContentLoaded', ()=>{
  // Lightbox for gallery images
  const lightbox = document.createElement('div');
  lightbox.id = 'lightbox';
  document.body.appendChild(lightbox);
  lightbox.addEventListener('click', e=> {
    if(e.target !== e.currentTarget) return;
    lightbox.classList.remove('active');
  });

  document.querySelectorAll('.gallery img').forEach(img => {
    img.addEventListener('click', () => {
      const imgClone = document.createElement('img');
      imgClone.src = img.src;
      while (lightbox.firstChild) lightbox.removeChild(lightbox.firstChild);
      lightbox.appendChild(imgClone);
      lightbox.classList.add('active');
    });
  });

  // Typing effect for the header subtitle
  const subtitle = document.querySelector('.subtitle');
  const fullText = subtitle.dataset.text;
  let idx = 0;
  subtitle.textContent = '';
  function type(){
    if(idx <= fullText.length){
      subtitle.textContent = fullText.slice(0, idx);
      idx++;
      setTimeout(type, 40);
    }
  }
  type();

  // Confetti (simple particle hearts) when proposal clicked
  const proposal = document.querySelector('.proposal.big');
  proposal.addEventListener('click', ()=>{
    for(let i=0;i<30;i++) createHeart();
  });

  function createHeart(){
    const heart = document.createElement('div');
    heart.className = 'heart';
    heart.textContent = '❤';
    document.body.appendChild(heart);
    const size = Math.random()*18 + 12;
    heart.style.fontSize = size+'px';
    heart.style.left = Math.random()*100 + '%';
    heart.style.top = '20%';
    heart.style.opacity = '1';
    const duration = Math.random()*2000 + 2000;
    heart.animate([
      { transform: `translateY(0) scale(1) rotate(0deg)`, opacity:1 },
      { transform: `translateY(-400px) scale(1.3) rotate(${Math.random()*180-90}deg)`, opacity:0 }
    ], { duration: duration, easing: 'cubic-bezier(.2,.8,.2,1)' });
    setTimeout(()=> heart.remove(), duration+50);
  }

  // Small hearts on body click for fun
  document.body.addEventListener('click', (e)=>{
    if(e.target.closest('a') || e.target.closest('button')) return;
    const h = document.createElement('div');
    h.className='mini-heart';
    h.textContent='❤';
    h.style.left = (e.pageX - 8) + 'px';
    h.style.top = (e.pageY - 8) + 'px';
    document.body.appendChild(h);
    h.animate([{transform:'scale(1)', opacity:1}, {transform:'scale(1.8)', opacity:0}], {duration:800}).onfinish = ()=> h.remove();
  });

  // Smooth scroll for anchors
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click', e=>{
      e.preventDefault();
      document.querySelector(a.getAttribute('href')).scrollIntoView({behavior:'smooth'});
    });
  });

  // Simple slideshow autoplay for gallery
  const imgs = Array.from(document.querySelectorAll('.gallery img'));
  let current = 0;
  if(imgs.length){
    setInterval(()=>{
      imgs.forEach((im,i)=> im.parentElement.style.opacity = i===current? '1' : '0.35');
      current = (current+1) % imgs.length;
    }, 3500);
  }
});


// Floating petals and welcome modal with popping heart
(function(){
  // create N petals periodically
  function spawnPetal(){
    const petal = document.createElement('div');
    petal.className = 'petal';
    // choose emoji flower or petal
    const choices = ['🌸','🌺','🌷','❀','💮'];
    petal.textContent = choices[Math.floor(Math.random()*choices.length)];
    // randomize start horizontal position
    petal.style.left = (Math.random()*100) + 'vw';
    // random size
    const size = Math.random()*18 + 12;
    petal.style.fontSize = size + 'px';
    // random duration
    const dur = Math.random()*8000 + 6000;
    petal.style.animation = `fall ${dur}ms linear`;
    // small horizontal sway via transform origin
    const sway = Math.random()*60 - 30;
    petal.style.transform = `translateX(${sway}px)`;
    document.body.appendChild(petal);
    // remove after animation
    setTimeout(()=> petal.remove(), dur + 300);
  }

  // spawn petals continuously but not too many
  function startPetals(rate=900){
    // rate in ms between spawns
    const id = setInterval(()=> spawnPetal(), rate);
    return id;
  }

  // welcome modal (only show once per session)
  if(!sessionStorage.getItem('ilmaa_welcomed')){
    const modal = document.createElement('div');
    modal.id = 'welcome-modal';
    modal.innerHTML = `
      <div id="welcome-card" role="dialog" aria-modal="true">
        <h2>Welcome, Ilmaa ❤️</h2>
        <div id="pop-heart">❤</div>
        <p>You are loved beyond words. Click Enter to come in — little hearts and petals await.</p>
        <button id="enter-btn">Enter</button>
      </div>
    `;
    document.body.appendChild(modal);
    // handle heart pops every 500ms for 2.5 seconds
    const heartEl = document.getElementById('pop-heart');
    let count=0;
    const heartInterval = setInterval(()=>{
      heartEl.style.animation = 'pop .45s ease';
      setTimeout(()=> heartEl.style.animation = '', 460);
      count++;
      if(count>5) clearInterval(heartInterval);
    }, 480);

    document.getElementById('enter-btn').addEventListener('click', ()=>{
      sessionStorage.setItem('ilmaa_welcomed','1');
      // pop some hearts and start petals
      for(let i=0;i<20;i++){ createQuickHeart(); }
      startPetals(420);
      // fade modal out
      modal.style.transition = 'opacity .45s ease';
      modal.style.opacity = '0';
      setTimeout(()=> modal.remove(), 500);
    });
  } else {
    // if already welcomed in session, start petals immediately
    startPetals(600);
  }

  // helper to create quick hearts rising from modal center
  function createQuickHeart(){
    const h = document.createElement('div');
    h.className = 'heart';
    h.textContent = '❤';
    document.body.appendChild(h);
    h.style.left = (50 + (Math.random()*20-10)) + 'vw';
    h.style.top = (50 + (Math.random()*10-30)) + 'vh';
    const duration = Math.random()*1200 + 1200;
    h.animate([
      { transform: 'translateY(0) scale(1)', opacity:1 },
      { transform: `translateY(-220px) scale(1.3)`, opacity:0 }
    ], { duration: duration, easing:'cubic-bezier(.2,.9,.2,1)' });
    setTimeout(()=> h.remove(), duration+40);
  }
})();

// Music toggle
const bgm = document.getElementById("bgm");
const toggle = document.getElementById("musicToggle");
let playing = false;
toggle.addEventListener("click", ()=>{
    if(!playing){
        bgm.play();
        toggle.innerHTML = "Pause ♫";
        playing = true;
    } else {
        bgm.pause();
        toggle.innerHTML = "Music ♫";
        playing = false;
    }
});

};

// runaway NO button + glowing YES
const noBtn=document.getElementById("noBtn");
const yesBtn=document.getElementById("yesBtn");

yesBtn.style.boxShadow="0 0 18px 6px rgba(255,90,150,0.7)";
yesBtn.style.transition="0.3s";

noBtn.addEventListener("mouseover", ()=>{
    let x=Math.random()*60-30;
    let y=Math.random()*60-30;
    noBtn.style.transform=`translate(${x}px,${y}px)`;
    noBtn.style.transition="0.2s";
});


// --- HARD FORCED YES MODE ---
const marryModal=document.getElementById("marryMeModal");
const yesBtn=document.getElementById("yesBtn");
const noBtn=document.getElementById("noBtn");

// NO button becomes impossible to click
noBtn.addEventListener("mouseover", ()=>{
    noBtn.style.transform = "translate(" + (Math.random()*200-100) + "px," + (Math.random()*200-100) + "px)";
});

// If she somehow clicks NO, we force YES
noBtn.addEventListener("click", ()=>{
    alert("No is not allowed 😭 Automatically choosing YES for you ❤️");
    yesBtn.click();
});

// YES button closes the popup
yesBtn.addEventListener("click", ()=>{
    alert("She said YES ❤️💍");
    marryModal.style.display="none";
});


// YES animation: heart burst, ring, sparkles, and final acceptance card
(function(){
  function createHearts(count){
    const container = document.createElement('div');
    container.className = 'heart-burst';
    document.body.appendChild(container);
    const colors = ['#ff6f9a','#ff89b6','#ffb3d1','#ff4d7a','#ffc0d4'];
    for(let i=0;i<count;i++){
      const h = document.createElement('div');
      h.className = 'h';
      h.style.left = (50 + Math.random()*160-80) + '%';
      h.style.top = (50 + Math.random()*120-60) + '%';
      h.style.color = colors[Math.floor(Math.random()*colors.length)];
      h.style.fontSize = (14 + Math.random()*36) + 'px';
      h.textContent = '❤';
      container.appendChild(h);
      // animate
      const delay = Math.random()*200;
      setTimeout(()=>{
        h.style.opacity = '1';
        h.style.transition = 'transform 900ms cubic-bezier(.2,.8,.2,1), opacity 900ms';
        h.style.transform = 'translate(-50%,-150%) scale(1.2)';
        h.style.opacity = '0';
      }, delay);
    }
    // remove after animation
    setTimeout(()=> container.remove(), 1200);
  }

  function createRing(){
    const ring = document.createElement('div');
    ring.className = 'ring-effect';
    document.body.appendChild(ring);
    // trigger animation
    requestAnimationFrame(()=> ring.classList.add('animate'));
    setTimeout(()=> ring.remove(), 1000);
  }

  function createSparkles(count){
    const sp = document.createElement('div');
    sp.className = 'sparkle';
    document.body.appendChild(sp);
    for(let i=0;i<count;i++){
      const s = document.createElement('div');
      s.className = 's';
      const angle = Math.random()*360;
      const radius = 40 + Math.random()*80;
      s.style.left = (50 + Math.cos(angle)*(radius/2)) + '%';
      s.style.top = (50 + Math.sin(angle)*(radius/2)) + '%';
      s.style.opacity = '1';
      sp.appendChild(s);
      const dur = 700 + Math.random()*600;
      s.style.transition = `transform ${dur}ms cubic-bezier(.2,.8,.2,1), opacity ${dur}ms`;
      setTimeout(()=>{ s.style.transform='translateY(-160px) scale(1.2)'; s.style.opacity='0'; }, Math.random()*120);
    }
    setTimeout(()=> sp.remove(), 1400);
  }

  function showFinalCard(){
    const final = document.createElement('div');
    final.className = 'yes-final';
    final.innerHTML = `
      <div class="card" role="status" aria-live="polite">
        <h1>She said YES! ❤️💍</h1>
        <p>Forever starts now. Thank you for saying YES, Ilmaa.</p>
      </div>
    `;
    document.body.appendChild(final);
    // little scale animation
    const card = final.querySelector('.card');
    card.style.transform = 'scale(.85)';
    card.style.opacity = '0';
    setTimeout(()=>{ card.style.transition='transform .5s cubic-bezier(.2,.8,.2,1), opacity .5s'; card.style.transform='scale(1)'; card.style.opacity='1'; }, 50);
  }

  // override yes button behavior
  const yesBtn = document.getElementById('yesBtn');
  if(yesBtn){
    yesBtn.removeEventListener && yesBtn.removeEventListener('click', ()=>{});
    yesBtn.addEventListener('click', (e)=>{
      e.preventDefault();
      // play animations
      createHearts(28);
      createRing();
      createSparkles(18);
      // close marry modal after short delay
      setTimeout(()=>{
        const marry = document.getElementById('marryMeModal');
        if(marry) marry.style.display='none';
        showFinalCard();
      }, 600);
    });
  }
})();
