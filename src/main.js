import './style.css';

const subjects = [
  { id: 'az', name: 'Azərbaycan dili', icon: '🇦🇿', detail: 'Oxuyub-anlama, qrammatika, yazı' },
  { id: 'math', name: 'Riyaziyyat', icon: '📐', detail: 'Cəbr, həndəsə, funksiyalar' },
  { id: 'en', name: 'İngilis dili', icon: '🇬🇧', detail: 'Reading, Grammar, Vocabulary, Writing' }
];

const saved = JSON.parse(localStorage.getItem('ar-progress') || '{}');
const state = { subject: 'az', topic: '', volume: 40, progress: saved };
const app = document.querySelector('#app');

function persist() {
  localStorage.setItem('ar-progress', JSON.stringify(state.progress));
}

function render() {
  const selected = subjects.find(s => s.id === state.subject);
  const done = Object.values(state.progress).filter(Boolean).length;
  app.innerHTML = `
    <header class="topbar">
      <div class="brand"><div class="brand-mark">AR</div><div><strong>ADAPTİV REPETİTOR</strong><small>Dərin diaqnostika · Tam mənimsəmə</small></div></div>
      <span class="status"><i></i> Hazırdır</span>
    </header>
    <main>
      <section class="hero">
        <div class="eyebrow">ŞƏXSİ ÖYRƏNMƏ SİSTEMİ</div>
        <h1>Biliklərini ölç.<br><span>Boşluqları aradan qaldır.</span></h1>
        <p>Sadəcə test deyil. Hər cavab təhlil olunur, zəif alt-bacarıqlar tapılır və fərdi öyrənmə yolu qurulur.</p>
        <div class="hero-stats"><div><b>3</b><small>Fənn</small></div><div><b>20–80</b><small>Diaqnostika sualı</small></div><div><b>3</b><small>Ardıcıl doğru hədəfi</small></div></div>
      </section>
      <section class="panel">
        <div class="section-head"><div><span class="eyebrow">01 / BAŞLANĞIC</span><h2>Diaqnostikanı qur</h2></div><span class="step">1 / 3</span></div>
        <label class="field-label">Fənn seç</label>
        <div class="subject-grid">
          ${subjects.map(s => `<button class="subject ${state.subject===s.id?'active':''}" data-subject="${s.id}"><span class="subject-icon">${s.icon}</span><strong>${s.name}</strong><small>${s.detail}</small></button>`).join('')}
        </div>
        <label class="field-label" for="topic">Mövzu və ya proqram</label>
        <input id="topic" class="text-input" placeholder="Məsələn: 11-ci sinif I yarımil proqramı" value="${escapeHtml(state.topic)}" />
        <label class="field-label">Diaqnostika həcmi</label>
        <div class="volume-grid">
          ${[20,40,80].map((n,i)=>`<button class="volume ${state.volume===n?'active':''}" data-volume="${n}"><b>${n}</b><span>sual</span><small>${['Sürətli · 2 blok','Orta · 4 blok','Tam xəritələmə · 8 blok'][i]}</small></button>`).join('')}
        </div>
        <div class="note">Hər dəfə yalnız 10 sual göstəriləcək. Növbəti blok əvvəlki cavabların analizindən sonra açılacaq.</div>
        <button class="primary" id="start">Diaqnostikanı başlat <span>→</span></button>
      </section>
      <section class="panel features">
        <div class="section-head"><div><span class="eyebrow">02 / ÖYRƏNMƏ</span><h2>Sistem nə edəcək?</h2></div></div>
        <div class="feature-list">
          <article><span>01</span><div><b>Dərin cavab analizi</b><small>Mövzu, alt-bacarıq, çətinlik və səhv tipi.</small></div></article>
          <article><span>02</span><div><b>Bilik xəritəsi</b><small>Güclü, orta və zəif sahələrin xəritəsi.</small></div></article>
          <article><span>03</span><div><b>Sokratik repetitor</b><small>İzah, yönləndirici sual və yeni nümunə.</small></div></article>
          <article><span>04</span><div><b>Tam mənimsəmə</b><small>Alt-mövzuda ardıcıl 3 düzgün cavab.</small></div></article>
        </div>
      </section>
      <section class="panel">
        <div class="section-head"><div><span class="eyebrow">03 / İRƏLİLƏYİŞ</span><h2>Mənim nəticələrim</h2></div></div>
        <div class="progress-card"><div class="progress-number">${done}</div><div><b>Öyrənmə qeydləri</b><small>Nəticələr bu cihazda saxlanılır.</small></div></div>
        <p class="muted">AI bağlantısı və bulud sinxronizasiyası qurulduqdan sonra nəticələr cihazlar arasında paylaşılacaq.</p>
      </section>
    </main>
    <footer>ADAPTİV REPETİTOR <span>İlkin versiya 0.1.0</span></footer>
  `;

  app.querySelectorAll('[data-subject]').forEach(b=>b.addEventListener('click',()=>{state.subject=b.dataset.subject;render();}));
  app.querySelectorAll('[data-volume]').forEach(b=>b.addEventListener('click',()=>{state.volume=Number(b.dataset.volume);render();}));
  app.querySelector('#topic').addEventListener('input',e=>state.topic=e.target.value);
  app.querySelector('#start').addEventListener('click',()=>{
    if(!state.topic.trim()){app.querySelector('#topic').focus();app.querySelector('#topic').classList.add('invalid');return;}
    state.progress.lastSetup={subject:selected.name,topic:state.topic,volume:state.volume,updatedAt:new Date().toISOString()};
    persist();
    alert('Diaqnostika parametrləri saxlanıldı. Növbəti mərhələdə sual bankı və AI analiz modulu qoşulacaq.');
  });
}

function escapeHtml(value='') {
  return value.replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}
render();