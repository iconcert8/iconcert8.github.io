class CustomNav extends HTMLElement {
  constructor() {
    super();
  }

  connectedCallback() {
    const path = window.location.pathname;
    const active = (prefix) => path.startsWith(prefix) ? ' active' : '';
    this.innerHTML = `
    <style>
      .brand{
        display: inline-flex; align-items: center; gap: 6px;
        margin-left: 14px;
        color: black; font-weight: bold; text-decoration: none;
      }
      .brand img{ height: 22px; }
      .brand:hover{ color: black; opacity: .7; }
      body{
        padding-top: 50px;
      }
      .top-bar{
        position: fixed; top: 0; left: 0; right: 0; z-index: 1000;
        height: 50px;
        display: flex; align-items: center;
        background-color: white;
        border-bottom: 1px solid #F0F0F0;
      }
      #custom-title{
        position: absolute; left: 50%; transform: translateX(-50%);
        max-width: calc(100% - 340px);
        white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
        font-size: large;
        pointer-events: none;
      }
      .top-links{
        margin-left: auto; margin-right: 12px;
        display: flex; gap: 4px;
      }
      .top-links a{
        padding: 4px 10px;
        border-radius: 8px;
        color: #666666;
        font-size: 0.9rem;
        text-decoration: none;
      }
      .top-links a:hover{ color: black; background-color: #F6F6F6; }
      .top-links a.active{ color: black; font-weight: bold; }
      @media (max-width: 576px){
        #custom-title{ display: none; }
      }
      /* 넓은 화면: 왼쪽 세로 네비 */
      @media (min-width: 992px){
        body{ padding-top: 0; padding-left: 180px; }
        .top-bar{
          right: auto; bottom: 0; width: 180px; height: auto;
          flex-direction: column; align-items: stretch;
          padding: 20px 12px;
          border-bottom: none; border-right: 1px solid #F0F0F0;
        }
        .brand{ margin: 0 0 16px 8px; }
        #custom-title{ display: none; }
        .top-links{ margin: 0; flex-direction: column; gap: 2px; }
        .top-links a{ padding: 8px 10px; font-size: 1rem; }
        .top-links a.active{ background-color: #F6F6F6; }
      }
    </style>
    <div class="top-bar">
      <a class="brand" href="/index.html" aria-label="홈"><img src="/about/img/iconcert8.png" alt="iconcert8"></a>
      <p id="custom-title" class="m-0"></p>
      <nav class="top-links">
        <a class="${active('/about')}" href="/about/about.html">🧑 About</a>
        <a class="${active('/work')}" href="/work/work.html">🛠️ Work</a>
      </nav>
    </div>
    `;
  }
}

customElements.define('custom-nav', CustomNav);

const page = window.location.pathname;
if(page.startsWith("/work/")){
  const nav = document.getElementsByTagName('custom-nav')[0];
  const navTitle = document.getElementById('custom-title');
  const originTitle = nav.nextElementSibling.children[0];
  navTitle.innerHTML = originTitle.innerHTML;
  navTitle.style.opacity = 0;

  const opacityVariable = (1/originTitle.offsetTop);

  window.addEventListener('scroll', function(e) {
    let offset = originTitle.offsetTop - window.scrollY;
    navTitle.style.opacity = 1 < (1 - opacityVariable * offset) 
      ? 1 
      : (1 - opacityVariable * offset);
  });
}