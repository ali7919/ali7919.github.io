/**
* Template Name: MyResume - v4.7.0
* Template URL: https://bootstrapmade.com/free-html-bootstrap-template-my-resume/
* Author: BootstrapMade.com
* License: https://bootstrapmade.com/license/
*/
(function() {
  "use strict";

  /**
   * Easy selector helper function
   */
  const select = (el, all = false) => {
    el = el.trim()
    if (all) {
      return [...document.querySelectorAll(el)]
    } else {
      return document.querySelector(el)
    }
  }

  /**
   * Easy event listener function
   */
  const on = (type, el, listener, all = false) => {
    let selectEl = select(el, all)
    if (selectEl) {
      if (all) {
        selectEl.forEach(e => e.addEventListener(type, listener))
      } else {
        selectEl.addEventListener(type, listener)
      }
    }
  }

  /**
   * Easy on scroll event listener 
   */
  const onscroll = (el, listener) => {
    el.addEventListener('scroll', listener)
  }

  /**
   * Navbar links active state on scroll
   */
  let navbarlinks = select('#navbar .scrollto', true)
  const navbarlinksActive = () => {
    const position = window.scrollY + 200
    // A short final section may end before it can reach the scroll threshold.
    const atBottom = window.scrollY > 0 &&
      Math.ceil(window.scrollY + window.innerHeight) >= document.documentElement.scrollHeight
    navbarlinks.forEach((navbarlink, index) => {
      if (!navbarlink.hash) return
      let section = select(navbarlink.hash)
      if (!section) return
      const active = atBottom
        ? index === navbarlinks.length - 1
        : position >= section.offsetTop && position <= section.offsetTop + section.offsetHeight
      navbarlink.classList.toggle('active', active)
    })
  }
  window.addEventListener('load', navbarlinksActive)
  onscroll(document, navbarlinksActive)

  /**
   * Scrolls to an element with header offset
   */
  const scrollto = (el) => {
    let elementPos = select(el).offsetTop
    window.scrollTo({
      top: elementPos,
      behavior: 'smooth'
    })
  }

  /**
   * Back to top button
   */
  let backtotop = select('.back-to-top')
  if (backtotop) {
    const toggleBacktotop = () => {
      if (window.scrollY > 100) {
        backtotop.classList.add('active')
      } else {
        backtotop.classList.remove('active')
      }
    }
    window.addEventListener('load', toggleBacktotop)
    onscroll(document, toggleBacktotop)
  }

  /**
   * Mobile nav toggle
   */
  on('click', '.mobile-nav-toggle', function(e) {
    select('body').classList.toggle('mobile-nav-active')
    this.classList.toggle('bi-list')
    this.classList.toggle('bi-x')
  })

  /**
   * Scrool with ofset on links with a class name .scrollto
   */
  on('click', '.scrollto', function(e) {
    if (select(this.hash)) {
      e.preventDefault()

      let body = select('body')
      if (body.classList.contains('mobile-nav-active')) {
        body.classList.remove('mobile-nav-active')
        let navbarToggle = select('.mobile-nav-toggle')
        navbarToggle.classList.toggle('bi-list')
        navbarToggle.classList.toggle('bi-x')
      }
      scrollto(this.hash)
    }
  }, true)

  /**
   * Scroll with ofset on page load with hash links in the url
   */
  window.addEventListener('load', () => {
    if (window.location.hash) {
      if (select(window.location.hash)) {
        scrollto(window.location.hash)
      }
    }
  });

  /**
   * Preloader
   */
  let preloader = select('#preloader');
  if (preloader) {
    window.addEventListener('load', () => {
      preloader.remove()
    });
  }

  /**
   * Hero type effect
   */
  const typed = select('.typed')
  if (typed) {
    let typed_strings = typed.getAttribute('data-typed-items')
    typed_strings = typed_strings.split(',')
    new Typed('.typed', {
      strings: typed_strings,
      loop: true,
      typeSpeed: 100,
      backSpeed: 50,
      backDelay: 2000
    });
  }

  /**
   * Skills animation
   */
  let skilsContent = select('.skills-content');
  if (skilsContent) {
    new Waypoint({
      element: skilsContent,
      offset: '80%',
      handler: function(direction) {
        let progress = select('.progress .progress-bar', true);
        progress.forEach((el) => {
          el.style.width = el.getAttribute('aria-valuenow') + '%'
        });
      }
    })
  }

  /**
   * Porfolio isotope and filter
   */
  window.addEventListener('load', () => {
    let portfolioContainer = select('.portfolio-container');
    if (portfolioContainer) {
      let portfolioIsotope = new Isotope(portfolioContainer, {
        itemSelector: '.portfolio-item'
      });

      let portfolioFilters = select('#portfolio-flters li', true);

      on('click', '#portfolio-flters li', function(e) {
        e.preventDefault();
        portfolioFilters.forEach(function(el) {
          el.classList.remove('filter-active');
        });
        this.classList.add('filter-active');

        portfolioIsotope.arrange({
          filter: this.getAttribute('data-filter')
        });
        portfolioIsotope.on('arrangeComplete', function() {
          AOS.refresh()
        });
      }, true);
    }

  });

  /**
   * Portfolio cards: light wash that follows the cursor over the artwork
   */
  const spotTargets = select('.portfolio-more-item .portfolio-wrap', true)
    .map((card) => ({ card, area: card.querySelector('.portfolio-more-media') }))

  if (spotTargets.length && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    let spotFrame = 0

    spotTargets.forEach(({ card, area }) => {
      if (!area) return

      card.addEventListener('pointermove', (event) => {
        if (spotFrame) return
        spotFrame = requestAnimationFrame(() => {
          spotFrame = 0
          const rect = area.getBoundingClientRect()
          if (!rect.width || !rect.height) return
          card.style.setProperty('--spot-x', ((event.clientX - rect.left) / rect.width) * 100 + '%')
          card.style.setProperty('--spot-y', ((event.clientY - rect.top) / rect.height) * 100 + '%')
        })
      })
    })
  }

  /**
   * Featured cards: 3D tilt that leans toward the pointer
   */
  const tiltCards = select('.portfolio-featured-card', true)
  const tiltReduced = window.matchMedia('(prefers-reduced-motion: reduce)')

  if (tiltCards.length && !tiltReduced.matches &&
      window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    const MAX_TILT = 5
    let tiltFrame = 0

    tiltCards.forEach((card) => {
      const reset = () => {
        card.style.setProperty('--tilt-x', '0deg')
        card.style.setProperty('--tilt-y', '0deg')
      }

      card.addEventListener('pointermove', (event) => {
        if (tiltFrame) return
        tiltFrame = requestAnimationFrame(() => {
          tiltFrame = 0
          const rect = card.getBoundingClientRect()
          if (!rect.width || !rect.height) return
          /* -1 … 1 from the centre, then lean that edge toward the pointer */
          const nx = ((event.clientX - rect.left) / rect.width - 0.5) * 2
          const ny = ((event.clientY - rect.top) / rect.height - 0.5) * 2
          card.style.setProperty('--tilt-y', (-nx * MAX_TILT).toFixed(2) + 'deg')
          card.style.setProperty('--tilt-x', (ny * MAX_TILT).toFixed(2) + 'deg')
        })
      })

      card.addEventListener('pointerleave', reset)
      card.addEventListener('blur', reset)
    })
  }

  /**
   * Initiate portfolio lightbox 
   */
  const portfolioLightbox = GLightbox({
    selector: '.portfolio-lightbox'
  });

  /**
   * Initiate portfolio details lightbox 
   */
  const portfolioDetailsLightbox = GLightbox({
    selector: '.portfolio-details-lightbox',
    width: 'min(1320px, calc(100vw - 48px))',
    height: '85vh',
    openEffect: 'none',
    closeEffect: 'none',
    cssEffects: { zoomIn: '', zoomOut: '', fade: '' }
  });

  /* Exposed so a detail page (loaded in the dialog's iframe) can close it. */
  window.portfolioDetailsLightbox = portfolioDetailsLightbox;

  /* Detail pages opened from file:// can't touch this window (opaque
     origins), so they ask for the close over postMessage instead. */
  window.addEventListener('message', function (event) {
    if (event.data && event.data.type === 'close-detail') {
      portfolioDetailsLightbox.close();
    }
  });

  /**
   * Portfolio details slider
   */
  new Swiper('.portfolio-details-slider', {
    speed: 400,
    loop: true,
    autoplay: {
      delay: 5000,
      disableOnInteraction: false
    },
    pagination: {
      el: '.swiper-pagination',
      type: 'bullets',
      clickable: true
    }
  });

  /**
   * Testimonials slider
   */
  new Swiper('.testimonials-slider', {
    speed: 600,
    loop: true,
    autoplay: {
      delay: 5000,
      disableOnInteraction: false
    },
    slidesPerView: 'auto',
    pagination: {
      el: '.swiper-pagination',
      type: 'bullets',
      clickable: true
    }
  });

  /**
   * Animation on scroll
   */
  window.addEventListener('load', () => {
    AOS.init({
      duration: 800,
      easing: 'ease-out-cubic',
      once: true,
      mirror: false,
      offset: 40
    })
  });

  /**
   * Hide hero scroll cue after first scroll
   */
  const heroScroll = select('.hero-scroll')
  if (heroScroll) {
    const hideHeroScroll = () => {
      if (window.scrollY > 80) {
        heroScroll.style.opacity = '0'
        heroScroll.style.pointerEvents = 'none'
      } else {
        heroScroll.style.opacity = ''
        heroScroll.style.pointerEvents = ''
      }
    }
    window.addEventListener('load', hideHeroScroll)
    onscroll(document, hideHeroScroll)
  }

  /**
   * GitHub profile and repository insights
   */
  const githubProfile = select('#github-profile')
  if (githubProfile) {
    const githubUsername = githubProfile.dataset.username
    const githubApiUrl = `https://api.github.com/users/${encodeURIComponent(githubUsername)}`
    const githubReposUrl = `https://api.github.com/users/${encodeURIComponent(githubUsername)}/repos?type=owner&per_page=100&sort=updated`
    const githubContributionsUrl = `https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(githubUsername)}?y=last`
    const githubHeaders = {
      'Accept': 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28'
    }
    const formatNumber = (value) => new Intl.NumberFormat().format(value || 0)
    const setText = (selector, value) => {
      const element = select(selector)
      if (element) element.textContent = value
    }

    const githubFetch = (url) => fetch(url, { headers: githubHeaders }).then(response => {
      if (!response.ok) throw new Error(`GitHub request failed: ${response.status}`)
      return response.json()
    })

    const fetchRepositories = async (repositoryCount) => {
      const repositories = []
      const pageSize = 100
      const pageCount = Math.max(1, Math.ceil((repositoryCount || pageSize) / pageSize))

      for (let page = 1; page <= pageCount; page++) {
        const batch = await githubFetch(`${githubReposUrl}&page=${page}`)
        repositories.push(...batch)
        if (batch.length < pageSize) break
      }

      return repositories
    }

    githubFetch(githubApiUrl)
      .then(profile => {
        const avatar = select('#github-profile-avatar')
        if (avatar && profile.avatar_url) {
          avatar.src = profile.avatar_url
          avatar.alt = `${profile.login || githubUsername} GitHub avatar`
        }

        setText('#github-profile-name', profile.name || profile.login || githubUsername)
        setText('#github-profile-login', `@${profile.login || githubUsername}`)
        setText('#github-profile-bio', profile.bio || 'Open-source projects and research on GitHub.')

        const profileLink = select('#github-profile-link')
        if (profileLink && profile.html_url) profileLink.href = profile.html_url

        const status = select('#github-profile-status')
        if (status) {
          status.textContent = ''
          status.hidden = true
        }
        githubProfile.classList.add('is-loaded')

        fetchRepositories(profile.public_repos)
          .then(repositories => {
            const totalStars = repositories.reduce((total, repository) => total + (repository.stargazers_count || 0), 0)
            setText('#github-total-stars', formatNumber(totalStars))
          })
          .catch(() => {
            setText('#github-total-stars', 'Unavailable')
          })
      })
      .catch(() => {
        const status = select('#github-profile-status')
        if (status) status.textContent = 'Live GitHub profile details are temporarily unavailable.'
        githubProfile.classList.add('is-error')
      })

    fetch(githubContributionsUrl)
      .then(response => {
        if (!response.ok) throw new Error(`Contribution request failed: ${response.status}`)
        return response.json()
      })
      .then(data => {
        const totals = data.total || {}
        const contributionTotal = totals.lastYear ?? Object.values(totals).reduce((total, value) => total + value, 0)
        setText('#github-contributions', formatNumber(contributionTotal))
      })
      .catch(() => setText('#github-contributions', 'Unavailable'))
  }

})()
