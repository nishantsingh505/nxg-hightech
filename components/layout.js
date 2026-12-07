/**
 * NXG Hightech - Common Static Header, Footer & Shared Modals
 * Single unified header and footer shared across all 11 static HTML pages.
 * Works offline (file://) and on any static web host with zero build step.
 */
(function (global) {
  'use strict';

  const SITE_CONFIG = {
    name: 'NXG HIGHTECH',
    companyFullName: 'NXG Hightech (P) Ltd',
    phonePrimary: '+91 95400 94200',
    phoneTel: '+919540094200',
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

  function renderHeaderHtml(activePage) {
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
            <button class="flex items-center gap-1 ${solActive ? 'text-[#0084d6] font-bold border-b-2 border-[#0084d6] pb-1' : 'text-slate-700 hover:text-[#0084d6]'} transition-colors text-sm font-semibold">
              <span>Solutions</span>
              <i class="fa-solid fa-chevron-down text-[10px] ${solActive ? 'text-[#0084d6]' : 'text-slate-400'} group-hover:text-[#0084d6] transition-transform group-hover:rotate-180"></i>
            </button>
            <div class="dropdown-menu absolute top-full left-0 hidden w-64 bg-white border border-slate-200 rounded-xl shadow-xl py-2 z-50">
              <a href="nx-ug.html" class="flex items-center gap-2.5 px-4 py-2.5 text-xs ${activePage === 'nx-ug' ? 'bg-blue-50/70 text-[#0084d6]' : 'text-slate-700 hover:bg-slate-50 hover:text-[#0084d6]'}">
                <i class="fa-solid fa-cube text-[#0084d6] w-4"></i>
                <div>
                  <div class="font-bold">Siemens NX (CAD / CAM)</div>
                  <div class="text-[10px] text-slate-500">Product Design &amp; 5-Axis CAM</div>
                </div>
              </a>
              <a href="teamcenter.html" class="flex items-center gap-2.5 px-4 py-2.5 text-xs ${activePage === 'teamcenter' ? 'bg-blue-50/70 text-[#0084d6]' : 'text-slate-700 hover:bg-slate-50 hover:text-[#0084d6]'}">
                <i class="fa-solid fa-sitemap text-[#00a3a6] w-4"></i>
                <div>
                  <div class="font-bold">Teamcenter PLM</div>
                  <div class="text-[10px] text-slate-500">Lifecycle &amp; BOM Collaboration</div>
                </div>
              </a>
              <a href="solid-edge.html" class="flex items-center gap-2.5 px-4 py-2.5 text-xs ${activePage === 'solid-edge' ? 'bg-blue-50/70 text-[#0084d6]' : 'text-slate-700 hover:bg-slate-50 hover:text-[#0084d6]'}">
                <i class="fa-solid fa-shapes text-blue-500 w-4"></i>
                <div>
                  <div class="font-bold">Solid Edge</div>
                  <div class="text-[10px] text-slate-500">Synchronous 3D Design</div>
                </div>
              </a>
              <a href="star-ccm.html" class="flex items-center gap-2.5 px-4 py-2.5 text-xs ${activePage === 'star-ccm' ? 'bg-blue-50/70 text-[#0084d6]' : 'text-slate-700 hover:bg-slate-50 hover:text-[#0084d6]'}">
                <i class="fa-solid fa-wind text-cyan-600 w-4"></i>
                <div>
                  <div class="font-bold">Simcenter STAR-CCM+</div>
                  <div class="text-[10px] text-slate-500">CFD &amp; Multiphysics Simulation</div>
                </div>
              </a>
              <a href="flotherm-xt.html" class="flex items-center gap-2.5 px-4 py-2.5 text-xs ${activePage === 'flotherm-xt' ? 'bg-blue-50/70 text-[#0084d6]' : 'text-slate-700 hover:bg-slate-50 hover:text-[#0084d6]'}">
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
            <button class="flex items-center gap-1 ${activePage === 'services' ? 'text-[#0084d6] font-bold border-b-2 border-[#0084d6] pb-1' : 'text-slate-700 hover:text-[#0084d6]'} transition-colors text-sm font-semibold">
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
            <button class="flex items-center gap-1 ${resActive ? 'text-[#0084d6] font-bold border-b-2 border-[#0084d6] pb-1' : 'text-slate-700 hover:text-[#0084d6]'} transition-colors text-sm font-semibold">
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
            <a href="nx-ug.html" class="${mobileNavActiveClass('nx-ug', activePage)}">
              <span class="flex items-center gap-2.5"><i class="fa-solid fa-cube text-[#0084d6] w-4"></i> Siemens NX (CAD / CAM)</span>
            </a>
            <a href="teamcenter.html" class="${mobileNavActiveClass('teamcenter', activePage)}">
              <span class="flex items-center gap-2.5"><i class="fa-solid fa-sitemap text-[#00a3a6] w-4"></i> Teamcenter PLM</span>
            </a>
            <a href="solid-edge.html" class="${mobileNavActiveClass('solid-edge', activePage)}">
              <span class="flex items-center gap-2.5"><i class="fa-solid fa-shapes text-blue-500 w-4"></i> Solid Edge</span>
            </a>
            <a href="star-ccm.html" class="${mobileNavActiveClass('star-ccm', activePage)}">
              <span class="flex items-center gap-2.5"><i class="fa-solid fa-wind text-cyan-600 w-4"></i> Simcenter STAR-CCM+</span>
            </a>
            <a href="flotherm-xt.html" class="${mobileNavActiveClass('flotherm-xt', activePage)}">
              <span class="flex items-center gap-2.5"><i class="fa-solid fa-fire-flame-curved text-amber-500 w-4"></i> Simcenter FloTHERM XT</span>
            </a>
            <a href="services.html" class="${mobileNavActiveClass('services', activePage)}">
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

  function renderFooterHtml() {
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
      <button id="closeVideoModal" class="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-black/60 text-white hover:bg-[#0084d6] flex items-center justify-center transition">
        <i class="fa-solid fa-xmark"></i>
      </button>
      <div class="aspect-video w-full bg-black">
        <iframe id="videoIframe" class="w-full h-full" src="" title="Siemens Solutions Overview" frameborder="0" allow="autoplay; encrypted-media" allowfullscreen></iframe>
      </div>
    </div>
  </div>`;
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
      mount.outerHTML = renderHeaderHtml(activePage);
    },

    renderFooter: function () {
      const mount = document.getElementById('site-footer');
      if (!mount) return;
      mount.outerHTML = renderFooterHtml() + renderSharedModals();
    }
  };
})(window);
