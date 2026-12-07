/**
 * NXG Hightech - Common Static Header, Footer & Shared Modals
 * Works offline (file://) and on any static web host with zero build step.
 */
(function (global) {
  'use strict';

  const SITE_CONFIG = {
    name: 'NXG HIGHTECH',
    companyFullName: 'NXG Hightech (P) Ltd',
    phonePrimary: '+91 95400 94200',
    phoneTel: '+919540094200',
    phoneNx: '+91 99102 59612',
    phoneNxTel: '+919910259612',
    emailInfo: 'info@nxghightech.com',
    linkedin: 'https://linkedin.com',
    youtube: 'https://youtube.com/@nxghightech',
    facebook: 'https://facebook.com',
    instagram: 'https://instagram.com'
  };

  function navActiveClass(page, current) {
    return page === current
      ? 'text-[#0084d6] font-bold border-b-2 border-[#0084d6] pb-1 text-sm'
      : 'text-slate-700 hover:text-[#0084d6] transition-colors text-sm font-semibold';
  }

  function mobileNavActiveClass(page, current) {
    if (page === current) {
      return 'mobile-nav-link flex items-center justify-between text-[#0084d6] bg-blue-50/70 px-3 py-2 rounded-lg font-bold';
    }
    return 'mobile-nav-link flex items-center justify-between text-slate-700 hover:text-[#0084d6] px-3 py-2 rounded-lg hover:bg-slate-50 transition font-medium';
  }

  function nxgWordmarkSvg() {
    return (
      '<svg width="86" height="32" viewBox="0 0 120 44" fill="none" xmlns="http://www.w3.org/2000/svg" class="h-8 w-auto">' +
      '<path d="M4 26V4H10.5L22.5 18.2V4H28.5V26H22.2L10 11.6V26H4Z" fill="#0d1d38"/>' +
      '<path d="M33.5 4H41.2L48.5 13.8L44.2 19.3L33.5 4Z" fill="#0d1d38"/>' +
      '<path d="M55.8 4H63.5L41.2 26H33.2L55.8 4Z" fill="#0070e0"/>' +
      '<path d="M49.2 15.6L53.6 11.1L63.8 26H55.8L49.2 15.6Z" fill="#0d1d38"/>' +
      '<path d="M80.5 26.4C73.2 26.4 67.8 21.6 67.8 15C67.8 8.4 73.3 3.6 80.7 3.6C85.8 3.6 89.6 5.6 91.6 9.1L86.1 11.9C84.9 9.9 83.1 8.9 80.7 8.9C76.7 8.9 74.1 11.4 74.1 15C74.1 18.7 76.7 21.2 80.7 21.2C83.7 21.2 85.7 19.9 86.4 17.8H80.3V13.2H92.5V16C92.5 22.5 87.8 26.4 80.5 26.4Z" fill="#0d1d38"/>' +
      '<text x="5" y="39" fill="#1e293b" font-family="Plus Jakarta Sans, sans-serif" font-size="9.5" font-weight="800" letter-spacing="4.6">HIGHTECH</text>' +
      '</svg>'
    );
  }

  function renderEnterpriseHeader(activePage) {
    const solActive = ['nx-ug', 'teamcenter', 'solid-edge', 'star-ccm', 'flotherm-xt', 'solutions'].includes(activePage);
    const resActive = ['events', 'event-registration'].includes(activePage);

    return `
  <header class="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200 transition-all duration-200 shadow-sm" id="mainHeader">
    <div class="max-w-[1360px] mx-auto px-4 sm:px-6">
      <div class="flex items-center justify-between h-16 sm:h-[76px]">
        <a href="index.html" class="flex items-center gap-2 sm:gap-3 flex-shrink-0">
          <img src="assets/site_logo.png" alt="NXG HIGHTECH Logo" class="h-8 sm:h-11 w-auto object-contain">
          <div class="flex flex-col">
            <span class="text-sm sm:text-xl font-black tracking-tight text-[#091124] leading-none">${SITE_CONFIG.name}</span>
            <span class="text-[8px] sm:text-[9px] font-bold tracking-wider sm:tracking-widest text-[#0084d6] uppercase mt-0.5">SIEMENS SOLUTION PARTNER</span>
          </div>
        </a>

        <nav class="hidden lg:flex items-center gap-6 xl:gap-8">
          <a href="index.html" class="${navActiveClass('home', activePage)}">Home</a>
          <a href="about.html" class="${navActiveClass('about', activePage)}">About</a>

          <div class="relative dropdown group py-2">
            <button class="flex items-center gap-1 ${solActive ? 'text-[#0084d6] font-bold' : 'text-slate-700 hover:text-[#0084d6]'} transition-colors text-sm font-semibold">
              <span>Solutions</span>
              <i class="fa-solid fa-chevron-down text-[10px] text-slate-400 group-hover:text-[#0084d6] transition-transform group-hover:rotate-180"></i>
            </button>
            <div class="dropdown-menu absolute top-full left-0 hidden w-64 bg-white border border-slate-200 rounded-xl shadow-xl py-2 z-50">
              <a href="nx-ug.html" class="flex items-center gap-2.5 px-4 py-2.5 text-xs text-slate-700 hover:bg-slate-50 hover:text-[#0084d6]">
                <i class="fa-solid fa-cube text-[#0084d6] w-4"></i>
                <div>
                  <div class="font-bold">Siemens NX (CAD / CAM)</div>
                  <div class="text-[10px] text-slate-500">Product Design &amp; 5-Axis CAM</div>
                </div>
              </a>
              <a href="teamcenter.html" class="flex items-center gap-2.5 px-4 py-2.5 text-xs text-slate-700 hover:bg-slate-50 hover:text-[#0084d6]">
                <i class="fa-solid fa-sitemap text-[#00a3a6] w-4"></i>
                <div>
                  <div class="font-bold">Teamcenter PLM</div>
                  <div class="text-[10px] text-slate-500">Lifecycle &amp; BOM Collaboration</div>
                </div>
              </a>
              <a href="solid-edge.html" class="flex items-center gap-2.5 px-4 py-2.5 text-xs text-slate-700 hover:bg-slate-50 hover:text-[#0084d6]">
                <i class="fa-solid fa-shapes text-blue-500 w-4"></i>
                <div>
                  <div class="font-bold">Solid Edge</div>
                  <div class="text-[10px] text-slate-500">Synchronous 3D Design</div>
                </div>
              </a>
              <a href="star-ccm.html" class="flex items-center gap-2.5 px-4 py-2.5 text-xs text-slate-700 hover:bg-slate-50 hover:text-[#0084d6]">
                <i class="fa-solid fa-wind text-cyan-600 w-4"></i>
                <div>
                  <div class="font-bold">Simcenter STAR-CCM+</div>
                  <div class="text-[10px] text-slate-500">CFD &amp; Multiphysics Simulation</div>
                </div>
              </a>
              <a href="flotherm-xt.html" class="flex items-center gap-2.5 px-4 py-2.5 text-xs text-slate-700 hover:bg-slate-50 hover:text-[#0084d6]">
                <i class="fa-solid fa-fire-flame-curved text-amber-500 w-4"></i>
                <div>
                  <div class="font-bold">Simcenter FloTHERM XT</div>
                  <div class="text-[10px] text-slate-500">Electronics Cooling Analysis</div>
                </div>
              </a>
              <a href="services.html" class="flex items-center gap-2.5 px-4 py-2.5 text-xs text-slate-700 hover:bg-slate-50 hover:text-[#0084d6]">
                <i class="fa-solid fa-gears text-purple-600 w-4"></i>
                <div>
                  <div class="font-bold">Tecnomatix</div>
                  <div class="text-[10px] text-slate-500">Digital Factory &amp; Robotics</div>
                </div>
              </a>
            </div>
          </div>

          <div class="relative dropdown group py-2">
            <button class="flex items-center gap-1 text-slate-700 hover:text-[#0084d6] transition-colors text-sm font-semibold">
              <span>Industries</span>
              <i class="fa-solid fa-chevron-down text-[10px] text-slate-400 group-hover:text-[#0084d6] transition-transform group-hover:rotate-180"></i>
            </button>
            <div class="dropdown-menu absolute top-full left-0 hidden w-56 bg-white border border-slate-200 rounded-xl shadow-xl py-2 z-50">
              <a href="index.html#industries" class="block px-4 py-2 text-xs text-slate-700 hover:bg-slate-50 hover:text-[#0084d6]">Mold-Tool-Die</a>
              <a href="index.html#industries" class="block px-4 py-2 text-xs text-slate-700 hover:bg-slate-50 hover:text-[#0084d6]">Automotive &amp; EV</a>
              <a href="index.html#industries" class="block px-4 py-2 text-xs text-slate-700 hover:bg-slate-50 hover:text-[#0084d6]">Consumer Goods</a>
              <a href="index.html#industries" class="block px-4 py-2 text-xs text-slate-700 hover:bg-slate-50 hover:text-[#0084d6]">Plastic Components</a>
              <a href="index.html#industries" class="block px-4 py-2 text-xs text-slate-700 hover:bg-slate-50 hover:text-[#0084d6]">Medical Devices</a>
              <a href="index.html#industries" class="block px-4 py-2 text-xs text-slate-700 hover:bg-slate-50 hover:text-[#0084d6]">Sheet Metal &amp; Machinery</a>
            </div>
          </div>

          <div class="relative dropdown group py-2">
            <button class="flex items-center gap-1 ${activePage === 'services' ? 'text-[#0084d6] font-bold' : 'text-slate-700 hover:text-[#0084d6]'} transition-colors text-sm font-semibold">
              <span>Services</span>
              <i class="fa-solid fa-chevron-down text-[10px] text-slate-400 group-hover:text-[#0084d6] transition-transform group-hover:rotate-180"></i>
            </button>
            <div class="dropdown-menu absolute top-full left-0 hidden w-60 bg-white border border-slate-200 rounded-xl shadow-xl py-2 z-50">
              <a href="services.html" class="block px-4 py-2 text-xs text-slate-700 hover:bg-slate-50 hover:text-[#0084d6]">Software Sales &amp; Support</a>
              <a href="teamcenter.html" class="block px-4 py-2 text-xs text-slate-700 hover:bg-slate-50 hover:text-[#0084d6]">Teamcenter Implementation</a>
              <a href="services.html" class="block px-4 py-2 text-xs text-slate-700 hover:bg-slate-50 hover:text-[#0084d6]">Legacy CAD Data Migration</a>
              <a href="services.html" class="block px-4 py-2 text-xs text-slate-700 hover:bg-slate-50 hover:text-[#0084d6]">Design &amp; Simulation Consultancy</a>
              <a href="nx-ug.html#capabilities" class="block px-4 py-2 text-xs text-slate-700 hover:bg-slate-50 hover:text-[#0084d6]">CAM &amp; Post-Processor Service</a>
            </div>
          </div>

          <div class="relative dropdown group py-2">
            <button class="flex items-center gap-1 ${resActive ? 'text-[#0084d6] font-bold' : 'text-slate-700 hover:text-[#0084d6]'} transition-colors text-sm font-semibold">
              <span>Resources</span>
              <i class="fa-solid fa-chevron-down text-[10px] text-slate-400 group-hover:text-[#0084d6] transition-transform group-hover:rotate-180"></i>
            </button>
            <div class="dropdown-menu absolute top-full left-0 hidden w-52 bg-white border border-slate-200 rounded-xl shadow-xl py-2 z-50">
              <a href="events.html" class="block px-4 py-2 text-xs text-slate-700 hover:bg-slate-50 hover:text-[#0084d6]">Events &amp; Tech Forum</a>
              <a href="event-registration.html" class="block px-4 py-2 text-xs text-slate-700 hover:bg-slate-50 hover:text-[#0084d6]">Event Registration</a>
            </div>
          </div>

          <a href="contact-us.html" class="${navActiveClass('contact', activePage)}">Contact Us</a>
        </nav>

        <div class="flex items-center gap-2 sm:gap-3.5">
          <a href="index.html#solutions" class="p-1.5 text-slate-500 hover:text-[#0084d6] transition text-sm sm:text-base flex-shrink-0" title="Search Solutions">
            <i class="fa-solid fa-magnifying-glass"></i>
          </a>

          <button onclick="openExpertModal()" class="hidden sm:inline-flex items-center gap-2 bg-[#0084d6] hover:bg-[#0074be] active:scale-95 text-white text-xs sm:text-sm font-bold px-5 sm:px-6 py-2.5 rounded-full shadow-md shadow-blue-500/20 transition whitespace-nowrap">
            <span>Talk to an Expert</span>
            <i class="fa-solid fa-arrow-right text-[11px]"></i>
          </button>

          <button onclick="openExpertModal()" class="sm:hidden flex flex-col items-center justify-center bg-[#0084d6] hover:bg-[#0074be] active:scale-95 text-white text-[10px] font-bold w-[74px] h-[50px] rounded-full shadow-md shadow-blue-500/25 leading-tight flex-shrink-0">
            <span>Talk to</span>
            <span class="inline-flex items-center gap-1">an <i class="fa-solid fa-arrow-right text-[8px]"></i></span>
            <span>Expert</span>
          </button>

          <button id="mobileMenuBtn" aria-label="Toggle Menu" class="lg:hidden p-1.5 text-slate-800 hover:text-[#0084d6] transition text-xl flex-shrink-0 ml-1">
            <i class="fa-solid fa-bars"></i>
          </button>
        </div>
      </div>
    </div>

    <div id="mobileMenu" class="hidden lg:hidden bg-white/98 backdrop-blur-xl border-b border-slate-200 px-5 py-4 shadow-2xl transition-all duration-300">
      <div class="flex flex-col gap-1 text-xs sm:text-sm font-semibold divide-y divide-slate-100">
        <div class="py-1.5 flex flex-col gap-1">
          <a href="index.html" class="${mobileNavActiveClass('home', activePage)}">
            <span class="flex items-center gap-2.5"><i class="fa-solid fa-house w-4"></i> Home</span>
            <i class="fa-solid fa-chevron-right text-[10px]"></i>
          </a>
          <a href="about.html" class="${mobileNavActiveClass('about', activePage)}">
            <span class="flex items-center gap-2.5"><i class="fa-solid fa-building w-4"></i> About Us</span>
            <i class="fa-solid fa-chevron-right text-[10px]"></i>
          </a>
        </div>

        <div class="py-2">
          <div class="text-[10px] font-bold text-slate-400 uppercase tracking-wider px-3 mb-1">Siemens Solutions</div>
          <div class="grid grid-cols-1 gap-1">
            <a href="nx-ug.html" class="mobile-nav-link flex items-center justify-between text-slate-700 hover:text-[#0084d6] px-3 py-1.5 rounded-lg hover:bg-slate-50 transition">
              <span class="flex items-center gap-2.5"><i class="fa-solid fa-cube text-[#0084d6] w-4"></i> Siemens NX (CAD / CAM)</span>
            </a>
            <a href="teamcenter.html" class="mobile-nav-link flex items-center justify-between text-slate-700 hover:text-[#0084d6] px-3 py-1.5 rounded-lg hover:bg-slate-50 transition">
              <span class="flex items-center gap-2.5"><i class="fa-solid fa-sitemap text-[#00a3a6] w-4"></i> Teamcenter PLM</span>
            </a>
            <a href="solid-edge.html" class="mobile-nav-link flex items-center justify-between text-slate-700 hover:text-[#0084d6] px-3 py-1.5 rounded-lg hover:bg-slate-50 transition">
              <span class="flex items-center gap-2.5"><i class="fa-solid fa-shapes text-blue-500 w-4"></i> Solid Edge</span>
            </a>
            <a href="star-ccm.html" class="mobile-nav-link flex items-center justify-between text-slate-700 hover:text-[#0084d6] px-3 py-1.5 rounded-lg hover:bg-slate-50 transition">
              <span class="flex items-center gap-2.5"><i class="fa-solid fa-wind text-cyan-600 w-4"></i> Simcenter STAR-CCM+</span>
            </a>
            <a href="flotherm-xt.html" class="mobile-nav-link flex items-center justify-between text-slate-700 hover:text-[#0084d6] px-3 py-1.5 rounded-lg hover:bg-slate-50 transition">
              <span class="flex items-center gap-2.5"><i class="fa-solid fa-fire-flame-curved text-amber-500 w-4"></i> Simcenter FloTHERM XT</span>
            </a>
            <a href="services.html" class="mobile-nav-link flex items-center justify-between text-slate-700 hover:text-[#0084d6] px-3 py-1.5 rounded-lg hover:bg-slate-50 transition">
              <span class="flex items-center gap-2.5"><i class="fa-solid fa-gears text-purple-600 w-4"></i> Tecnomatix &amp; Services</span>
            </a>
          </div>
        </div>

        <div class="py-2 flex flex-col gap-1">
          <a href="events.html" class="${mobileNavActiveClass('events', activePage)}">
            <span class="flex items-center gap-2.5"><i class="fa-solid fa-calendar-days text-[#0084d6] w-4"></i> Events &amp; Tech Forum</span>
            <span class="text-[9px] bg-cyan-100 text-[#0084d6] font-bold px-2 py-0.5 rounded-full">Upcoming</span>
          </a>
          <a href="event-registration.html" class="${mobileNavActiveClass('event-registration', activePage)}">
            <span class="flex items-center gap-2.5"><i class="fa-solid fa-id-card text-emerald-600 w-4"></i> Event Registration</span>
            <span class="text-[9px] bg-emerald-100 text-emerald-700 font-bold px-2 py-0.5 rounded-full">Passes</span>
          </a>
          <a href="contact-us.html" class="${mobileNavActiveClass('contact', activePage)}">
            <span class="flex items-center gap-2.5"><i class="fa-solid fa-envelope text-slate-400 w-4"></i> Contact Us</span>
            <i class="fa-solid fa-chevron-right text-[10px] text-slate-300"></i>
          </a>
        </div>

        <div class="pt-3">
          <button onclick="openExpertModal(); document.getElementById('mobileMenu').classList.add('hidden')" class="w-full bg-[#0084d6] hover:bg-[#0074be] text-white py-3 rounded-full font-bold text-xs flex items-center justify-center gap-2 shadow-lg shadow-blue-500/25 active:scale-95">
            <i class="fa-solid fa-comments"></i>
            <span>Talk to an Expert</span>
          </button>
        </div>
      </div>
    </div>
  </header>`;
  }

  function renderModernHeader(activePage, isOverlay) {
    const headerCls = isOverlay
      ? 'fixed top-0 left-0 right-0 z-50 transition-all duration-200'
      : 'sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200/70 transition-all duration-200';
    const contactCls = isOverlay
      ? 'text-white lg:text-white/95 hover:text-[#8dc2ff] transition-colors font-medium drop-shadow-[0_1px_2px_rgba(0,0,0,0.35)]'
      : 'hover:text-[#0070e0] transition-colors';

    const showTeamcenterLink = activePage === 'teamcenter';
    const showSimcenterLink = activePage === 'star-ccm';

    let navItems = `
      <div class="relative dropdown group py-2">
        <a href="index.html#solutions" class="flex items-center gap-1.5 text-[#1e293b] hover:text-[#0070e0] transition-colors">
          <span>Solutions</span>
          <i class="fa-solid fa-chevron-down text-[9px] opacity-65"></i>
        </a>
        <div class="dropdown-menu absolute top-full left-0 hidden w-60 bg-white border border-slate-200 rounded-xl shadow-xl py-2 z-50">
          <a href="nx-ug.html" class="block px-4 py-2 text-xs ${activePage === 'nx-ug' ? 'font-bold text-[#0070e0] bg-blue-50/60' : 'text-slate-700 hover:bg-slate-50 hover:text-[#0070e0]'}">Siemens NX (CAD / CAM)</a>
          <a href="teamcenter.html" class="block px-4 py-2 text-xs ${activePage === 'teamcenter' ? 'font-bold text-[#0070e0] bg-blue-50/60' : 'text-slate-700 hover:bg-slate-50 hover:text-[#0070e0]'}">Teamcenter PLM</a>
          <a href="solid-edge.html" class="block px-4 py-2 text-xs text-slate-700 hover:bg-slate-50 hover:text-[#0070e0]">Solid Edge</a>
          <a href="star-ccm.html" class="block px-4 py-2 text-xs ${activePage === 'star-ccm' ? 'font-bold text-[#0070e0] bg-blue-50/60' : 'text-slate-700 hover:bg-slate-50 hover:text-[#0070e0]'}">Simcenter STAR-CCM+</a>
          <a href="flotherm-xt.html" class="block px-4 py-2 text-xs text-slate-700 hover:bg-slate-50 hover:text-[#0070e0]">Simcenter FloTHERM XT</a>
        </div>
      </div>`;

    if (!showSimcenterLink) {
      navItems += `
      <div class="relative dropdown group py-2">
        <a href="nx-ug.html#platform" class="flex items-center gap-1.5 text-[#1e293b] hover:text-[#0070e0] transition-colors">
          <span>NX CAD</span>
          <i class="fa-solid fa-chevron-down text-[9px] opacity-65"></i>
        </a>
        <div class="dropdown-menu absolute top-full left-0 hidden w-56 bg-white border border-slate-200 rounded-xl shadow-xl py-2 z-50">
          <a href="nx-ug.html#platform" class="block px-4 py-2 text-xs text-slate-700 hover:bg-slate-50 hover:text-[#0070e0]">3D Modeling &amp; Surfacing</a>
          <a href="nx-ug.html#capabilities" class="block px-4 py-2 text-xs text-slate-700 hover:bg-slate-50 hover:text-[#0070e0]">Mold Design</a>
          <a href="nx-ug.html#capabilities" class="block px-4 py-2 text-xs text-slate-700 hover:bg-slate-50 hover:text-[#0070e0]">Reverse Engineering</a>
          <a href="nx-ug.html#capabilities" class="block px-4 py-2 text-xs text-slate-700 hover:bg-slate-50 hover:text-[#0070e0]">Progressive Die Design</a>
        </div>
      </div>
      <div class="relative dropdown group py-2">
        <a href="nx-ug.html#capabilities" class="flex items-center gap-1.5 text-[#1e293b] hover:text-[#0070e0] transition-colors">
          <span>NX CAM</span>
          <i class="fa-solid fa-chevron-down text-[9px] opacity-65"></i>
        </a>
        <div class="dropdown-menu absolute top-full left-0 hidden w-56 bg-white border border-slate-200 rounded-xl shadow-xl py-2 z-50">
          <a href="nx-ug.html#capabilities" class="block px-4 py-2 text-xs text-slate-700 hover:bg-slate-50 hover:text-[#0070e0]">2.5 to 5-Axis Milling</a>
          <a href="nx-ug.html#impact" class="block px-4 py-2 text-xs text-slate-700 hover:bg-slate-50 hover:text-[#0070e0]">Production Case Study</a>
        </div>
      </div>`;
    }

    if (showTeamcenterLink) {
      navItems += `
      <div class="relative dropdown group py-2">
        <a href="teamcenter.html" class="flex items-center gap-1.5 text-[#0070e0] font-semibold border-b-2 border-[#0070e0] pb-1">
          <span>Teamcenter</span>
          <i class="fa-solid fa-chevron-down text-[9px]"></i>
        </a>
        <div class="dropdown-menu absolute top-full left-0 hidden w-56 bg-white border border-slate-200 rounded-xl shadow-xl py-2 z-50">
          <a href="#what-is-teamcenter" class="block px-4 py-2 text-xs text-slate-700 hover:bg-slate-50 hover:text-[#0070e0]">Digital Thread &amp; PLM</a>
          <a href="#capabilities" class="block px-4 py-2 text-xs text-slate-700 hover:bg-slate-50 hover:text-[#0070e0]">Core Capabilities</a>
          <a href="#deployment" class="block px-4 py-2 text-xs text-slate-700 hover:bg-slate-50 hover:text-[#0070e0]">Teamcenter X SaaS</a>
        </div>
      </div>`;
    }

    if (showSimcenterLink) {
      navItems += `
      <div class="relative dropdown group py-2">
        <a href="star-ccm.html" class="flex items-center gap-1.5 text-[#0070e0] font-semibold">
          <span>Simcenter</span>
          <i class="fa-solid fa-chevron-down text-[9px]"></i>
        </a>
        <div class="dropdown-menu absolute top-full left-0 hidden w-56 bg-white border border-slate-200 rounded-xl shadow-xl py-2 z-50">
          <a href="#physics" class="block px-4 py-2 text-xs text-slate-700 hover:bg-slate-50 hover:text-[#0070e0]">Multiphysics CFD</a>
          <a href="#workflow" class="block px-4 py-2 text-xs text-slate-700 hover:bg-slate-50 hover:text-[#0070e0]">Automated Meshing</a>
          <a href="#rotor" class="block px-4 py-2 text-xs text-slate-700 hover:bg-slate-50 hover:text-[#0070e0]">Rotor &amp; Response Dynamics</a>
          <a href="flotherm-xt.html" class="block px-4 py-2 text-xs text-slate-700 hover:bg-slate-50 hover:text-[#0070e0]">Simcenter FloTHERM XT</a>
        </div>
      </div>`;
    }

    navItems += `
      <div class="relative dropdown group py-2">
        <a href="services.html" class="flex items-center gap-1.5 text-[#1e293b] hover:text-[#0070e0] transition-colors">
          <span>Services</span>
          <i class="fa-solid fa-chevron-down text-[9px] opacity-65"></i>
        </a>
        <div class="dropdown-menu absolute top-full left-0 hidden w-56 bg-white border border-slate-200 rounded-xl shadow-xl py-2 z-50">
          <a href="services.html" class="block px-4 py-2 text-xs text-slate-700 hover:bg-slate-50 hover:text-[#0070e0]">Consulting &amp; Implementation</a>
          <a href="services.html" class="block px-4 py-2 text-xs text-slate-700 hover:bg-slate-50 hover:text-[#0070e0]">Training &amp; Certification</a>
          <a href="events.html" class="block px-4 py-2 text-xs text-slate-700 hover:bg-slate-50 hover:text-[#0070e0]">Events &amp; Tech Forum</a>
        </div>
      </div>
      <div class="relative dropdown group py-2">
        <a href="about.html" class="flex items-center gap-1.5 text-[#1e293b] hover:text-[#0070e0] transition-colors">
          <span>About</span>
          <i class="fa-solid fa-chevron-down text-[9px] opacity-65"></i>
        </a>
        <div class="dropdown-menu absolute top-full left-0 hidden w-48 bg-white border border-slate-200 rounded-xl shadow-xl py-2 z-50">
          <a href="about.html" class="block px-4 py-2 text-xs text-slate-700 hover:bg-slate-50 hover:text-[#0070e0]">About NXG Hightech</a>
          <a href="events.html" class="block px-4 py-2 text-xs text-slate-700 hover:bg-slate-50 hover:text-[#0070e0]">Events &amp; Tech Forum</a>
        </div>
      </div>
      <a href="${activePage === 'nx-ug' ? '#contact-cta' : 'contact-us.html'}" id="navContactLink" class="${contactCls}">Contact</a>`;

    return `
  <header id="modernHeader" class="${headerCls}">
    <div class="max-w-[1220px] mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-[66px]">
        <a href="index.html" class="flex flex-col leading-none flex-shrink-0" aria-label="NXG Hightech Home">
          ${nxgWordmarkSvg()}
        </a>

        <nav class="hidden lg:flex items-center gap-6 xl:gap-7 text-[13px] font-medium text-[#1e293b]">
          ${navItems}
        </nav>

        <div class="flex items-center gap-3">
          <button onclick="openExpertModal()" class="hidden sm:inline-flex items-center gap-2 bg-[#0070e0] hover:bg-[#005cc5] active:scale-95 text-white text-[12px] font-semibold px-4 py-2 rounded-lg shadow-[0_4px_14px_rgba(0,112,224,0.38)] border border-blue-400/20 transition whitespace-nowrap">
            <span>Talk to an Expert</span>
            <i class="fa-solid fa-arrow-right text-[10px]"></i>
          </button>

          <button id="modernMobileMenuBtn" aria-label="Toggle Menu" class="lg:hidden p-2 rounded-lg bg-white/95 border border-slate-200 text-[#0d1d38] shadow-sm">
            <i class="fa-solid fa-bars text-base"></i>
          </button>
        </div>
      </div>
    </div>

    <div id="modernMobileMenu" class="hidden lg:hidden bg-white border-b border-slate-200 px-5 py-4 shadow-xl">
      <div class="flex flex-col gap-2 text-sm font-semibold text-[#0d1d38]">
        <a href="index.html" class="py-2 border-b border-slate-100">Home</a>
        <a href="nx-ug.html" class="py-2 border-b border-slate-100">Siemens NX (CAD / CAM)</a>
        <a href="teamcenter.html" class="py-2 border-b border-slate-100">Teamcenter PLM</a>
        <a href="star-ccm.html" class="py-2 border-b border-slate-100">Simcenter STAR-CCM+</a>
        <a href="services.html" class="py-2 border-b border-slate-100">Services</a>
        <a href="about.html" class="py-2 border-b border-slate-100">About</a>
        <a href="contact-us.html" class="py-2 border-b border-slate-100">Contact</a>
        <button onclick="openExpertModal()" class="mt-2 w-full bg-[#0070e0] text-white py-2.5 rounded-lg text-xs font-bold">
          Talk to an Expert &rarr;
        </button>
      </div>
    </div>
  </header>`;
  }

  function renderEnterpriseFooter() {
    return `
  <footer class="bg-[#030712] text-slate-400 pt-14 pb-8 border-t border-slate-800">
    <div class="max-w-[1360px] mx-auto px-4 sm:px-6">
      <div class="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-12 gap-6 sm:gap-8 pb-12 border-b border-slate-800">

        <div class="col-span-2 lg:col-span-4 space-y-4">
          <a href="index.html" class="flex items-center gap-2.5">
            <img src="assets/site_logo.png" alt="${SITE_CONFIG.name}" class="h-9 w-auto object-contain">
            <div class="flex flex-col">
              <span class="text-base sm:text-lg font-black tracking-wide text-white leading-none">${SITE_CONFIG.name}</span>
              <span class="text-[9px] font-bold tracking-widest text-[#0084d6] uppercase mt-0.5">SIEMENS SOLUTION PARTNER</span>
            </div>
          </a>
          <p class="text-xs text-slate-400 leading-relaxed max-w-sm">
            NXG Hightech is an authorised channel partner for Siemens Digital Industries Software, delivering
            engineering and manufacturing solutions to help businesses design better, manufacture smarter and innovate faster.
          </p>
          <div class="flex items-center gap-2.5 pt-1">
            <a href="${SITE_CONFIG.linkedin}" target="_blank" rel="noreferrer" class="w-7 h-7 rounded-lg bg-[#0077b5] text-white flex items-center justify-center text-xs hover:opacity-90 transition shadow-sm" aria-label="LinkedIn"><i class="fa-brands fa-linkedin-in"></i></a>
            <a href="${SITE_CONFIG.youtube}" target="_blank" rel="noreferrer" class="w-7 h-7 rounded-lg bg-[#ff0000] text-white flex items-center justify-center text-xs hover:opacity-90 transition shadow-sm" aria-label="YouTube"><i class="fa-brands fa-youtube"></i></a>
            <a href="${SITE_CONFIG.facebook}" target="_blank" rel="noreferrer" class="w-7 h-7 rounded-lg bg-[#1877f2] text-white flex items-center justify-center text-xs hover:opacity-90 transition shadow-sm" aria-label="Facebook"><i class="fa-brands fa-facebook-f"></i></a>
            <a href="${SITE_CONFIG.instagram}" target="_blank" rel="noreferrer" class="w-7 h-7 rounded-lg bg-gradient-to-tr from-amber-500 via-rose-500 to-purple-600 text-white flex items-center justify-center text-xs hover:opacity-90 transition shadow-sm" aria-label="Instagram"><i class="fa-brands fa-instagram"></i></a>
          </div>
        </div>

        <div class="col-span-1 lg:col-span-2">
          <h4 class="text-xs sm:text-sm font-bold text-white mb-4">Quick Links</h4>
          <ul class="space-y-2 text-xs">
            <li><a href="index.html" class="hover:text-white transition">Home</a></li>
            <li><a href="about.html" class="hover:text-white transition">About Us</a></li>
            <li><a href="index.html#solutions" class="hover:text-white transition">Solutions</a></li>
            <li><a href="index.html#industries" class="hover:text-white transition">Industries</a></li>
            <li><a href="services.html" class="hover:text-white transition">Services</a></li>
            <li><a href="events.html" class="hover:text-white transition">Events &amp; Forum</a></li>
            <li><a href="event-registration.html" class="hover:text-white transition">Registration</a></li>
            <li><a href="contact-us.html" class="hover:text-white transition">Contact</a></li>
          </ul>
        </div>

        <div class="col-span-1 lg:col-span-2">
          <h4 class="text-xs sm:text-sm font-bold text-white mb-4">Our Solutions</h4>
          <ul class="space-y-2 text-xs">
            <li><a href="nx-ug.html" class="hover:text-white transition">NX CAD</a></li>
            <li><a href="nx-ug.html#capabilities" class="hover:text-white transition">NX CAM</a></li>
            <li><a href="teamcenter.html" class="hover:text-white transition">Teamcenter</a></li>
            <li><a href="solid-edge.html" class="hover:text-white transition">Solid Edge</a></li>
            <li><a href="star-ccm.html" class="hover:text-white transition">Simcenter</a></li>
            <li><a href="star-ccm.html" class="hover:text-white transition">Star-CCM+</a></li>
            <li><a href="flotherm-xt.html" class="hover:text-white transition">FloTHERM XT</a></li>
            <li><a href="services.html" class="hover:text-white transition">Tecnomatix</a></li>
          </ul>
        </div>

        <div class="col-span-1 lg:col-span-2">
          <h4 class="text-xs sm:text-sm font-bold text-white mb-4">Our Services</h4>
          <ul class="space-y-2 text-xs">
            <li><a href="services.html" class="hover:text-white transition">Software Sales &amp; Support</a></li>
            <li><a href="teamcenter.html" class="hover:text-white transition">Implementation</a></li>
            <li><a href="services.html" class="hover:text-white transition">Data Migration</a></li>
            <li><a href="services.html" class="hover:text-white transition">Engineering Consulting</a></li>
            <li><a href="services.html" class="hover:text-white transition">Training &amp; Support</a></li>
            <li><a href="services.html" class="hover:text-white transition">Customization</a></li>
            <li><a href="contact-us.html" class="hover:text-white transition">Technical Support</a></li>
            <li><a href="contact-us.html" class="hover:text-white transition">AMC</a></li>
          </ul>
        </div>

        <div class="col-span-1 sm:col-span-2 lg:col-span-2">
          <h4 class="text-xs sm:text-sm font-bold text-white mb-4">Contact Us</h4>
          <ul class="space-y-3 text-xs">
            <li>
              <a href="tel:${SITE_CONFIG.phoneTel}" class="hover:text-white transition flex items-center gap-2.5">
                <i class="fa-solid fa-phone text-[#0084d6] text-xs"></i>
                <span class="font-medium">${SITE_CONFIG.phonePrimary}</span>
              </a>
            </li>
            <li>
              <a href="mailto:${SITE_CONFIG.emailInfo}" class="hover:text-white transition flex items-center gap-2.5">
                <i class="fa-solid fa-envelope text-[#0084d6] text-xs"></i>
                <span>${SITE_CONFIG.emailInfo}</span>
              </a>
            </li>
            <li class="flex items-start gap-2.5">
              <i class="fa-solid fa-location-dot text-[#0084d6] text-xs mt-0.5"></i>
              <span class="leading-relaxed">827, T3, Golden-I, Tech Zone IV,<br>Greater Noida West, UP, India</span>
            </li>
          </ul>
        </div>

      </div>

      <div class="pt-6 flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-500 gap-2">
        <p>&copy; 2026 ${SITE_CONFIG.companyFullName}. All Rights Reserved.</p>
        <div class="flex items-center gap-4">
          <a href="contact-us.html" class="hover:text-slate-300 transition">Privacy Policy</a>
          <span>|</span>
          <a href="contact-us.html" class="hover:text-slate-300 transition">Terms of Service</a>
          <span>|</span>
          <a href="contact-us.html" class="hover:text-slate-300 transition">Support</a>
        </div>
      </div>
    </div>
  </footer>

  <button id="backToTopBtn" aria-label="Back to Top"
    class="fixed bottom-6 right-6 w-9 h-9 rounded-full bg-[#0084d6] hover:bg-[#0074be] text-white shadow-xl flex items-center justify-center transition-all duration-300 z-40 opacity-0 translate-y-6 pointer-events-none">
    <i class="fa-solid fa-arrow-up text-xs"></i>
  </button>`;
  }

  function renderModernFooter(pageType) {
    const showPhone = pageType !== 'star-ccm';
    let quickLinksHtml = '';

    if (pageType === 'teamcenter') {
      quickLinksHtml = `
        <div class="grid grid-cols-3 gap-x-5 gap-y-2 text-[12px] text-slate-600">
          <a href="index.html#solutions" class="hover:text-[#0070e0] transition">Solutions</a>
          <a href="nx-ug.html" class="hover:text-[#0070e0] transition">NX CAD</a>
          <a href="about.html" class="hover:text-[#0070e0] transition">About Us</a>
          <a href="nx-ug.html#capabilities" class="hover:text-[#0070e0] transition">NX CAM</a>
          <a href="teamcenter.html" class="hover:text-[#0070e0] transition">Teamcenter</a>
          <a href="contact-us.html" class="hover:text-[#0070e0] transition">Careers</a>
        </div>`;
    } else if (pageType === 'star-ccm') {
      quickLinksHtml = `
        <ul class="space-y-2 text-[12px] text-slate-600">
          <li><a href="index.html#solutions" class="hover:text-[#0070e0] transition">Solutions</a></li>
          <li><a href="services.html" class="hover:text-[#0070e0] transition">Services</a></li>
          <li><a href="about.html" class="hover:text-[#0070e0] transition">About Us</a></li>
        </ul>`;
    } else {
      quickLinksHtml = `
        <div class="grid grid-cols-2 gap-x-8 gap-y-2 text-[12px] text-slate-600">
          <a href="#platform" class="hover:text-[#0070e0] transition">Solutions</a>
          <a href="about.html" class="hover:text-[#0070e0] transition">About Us</a>
          <a href="#capabilities" class="hover:text-[#0070e0] transition">NX CAD</a>
          <a href="contact-us.html" class="hover:text-[#0070e0] transition">Contact</a>
          <a href="#capabilities" class="hover:text-[#0070e0] transition">NX CAM</a>
          <a href="contact-us.html" class="hover:text-[#0070e0] transition">Careers</a>
        </div>`;
    }

    const phoneHtml = showPhone
      ? `<a href="tel:${SITE_CONFIG.phoneNxTel}" class="flex items-center gap-3 hover:text-[#0070e0] transition">
           <i class="fa-solid fa-phone text-[#0070e0] text-xs w-4"></i>
           <span class="font-medium">${SITE_CONFIG.phoneNx}</span>
         </a>`
      : '';

    return `
  <footer class="bg-white border-t border-slate-200 pt-10 pb-6">
    <div class="max-w-[1220px] mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 items-start">

        <div class="lg:col-span-3 space-y-2.5">
          <a href="index.html" class="inline-block" aria-label="NXG Hightech">
            ${nxgWordmarkSvg()}
          </a>
          <p class="text-[12px] text-slate-600 font-medium">Innovating Engineering. Together.</p>
        </div>

        <div class="lg:col-span-3 lg:border-l lg:border-slate-200 lg:pl-8 space-y-2.5 text-[12px] text-[#0d1d38]">
          ${phoneHtml}
          <a href="mailto:${SITE_CONFIG.emailInfo}" class="flex items-center gap-3 hover:text-[#0070e0] transition">
            <i class="fa-solid fa-envelope text-[#0070e0] text-xs w-4"></i>
            <span>${SITE_CONFIG.emailInfo}</span>
          </a>
          <div class="flex items-center gap-3">
            <i class="fa-solid fa-location-dot text-[#0070e0] text-xs w-4"></i>
            <span>Greater Noida, UP</span>
          </div>
        </div>

        <div class="lg:col-span-4 lg:border-l lg:border-slate-200 lg:pl-8">
          <h4 class="text-[12.5px] font-bold text-[#0d1d38] mb-3">Quick Links</h4>
          ${quickLinksHtml}
        </div>

        <div class="lg:col-span-2 lg:border-l lg:border-slate-200 lg:pl-8">
          <h4 class="text-[12.5px] font-bold text-[#0d1d38] mb-3">Follow Us</h4>
          <div class="flex items-center gap-2.5">
            <a href="${SITE_CONFIG.linkedin}" target="_blank" rel="noreferrer" aria-label="LinkedIn" class="w-7 h-7 rounded-full bg-[#0d1d38] hover:bg-[#0070e0] text-white flex items-center justify-center text-[11px] transition"><i class="fa-brands fa-linkedin-in"></i></a>
            <a href="${SITE_CONFIG.youtube}" target="_blank" rel="noreferrer" aria-label="YouTube" class="w-7 h-7 rounded-full bg-[#0d1d38] hover:bg-[#0070e0] text-white flex items-center justify-center text-[11px] transition"><i class="fa-brands fa-youtube"></i></a>
            <a href="${SITE_CONFIG.facebook}" target="_blank" rel="noreferrer" aria-label="X" class="w-7 h-7 rounded-full bg-[#0d1d38] hover:bg-[#0070e0] text-white flex items-center justify-center text-[11px] transition"><i class="fa-brands fa-x-twitter"></i></a>
          </div>
        </div>

      </div>

      <div class="mt-8 pt-4 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-500 gap-2">
        <p>&copy; 2025 NXG Hightech. All Rights Reserved.</p>
        <div class="flex items-center gap-3">
          <a href="contact-us.html" class="hover:text-[#0070e0] transition">Privacy Policy</a>
          <span>|</span>
          <a href="contact-us.html" class="hover:text-[#0070e0] transition">Terms &amp; Conditions</a>
        </div>
      </div>
    </div>
  </footer>`;
  }

  function renderSharedModals() {
    return `
  <div id="expertModal" class="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm hidden items-center justify-center p-4">
    <div class="bg-white border border-slate-200 w-full max-w-lg rounded-2xl p-6 sm:p-7 shadow-2xl relative animate-scaleUp">
      <button onclick="closeExpertModal()" class="absolute top-4 right-4 text-slate-400 hover:text-slate-700 text-lg">
        <i class="fa-solid fa-xmark"></i>
      </button>
      <div class="mb-5">
        <span class="text-[10px] uppercase font-bold tracking-widest text-[#0084d6]">Siemens Certified Partner</span>
        <h3 class="text-xl font-extrabold text-slate-900 mt-0.5">Talk to a Siemens Solutions Expert</h3>
        <p class="text-slate-500 text-xs mt-1">Get genuine Siemens DISW software licensing, implementation timelines, and technical consultation.</p>
      </div>
      <form id="expertForm" class="space-y-3.5" onsubmit="handleExpertFormSubmit(event)">
        <input type="hidden" name="form_type" value="expert_consultation">
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label class="block text-[11px] font-semibold text-slate-700 mb-1">Full Name *</label>
            <input type="text" name="name" required placeholder="John Doe" class="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-xs text-slate-800 focus:outline-none focus:border-[#0084d6]">
          </div>
          <div>
            <label class="block text-[11px] font-semibold text-slate-700 mb-1">Work Email *</label>
            <input type="email" name="email" required placeholder="name@company.com" class="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-xs text-slate-800 focus:outline-none focus:border-[#0084d6]">
          </div>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label class="block text-[11px] font-semibold text-slate-700 mb-1">Phone Number *</label>
            <input type="tel" name="phone" required placeholder="+91 95400 94200" class="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-xs text-slate-800 focus:outline-none focus:border-[#0084d6]">
          </div>
          <div>
            <label class="block text-[11px] font-semibold text-slate-700 mb-1">Company / Location</label>
            <input type="text" name="company" placeholder="e.g. Noida / Gurgaon / Delhi" class="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-xs text-slate-800 focus:outline-none focus:border-[#0084d6]">
          </div>
        </div>
        <div>
          <label class="block text-[11px] font-semibold text-slate-700 mb-1">Solution of Interest</label>
          <select name="solution" class="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-xs text-slate-800 focus:outline-none focus:border-[#0084d6]">
            <option value="NX CAD">Siemens NX CAD (Product Design / Mold Wizard)</option>
            <option value="NX CAM">Siemens NX CAM &amp; Post-Processor Development</option>
            <option value="Teamcenter">Teamcenter PLM Implementation</option>
            <option value="Simcenter">Simcenter STAR-CCM+ / FloTHERM XT</option>
            <option value="Solid Edge">Solid Edge 3D CAD</option>
            <option value="Data Migration">Legacy CAD Data Migration</option>
          </select>
        </div>
        <div>
          <label class="block text-[11px] font-semibold text-slate-700 mb-1">Requirement / Notes</label>
          <textarea name="notes" rows="2" placeholder="Tell us about your team size, CAD migration goals, or software licenses..." class="w-full bg-slate-50 border border-slate-300 rounded-lg px-3 py-2 text-xs text-slate-800 focus:outline-none focus:border-[#0084d6]"></textarea>
        </div>
        <button type="submit" id="expertSubmitBtn" class="w-full bg-[#0084d6] hover:bg-[#0074be] text-white font-bold py-2.5 rounded-lg shadow transition text-xs flex items-center justify-center gap-2">
          <span>Schedule Free Consultation &rarr;</span>
        </button>
      </form>
      <div id="expertSuccess" class="hidden text-center py-6">
        <div class="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-2 text-xl">
          <i class="fa-solid fa-check"></i>
        </div>
        <h4 class="text-base font-bold text-slate-900">Thank You!</h4>
        <p class="text-slate-500 text-xs mt-1">Our Siemens Certified Specialist will contact you shortly.</p>
      </div>
    </div>
  </div>

  <div id="videoModal" class="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm hidden items-center justify-center p-4">
    <div class="bg-[#061838] border border-slate-700 w-full max-w-3xl rounded-2xl overflow-hidden shadow-2xl relative animate-scaleUp">
      <button id="closeVideoModal" class="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-black/60 text-white hover:bg-[#0070e0] flex items-center justify-center transition">
        <i class="fa-solid fa-xmark"></i>
      </button>
      <div class="aspect-video w-full bg-black">
        <iframe id="videoIframe" class="w-full h-full" src="" title="Siemens Solutions Overview" frameborder="0" allow="autoplay; encrypted-media" allowfullscreen></iframe>
      </div>
    </div>
  </div>`;
  }

  function initModernHeaderBehaviors(isOverlay) {
    const mobileBtn = document.getElementById('modernMobileMenuBtn');
    const mobileMenu = document.getElementById('modernMobileMenu');
    if (mobileBtn && mobileMenu) {
      mobileBtn.addEventListener('click', function () {
        mobileMenu.classList.toggle('hidden');
      });
      mobileMenu.querySelectorAll('a').forEach(function (a) {
        a.addEventListener('click', function () {
          mobileMenu.classList.add('hidden');
        });
      });
    }

    if (isOverlay) {
      const hdr = document.getElementById('modernHeader');
      const contactLink = document.getElementById('navContactLink');
      function updateOverlayScroll() {
        if (!hdr) return;
        if (window.scrollY > 24) {
          hdr.classList.add('bg-white/95', 'backdrop-blur-md', 'shadow-sm', 'border-b', 'border-slate-200/80');
          if (contactLink) {
            contactLink.classList.remove('text-white', 'lg:text-white/95', 'drop-shadow-[0_1px_2px_rgba(0,0,0,0.35)]');
            contactLink.classList.add('text-[#1e293b]', 'hover:text-[#0070e0]');
          }
        } else {
          hdr.classList.remove('bg-white/95', 'backdrop-blur-md', 'shadow-sm', 'border-b', 'border-slate-200/80');
          if (contactLink) {
            contactLink.classList.add('text-white', 'lg:text-white/95', 'drop-shadow-[0_1px_2px_rgba(0,0,0,0.35)]');
            contactLink.classList.remove('text-[#1e293b]');
          }
        }
      }
      window.addEventListener('scroll', updateOverlayScroll);
      updateOverlayScroll();
    }
  }

  global.handleExpertFormSubmit = function (e) {
    e.preventDefault();
    const form = document.getElementById('expertForm');
    const submitBtn = document.getElementById('expertSubmitBtn');
    const successDiv = document.getElementById('expertSuccess');
    if (!form || !successDiv) return;
    const originalText = submitBtn ? submitBtn.innerHTML : '';

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Submitting...';
    }

    setTimeout(function () {
      form.classList.add('hidden');
      successDiv.classList.remove('hidden');
      setTimeout(function () {
        form.reset();
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalText;
        }
        form.classList.remove('hidden');
        successDiv.classList.add('hidden');
        if (typeof global.closeExpertModal === 'function') global.closeExpertModal();
      }, 3000);
    }, 350);
  };

  global.NxgLayout = {
    renderHeader: function () {
      const mount = document.getElementById('site-header');
      if (!mount) return;
      const activePage = mount.getAttribute('data-active') || '';
      const variant = mount.getAttribute('data-variant') || 'enterprise';
      const isOverlay = mount.getAttribute('data-overlay') === 'true';

      mount.outerHTML = variant === 'modern'
        ? renderModernHeader(activePage, isOverlay)
        : renderEnterpriseHeader(activePage);

      if (variant === 'modern') {
        initModernHeaderBehaviors(isOverlay);
      }
    },

    renderFooter: function () {
      const mount = document.getElementById('site-footer');
      if (!mount) return;
      const variant = mount.getAttribute('data-variant') || 'enterprise';
      const pageType = mount.getAttribute('data-page') || '';

      const footerHtml = variant === 'modern'
        ? renderModernFooter(pageType)
        : renderEnterpriseFooter();

      mount.outerHTML = footerHtml + renderSharedModals();
    }
  };
})(window);
