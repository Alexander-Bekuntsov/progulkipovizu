const modules_flsModules = {};

let bodyLockStatus = true;
let bodyUnlock = (delay = 500) => {
  if (bodyLockStatus) {
    const lockPaddingElements = document.querySelectorAll("[data-lp]");
    setTimeout((() => {
      lockPaddingElements.forEach((lockPaddingElement => {
        lockPaddingElement.style.paddingRight = "";
      }));
      document.body.style.paddingRight = "";
      document.documentElement.classList.remove("lock");
    }), delay);
    bodyLockStatus = false;
    setTimeout((function () {
      bodyLockStatus = true;
    }), delay);
  }
};
let bodyLock = (delay = 500) => {
  if (bodyLockStatus) {
    const lockPaddingElements = document.querySelectorAll("[data-lp]");
    const lockPaddingValue = window.innerWidth - document.body.offsetWidth + "px";
    lockPaddingElements.forEach((lockPaddingElement => {
      lockPaddingElement.style.paddingRight = lockPaddingValue;
    }));
    document.body.style.paddingRight = lockPaddingValue;
    document.documentElement.classList.add("lock");
    bodyLockStatus = false;
    setTimeout((function () {
      bodyLockStatus = true;
    }), delay);
  }
};
function functions_FLS(message) {
  setTimeout((() => {
    if (window.FLS) console.log(message);
  }), 0);
}

let _slideUp = (target, duration = 500, showmore = 0) => {
  if (!target.classList.contains("_slide")) {
    target.classList.add("_slide");
    target.style.transitionProperty = "height, margin, padding";
    target.style.transitionDuration = duration + "ms";
    target.style.height = `${target.offsetHeight}px`;
    target.offsetHeight;
    target.style.overflow = "hidden";
    target.style.height = showmore ? `${showmore}px` : `0px`;
    target.style.paddingTop = 0;
    target.style.paddingBottom = 0;
    target.style.marginTop = 0;
    target.style.marginBottom = 0;
    window.setTimeout((() => {
      target.hidden = !showmore ? true : false;
      !showmore ? target.style.removeProperty("height") : null;
      target.style.removeProperty("padding-top");
      target.style.removeProperty("padding-bottom");
      target.style.removeProperty("margin-top");
      target.style.removeProperty("margin-bottom");
      !showmore ? target.style.removeProperty("overflow") : null;
      target.style.removeProperty("transition-duration");
      target.style.removeProperty("transition-property");
      target.classList.remove("_slide");
      document.dispatchEvent(new CustomEvent("slideUpDone", {
        detail: {
          target
        }
      }));
    }), duration);
  }
};
let _slideDown = (target, duration = 500, showmore = 0) => {
  if (!target.classList.contains("_slide")) {
    target.classList.add("_slide");
    target.hidden = target.hidden ? false : null;
    showmore ? target.style.removeProperty("height") : null;
    let height = target.offsetHeight;
    target.style.overflow = "hidden";
    target.style.height = showmore ? `${showmore}px` : `0px`;
    target.style.paddingTop = 0;
    target.style.paddingBottom = 0;
    target.style.marginTop = 0;
    target.style.marginBottom = 0;
    target.offsetHeight;
    target.style.transitionProperty = "height, margin, padding";
    target.style.transitionDuration = duration + "ms";
    target.style.height = height + "px";
    target.style.removeProperty("padding-top");
    target.style.removeProperty("padding-bottom");
    target.style.removeProperty("margin-top");
    target.style.removeProperty("margin-bottom");
    window.setTimeout((() => {
      target.style.removeProperty("height");
      target.style.removeProperty("overflow");
      target.style.removeProperty("transition-duration");
      target.style.removeProperty("transition-property");
      target.classList.remove("_slide");
      document.dispatchEvent(new CustomEvent("slideDownDone", {
        detail: {
          target
        }
      }));
    }), duration);
  }
};
let _slideToggle = (target, duration = 500) => {
  if (target.hidden) return _slideDown(target, duration); else return _slideUp(target, duration);
};

function getHash() {
  if (location.hash) { return location.hash.replace('#', ''); }
}

function dataMediaQueries(array, dataSetValue) {
  const media = Array.from(array).filter(function (item) {
    return item.dataset[dataSetValue];
  });

  if (media.length) {
    const breakpointsArray = media.map(item => {
      const params = item.dataset[dataSetValue];
      const paramsArray = params.split(",");
      return {
        value: paramsArray[0],
        type: paramsArray[1] ? paramsArray[1].trim() : "max",
        item: item
      };
    });

    const mdQueries = uniqArray(
      breakpointsArray.map(item => `(${item.type}-width: ${item.value}px),${item.value},${item.type}`)
    );

    const mdQueriesArray = mdQueries.map(breakpoint => {
      const [query, value, type] = breakpoint.split(",");
      const matchMedia = window.matchMedia(query);
      const itemsArray = breakpointsArray.filter(item => item.value === value && item.type === type);
      return { itemsArray, matchMedia };
    });

    return mdQueriesArray;
  }
}

function uniqArray(array) {
  return array.filter(function (item, index, self) {
    return self.indexOf(item) === index;
  });
}

//========================================================================================================================================================

const iconMenu = document.querySelector('.header__burger');
const headerBody = document.querySelector('.header__body');

function setHeaderMenuState(isOpen) {
  const root = document.documentElement;
  const preservedScrollY = window.scrollY;
  root.classList.toggle('menu-open', isOpen);
  iconMenu?.setAttribute('aria-expanded', String(isOpen));

  if (isOpen) {
    const restoreScrollPosition = () => {
      const previousScrollBehavior = root.style.scrollBehavior;
      root.style.scrollBehavior = 'auto';
      void root.offsetHeight;
      window.scrollTo(0, preservedScrollY);
      root.style.scrollBehavior = previousScrollBehavior;
    };

    restoreScrollPosition();
    window.requestAnimationFrame(restoreScrollPosition);
  }
}

function preventHeaderMenuBackgroundScroll(event) {
  if (!document.documentElement.classList.contains('menu-open')) return;
  if (event.target.closest('.header__body')) return;
  event.preventDefault();
}

if (iconMenu) {
  const headerBodyId = headerBody?.id || 'header-navigation';
  if (headerBody) headerBody.id = headerBodyId;
  iconMenu.setAttribute('aria-controls', headerBodyId);
  iconMenu.setAttribute('aria-expanded', 'false');

  iconMenu.addEventListener("click", function (e) {
    e.stopPropagation();
    setHeaderMenuState(!document.documentElement.classList.contains('menu-open'));
  });
}

document.addEventListener('click', event => {
  if (!document.documentElement.classList.contains('menu-open')) return;
  if (event.target.closest('.header__burger') || event.target.closest('.header__body')) return;

  setHeaderMenuState(false);
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    setHeaderMenuState(false);
  }
});

document.addEventListener('touchmove', preventHeaderMenuBackgroundScroll, { passive: false });
document.addEventListener('wheel', preventHeaderMenuBackgroundScroll, { passive: false });

const headerNavigationLinks = document.querySelectorAll(
  '.header__body a[href^="#"], .footer a[href^="#"]'
);
let headerScrollAnimationFrame = 0;
let headerScrollPreviousBehavior = null;

function restoreHeaderScrollBehavior() {
  if (headerScrollPreviousBehavior === null) return;
  document.documentElement.style.scrollBehavior = headerScrollPreviousBehavior;
  headerScrollPreviousBehavior = null;
}

function cancelHeaderScrollAnimation() {
  if (headerScrollAnimationFrame) {
    cancelAnimationFrame(headerScrollAnimationFrame);
    headerScrollAnimationFrame = 0;
  }
  restoreHeaderScrollBehavior();
}

function syncScrollTriggers(refresh = false) {
  if (!window.ScrollTrigger) return;
  if (refresh) window.ScrollTrigger.refresh();
  window.ScrollTrigger.update(true);
}

function scrollToHeaderSection(target, hash) {
  cancelHeaderScrollAnimation();

  headerScrollPreviousBehavior = document.documentElement.style.scrollBehavior;
  document.documentElement.style.scrollBehavior = 'auto';

  const compactHeaderHeight = parseFloat(
    getComputedStyle(document.documentElement).getPropertyValue('--header-active-height')
  ) || 0;
  const startPosition = window.scrollY;
  const targetPosition = Math.max(
    0,
    target.getBoundingClientRect().top + startPosition - compactHeaderHeight
  );
  const distance = targetPosition - startPosition;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reduceMotion || Math.abs(distance) < 2) {
    window.scrollTo(0, targetPosition);
    syncScrollTriggers();
    history.pushState(null, '', hash);
    restoreHeaderScrollBehavior();
    requestAnimationFrame(() => syncScrollTriggers(true));
    return;
  }

  const duration = Math.min(1400, Math.max(650, Math.abs(distance) * 0.32));
  const startedAt = performance.now();
  const easeInOutCubic = progress => (
    progress < 0.5
      ? 4 * progress * progress * progress
      : 1 - Math.pow(-2 * progress + 2, 3) / 2
  );

  const animateScroll = currentTime => {
    const progress = Math.min((currentTime - startedAt) / duration, 1);
    const easedProgress = easeInOutCubic(progress);

    window.scrollTo(0, startPosition + distance * easedProgress);

    if (progress < 1) {
      headerScrollAnimationFrame = requestAnimationFrame(animateScroll);
    } else {
      headerScrollAnimationFrame = 0;
      history.pushState(null, '', hash);
      restoreHeaderScrollBehavior();
      syncScrollTriggers();
      requestAnimationFrame(() => syncScrollTriggers(true));
    }
  };

  headerScrollAnimationFrame = requestAnimationFrame(animateScroll);
}

headerNavigationLinks.forEach(link => {
  link.addEventListener('click', event => {
    const hash = link.getAttribute('href');
    const target = hash ? document.querySelector(hash) : null;
    if (!target) return;

    event.preventDefault();
    setHeaderMenuState(false);
    scrollToHeaderSection(target, hash);
  });
});

window.addEventListener('resize', () => {
  if (window.innerWidth > 992 && document.documentElement.classList.contains('menu-open')) {
    setHeaderMenuState(false);
  }
}, { passive: true });

window.addEventListener('wheel', cancelHeaderScrollAnimation, { passive: true });
window.addEventListener('touchstart', cancelHeaderScrollAnimation, { passive: true });

//========================================================================================================================================================

function initServiceIconCanvasScenes() {
  const finePointer = window.matchMedia('(min-width: 993px) and (hover: hover) and (pointer: fine)');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (!finePointer.matches || reducedMotion.matches) return;

  const iconItems = document.querySelectorAll('.block-services__body li');
  const navy = '#041e3f';
  const blue = '#4169e1';

  const line = (ctx, points, color = navy, width = 1.75) => {
    ctx.beginPath();
    points.forEach((point, index) => index ? ctx.lineTo(point[0], point[1]) : ctx.moveTo(point[0], point[1]));
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.stroke();
  };

  const ellipse = (ctx, x, y, rx, ry, color = navy, width = 1.75) => {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.stroke();
  };

  const roundedRect = (ctx, x, y, width, height, radius, color = navy) => {
    ctx.beginPath();
    ctx.roundRect(x, y, width, height, radius);
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.75;
    ctx.stroke();
  };

  const drawHeart = (ctx, phase) => {
    const beat = Math.pow(Math.max(0, Math.sin(phase * Math.PI * 2)), 5);
    ctx.save();
    ctx.translate(16, 16);
    ctx.scale(1 + beat * 0.07, 1 + beat * 0.09);
    ctx.translate(-16, -16);
    ctx.beginPath();
    ctx.moveTo(16, 27);
    ctx.bezierCurveTo(12.8, 25.1, 5, 19.8, 5, 12.8);
    ctx.bezierCurveTo(5, 8.7, 10, 6, 13.2, 9.2);
    ctx.lineTo(16, 12);
    ctx.lineTo(18.8, 9.2);
    ctx.bezierCurveTo(22, 6, 27, 8.7, 27, 12.8);
    ctx.bezierCurveTo(27, 19.8, 19.2, 25.1, 16, 27);
    ctx.strokeStyle = navy;
    ctx.lineWidth = 1.75;
    ctx.stroke();
    ctx.restore();
    const wave = Math.sin(phase * Math.PI * 2) * 1.05;
    ctx.beginPath();
    ctx.moveTo(7, 25 + wave);
    ctx.quadraticCurveTo(11, 26.7 - wave, 15, 25);
    ctx.strokeStyle = blue;
    ctx.stroke();
  };

  const drawWedding = (ctx, phase) => {
    const breathe = Math.sin(phase * Math.PI * 2) * 0.62;
    ellipse(ctx, 16, 19, 8 + breathe, 10 - breathe * 0.4);
    const lift = Math.sin(phase * Math.PI * 2) * 1.15;
    line(ctx, [[12, 8 + lift], [16, 3 + lift], [20, 8 + lift], [16, 12 + lift], [12, 8 + lift]], blue);
    line(ctx, [[12.3, 8 + lift], [19.7, 8 + lift]], blue, 1.15);
    line(ctx, [[14.2, 5.8 + lift], [16, 8 + lift], [17.8, 5.8 + lift]], blue, 1.15);
  };

  const drawParty = (ctx, phase) => {
    const angle = (0.095 + Math.sin(phase * Math.PI * 2) * 0.04);
    const glass = (x, direction) => {
      ctx.save();
      ctx.translate(x, 17);
      ctx.rotate(direction * angle);
      ctx.translate(-x, -17);
      line(ctx, direction < 0 ? [[8, 4], [14, 7], [10, 17], [4, 14], [8, 4]] : [[24, 4], [18, 7], [22, 17], [28, 14], [24, 4]]);
      line(ctx, [[x, 17], [x, 26], [x - 3, 27], [x + 3, 27]], blue);
      ctx.restore();
    };
    glass(9, 1);
    glass(23, -1);
  };

  const drawBirthday = (ctx, phase) => {
    const lift = (Math.sin(phase * Math.PI * 2) + 1) * 0.62;
    ctx.strokeStyle = navy;
    ctx.lineWidth = 1.75;
    ctx.strokeRect(5, 18 + lift, 22, 9 - lift);
    ctx.strokeRect(8, 13 - lift, 16, 5 + lift * 2);
    const sway = Math.sin(phase * Math.PI * 2) * 1.65;
    ctx.beginPath();
    ctx.moveTo(16, 11);
    ctx.bezierCurveTo(13.7 + sway, 9.3, 13.8 + sway, 6.3, 16, 4);
    ctx.bezierCurveTo(18.4 + sway, 6.4, 18.3 + sway, 9.4, 16, 11);
    ctx.strokeStyle = blue;
    ctx.stroke();
    line(ctx, [[8, 21.2], [24, 21.2]], blue);
  };

  const drawCorporate = (ctx, phase) => {
    const lid = (Math.sin(phase * Math.PI * 2) + 1) * 0.85;
    roundedRect(ctx, 4, 10 - lid, 24, 17 + lid, 2);
    line(ctx, [[11, 10 - lid], [11, 6], [21, 6], [21, 10 - lid]], blue);
    line(ctx, [[4, 17 - lid * 0.2], [14, 17 - lid * 0.2]], blue);
    line(ctx, [[18, 17 - lid * 0.2], [28, 17 - lid * 0.2]], blue);
    roundedRect(ctx, 14, 15 - lid * 0.2, 4, 4, 0.4, blue);
  };

  const drawPhotoshoot = (ctx, phase) => {
    line(ctx, [[4, 10], [10, 10], [12, 7], [20, 7], [22, 10], [28, 10], [28, 27], [4, 27], [4, 10]]);
    ellipse(ctx, 16, 18, 5, 5, blue);
    const rotation = phase * Math.PI * 2;
    ctx.save();
    ctx.translate(16, 18);
    ctx.rotate(rotation);
    for (let i = 0; i < 6; i += 1) {
      ctx.rotate(Math.PI / 3);
      line(ctx, [[1.1, -0.5], [4.2, -1.6]], blue, 0.9);
    }
    ctx.restore();
    ellipse(ctx, 16, 18, 1.25, 1.25, navy, 1.1);
  };

  const drawExcursion = (ctx, phase) => {
    ellipse(ctx, 16, 16, 12, 12);
    const angle = Math.sin(phase * Math.PI * 2) * 0.34;
    ctx.save();
    ctx.translate(16, 16);
    ctx.rotate(angle);
    ctx.translate(-16, -16);
    line(ctx, [[20, 10], [17, 18], [12, 22], [15, 14], [20, 10]], blue);
    ctx.beginPath();
    ctx.moveTo(15, 14);
    ctx.lineTo(17, 18);
    ctx.strokeStyle = navy;
    ctx.lineWidth = 1.1;
    ctx.stroke();
    ctx.restore();
    ellipse(ctx, 16, 16, 0.8, 0.8, navy, 1);
  };

  const drawKids = (ctx, phase) => {
    line(ctx, [[7, 28], [7, 4]], navy);
    const wave = Math.sin(phase * Math.PI * 2) * 1.55;
    ctx.beginPath();
    ctx.moveTo(8, 6);
    ctx.bezierCurveTo(13, 4.7 + wave, 18, 7.3 - wave, 24, 6);
    ctx.lineTo(20, 11);
    ctx.lineTo(24, 16);
    ctx.bezierCurveTo(18, 17.3 - wave, 13, 14.7 + wave, 8, 16);
    ctx.closePath();
    ctx.strokeStyle = navy;
    ctx.lineWidth = 1.75;
    ctx.stroke();
    line(ctx, [[7, 22], [17 + wave * 0.4, 22]], blue);
  };

  const drawYacht = (ctx, phase) => {
    const wind = Math.sin(phase * Math.PI * 2) * 1.25;
    line(ctx, [[16, 3], [16, 25]], navy);
    line(ctx, [[15, 5], [7 + wind, 22], [15, 22], [15, 5]], navy);
    line(ctx, [[17, 6], [25 + wind, 22], [17, 22], [17, 6]], navy);
    line(ctx, [[16, 7], [16, 22]], blue);
    const wave = Math.sin(phase * Math.PI * 2) * 0.9;
    ctx.beginPath();
    ctx.moveTo(4, 25);
    ctx.bezierCurveTo(7, 27 + wave, 9, 27 + wave, 12, 25);
    ctx.bezierCurveTo(15, 27 - wave, 17, 27 - wave, 20, 25);
    ctx.bezierCurveTo(23, 27 + wave, 25, 27 + wave, 28, 25);
    ctx.strokeStyle = navy;
    ctx.stroke();
  };

  const drawers = {
    'romantic-date': drawHeart,
    wedding: drawWedding,
    party: drawParty,
    birthday: drawBirthday,
    corporate: drawCorporate,
    photoshoot: drawPhotoshoot,
    excursion: drawExcursion,
    'kids-event': drawKids,
    'yacht-fleet': drawYacht,
  };

  iconItems.forEach(item => {
    const image = item.querySelector('img');
    if (!image) return;
    const match = image.getAttribute('src').match(/([^/]+)\.svg(?:\?.*)?$/);
    const draw = match && drawers[match[1]];
    if (!draw) return;

    const scene = document.createElement('span');
    const canvas = document.createElement('canvas');
    scene.className = 'service-icon-canvas';
    canvas.setAttribute('aria-hidden', 'true');
    image.parentNode.insertBefore(scene, image);
    scene.append(image, canvas);

    const ctx = canvas.getContext('2d');
    let animationFrame = 0;
    let enteredAt = 0;

    const render = timestamp => {
      const rect = scene.getBoundingClientRect();
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      const width = Math.max(1, Math.round(rect.width * ratio));
      const height = Math.max(1, Math.round(rect.height * ratio));
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }
      ctx.setTransform(width / 32, 0, 0, height / 32, 0, 0);
      ctx.clearRect(0, 0, 32, 32);
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      draw(ctx, ((timestamp - enteredAt) % 1450) / 1450);
      animationFrame = requestAnimationFrame(render);
    };

    item.addEventListener('pointerenter', event => {
      if (event.pointerType === 'touch' || !finePointer.matches || reducedMotion.matches) return;
      enteredAt = performance.now();
      scene.classList.add('is-active');
      cancelAnimationFrame(animationFrame);
      animationFrame = requestAnimationFrame(render);
    });

    item.addEventListener('pointerleave', () => {
      cancelAnimationFrame(animationFrame);
      animationFrame = 0;
      scene.classList.remove('is-active');
    });
  });
}

initServiceIconCanvasScenes();

function initMobileOfferFromSecondSlide() {
  const mobileOfferMedia = window.matchMedia('(max-width: 650px)');
  const offerSlider = document.querySelector('.block-offer__body');
  if (!offerSlider) return;

  const setInitialSlide = () => {
    if (!mobileOfferMedia.matches || offerSlider.dataset.mobileStartSlide === '2') return;

    const secondSlide = offerSlider.children[1];
    if (!secondSlide) return;

    requestAnimationFrame(() => {
      const sliderStyle = getComputedStyle(offerSlider);
      const leftPadding = parseFloat(sliderStyle.paddingLeft) || 0;
      const targetPosition = Math.max(0, secondSlide.offsetLeft - leftPadding);

      offerSlider.scrollTo({ left: targetPosition, behavior: 'auto' });
      offerSlider.dataset.mobileStartSlide = '2';
    });
  };

  const handleViewportChange = event => {
    if (!event.matches) {
      delete offerSlider.dataset.mobileStartSlide;
      return;
    }
    setInitialSlide();
  };

  if (mobileOfferMedia.addEventListener) {
    mobileOfferMedia.addEventListener('change', handleViewportChange);
  } else {
    mobileOfferMedia.addListener(handleViewportChange);
  }

  if (document.readyState === 'complete') {
    setInitialSlide();
  } else {
    window.addEventListener('load', setInitialSlide, { once: true });
  }
}

initMobileOfferFromSecondSlide();



//========================================================================================================================================================

document.querySelectorAll('.block-services .block-gallery img, .block-contact-us .block-gallery img, .block-questions .block-gallery img').forEach(image => {
  image.loading = 'eager';
  image.decoding = 'async';
});

const sliders = document.querySelectorAll('.block-gallery__slider');

if (sliders.length) {
  sliders.forEach(slider => {
    const rows = slider.querySelectorAll('.block-gallery__row');
    const slides = slider.querySelectorAll('.block-gallery__slide');
    const isStickyGallery = Boolean(slider.closest('.block-services, .block-contact-us, .block-questions'));
    const originalSlideCounts = new Map(
      Array.from(rows, row => [row, row.querySelectorAll('.block-gallery__slide').length]),
    );

    if (rows.length === 0 || slides.length === 0) return;

    let isDesktop = window.innerWidth >= 769;
    let isAnimating = false;
    let animationId = null;
    let isPaused = false;
    const speed = 0.3;
    let resizeTimeout = null;
    let lastTimestamp = 0;

    const rowStates = new Map();
    const rowHandlers = new Map();

    function getTotalSize(row) {
      return isDesktop ? row.scrollHeight : row.scrollWidth;
    }

    function getVisibleSize(row) {
      return isDesktop ? row.parentElement.clientHeight : row.parentElement.clientWidth;
    }

    function cloneSlidesInRow(row) {
      const cloneCount = 1;
      const originalSlides = row.querySelectorAll('.block-gallery__slide');
      const fragment = document.createDocumentFragment();
      const slidesArray = Array.from(originalSlides);

      for (let i = 0; i < cloneCount; i++) {
        slidesArray.forEach(slide => {
          const clone = slide.cloneNode(true);
          fragment.appendChild(clone);
        });
      }
      row.appendChild(fragment);
    }

    function removeClonesFromRow(row) {
      const allSlides = row.querySelectorAll('.block-gallery__slide');
      const originalCount = originalSlideCounts.get(row) || 0;

      for (let i = allSlides.length - 1; i >= originalCount; i--) {
        if (allSlides[i]) {
          allSlides[i].remove();
        }
      }

      if (rowStates.has(row)) {
        rowStates.set(row, 0);
      }

      resetRowTransform(row);
    }

    function resetRowTransform(row) {
      const position = rowStates.get(row) || 0;
      row.style.willChange = isDesktop ? 'transform' : 'transform';
      if (isDesktop) {
        row.style.transform = `translateY(${Math.round(position)}px)`;
      } else {
        row.style.transform = `translateX(${Math.round(position)}px)`;
      }
    }

    function animateRow(row, timestamp) {
      if (!isAnimating) return;

      if (!isPaused) {
        let position = rowStates.get(row) || 0;

        const deltaTime = lastTimestamp ? (timestamp - lastTimestamp) / 16.67 : 1;
        const currentSpeed = window.innerWidth <= 768 ? 0.22 : speed;
        const step = currentSpeed * Math.min(deltaTime, 2);

        position -= step;

        const totalSize = getTotalSize(row);
        const visibleSize = getVisibleSize(row);

        if (Math.abs(position) >= totalSize / 2) {
          position = 0;
        }

        rowStates.set(row, position);

        if (isDesktop) {
          row.style.transform = `translateY(${Math.round(position * 100) / 100}px)`;
        } else {
          row.style.transform = `translateX(${Math.round(position * 100) / 100}px)`;
        }

        row.style.transition = 'transform 0.05s linear';
      }
    }

    function animateAllRows(timestamp) {
      if (!isAnimating) return;

      if (timestamp) {
        rows.forEach(row => {
          animateRow(row, timestamp);
        });
        lastTimestamp = timestamp;
      }

      animationId = requestAnimationFrame(animateAllRows);
    }

    function setupRowHandlers(row) {
      if (rowHandlers.has(row)) {
        const oldHandlers = rowHandlers.get(row);
        const allSlides = row.querySelectorAll('.block-gallery__slide');
        allSlides.forEach(slide => {
          slide.removeEventListener('mouseenter', oldHandlers.enter);
          slide.removeEventListener('mouseleave', oldHandlers.leave);
        });
      }

      const enterHandler = () => {
        isPaused = true;
        row.style.transition = 'none';
      };

      const leaveHandler = () => {
        isPaused = false;
        row.style.transition = 'transform 0.05s linear';
      };

      rowHandlers.set(row, { enter: enterHandler, leave: leaveHandler });

      const allSlides = row.querySelectorAll('.block-gallery__slide');
      allSlides.forEach(slide => {
        slide.addEventListener('mouseenter', enterHandler);
        slide.addEventListener('mouseleave', leaveHandler);
      });
    }

    function startAnimation() {
      if (isAnimating) return;

      isDesktop = window.innerWidth >= 769;

      rows.forEach(row => {
        if (!rowStates.has(row)) {
          rowStates.set(row, 0);
        }

        row.style.willChange = 'transform';

        removeClonesFromRow(row);
        cloneSlidesInRow(row);
        setupRowHandlers(row);
      });

      isAnimating = true;
      lastTimestamp = 0;
      animateAllRows();
    }

    function stopAnimation() {
      isAnimating = false;

      if (animationId) {
        cancelAnimationFrame(animationId);
        animationId = null;
      }

      rows.forEach(row => {
        if (rowHandlers.has(row)) {
          const handlers = rowHandlers.get(row);
          const allSlides = row.querySelectorAll('.block-gallery__slide');
          allSlides.forEach(slide => {
            slide.removeEventListener('mouseenter', handlers.enter);
            slide.removeEventListener('mouseleave', handlers.leave);
          });
          rowHandlers.delete(row);
        }

        row.style.willChange = 'auto';
        row.style.transition = 'none';

        removeClonesFromRow(row);
        rowStates.delete(row);
      });

      isPaused = false;
      lastTimestamp = 0;
    }

    function checkAndToggle() {
      const newIsDesktop = window.innerWidth >= 769;
      const shouldKeepStatic = isStickyGallery && (
        window.innerWidth >= 993
        || window.matchMedia('(prefers-reduced-motion: reduce)').matches
      );

      if (newIsDesktop !== isDesktop) {
        if (isAnimating) {
          stopAnimation();
        }
        isDesktop = newIsDesktop;
      }

      if (shouldKeepStatic) {
        if (isAnimating) stopAnimation();
        rows.forEach(row => {
          row.style.removeProperty('transform');
          row.style.removeProperty('transition');
        });
        return;
      }

      if (slides.length > 1) {
        if (!isAnimating) {
          startAnimation();
        }
      } else {
        if (isAnimating) {
          stopAnimation();
        }
      }
    }

    checkAndToggle();

    window.addEventListener('resize', () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(() => {
        checkAndToggle();
      }, 250);
    });

    document.addEventListener('visibilitychange', () => {
      if (document.hidden && isAnimating) {
        stopAnimation();
      } else if (
        !document.hidden
        && slides.length > 1
        && !isAnimating
        && !(isStickyGallery && (
          window.innerWidth >= 993
          || window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ))
      ) {
        startAnimation();
      }
    });
  });
}

//========================================================================================================================================================

Fancybox.bind("[data-fancybox]", {
  // опции
});

//========================================================================================================================================================

// Добавление к шапке при скролле
const header = document.querySelector('.header');
if (header) {
  const setActiveHeaderHeight = () => {
    const root = document.documentElement;
    const wasActive = header.classList.contains('_header-scroll');

    root.classList.add('_header-height-measure');
    if (!wasActive) header.classList.add('_header-scroll');
    const activeHeight = Math.ceil(header.getBoundingClientRect().height);
    if (!wasActive) header.classList.remove('_header-scroll');
    root.classList.remove('_header-height-measure');

    root.style.setProperty('--header-active-height', `${activeHeight}px`);
  };

  const updateHeaderState = () => {
    if (window.scrollY > 24) {
      header.classList.add('_header-scroll');
      document.documentElement.classList.add('header-scroll');
    } else {
      header.classList.remove('_header-scroll');
      document.documentElement.classList.remove('header-scroll');
    }
  };

  setActiveHeaderHeight();
  updateHeaderState();
  window.addEventListener('scroll', updateHeaderState, { passive: true });
  window.addEventListener('resize', setActiveHeaderHeight, { passive: true });
  window.addEventListener('load', setActiveHeaderHeight, { once: true });
}

//========================================================================================================================================================

//Звездный рейтинг
function addAdditionalReviews() {
  const reviewsWrapper = document.querySelector('.block-reviews__wrapper');
  if (!reviewsWrapper) return;

  const additionalReviews = [
    {
      name: 'Ирина Н.',
      date: '16 июня 2024',
      title: 'Семейная прогулка',
      text: 'Провели на воде прекрасный день всей семьёй. Детям было интересно, взрослым — спокойно и комфортно. Обязательно вернёмся ещё.'
    },
    {
      name: 'Никита Р.',
      date: '29 июня 2024',
      title: 'Предложение на закате',
      text: 'Команда помогла продумать каждую деталь и сохранила сюрприз до последней минуты. Получился вечер, который мы запомним навсегда.'
    },
    {
      name: 'Ольга Т.',
      date: '8 июля 2024',
      title: 'Прогулка с друзьями',
      text: 'Очень лёгкая атмосфера, красивый маршрут и внимательный капитан. Три часа пролетели незаметно — хотелось продолжать ещё.'
    }
  ];

  const fragment = document.createDocumentFragment();

  additionalReviews.forEach(review => {
    const slide = document.createElement('div');
    slide.className = 'block-reviews__slide swiper-slide';
    slide.innerHTML = `
      <div class="card-review">
        <div class="card-review__top">
          <div class="card-review__name">
            ${review.name}
            <img loading="lazy" src="img/icons/verified-icon.svg" alt="">
          </div>
          <p>Екатеринбург</p>
          <p>${review.date}</p>
        </div>
        <div data-rating data-rating-size="5" data-rating-value="5" class="rating"></div>
        <div class="card-review__bottom">
          <div class="card-review__title">${review.title}</div>
          <div class="card-review__text"><p>${review.text}</p></div>
        </div>
      </div>
    `;
    fragment.appendChild(slide);
  });

  reviewsWrapper.appendChild(fragment);
}

addAdditionalReviews();

function formRating() {
  const ratings = document.querySelectorAll('[data-rating]');
  if (ratings) {
    ratings.forEach(rating => {
      const ratingValue = +rating.dataset.ratingValue;
      const ratingSize = +rating.dataset.ratingSize ? +rating.dataset.ratingSize : 5;
      formRatingInit(rating, ratingSize);
      ratingValue ? formRatingSet(rating, ratingValue) : null;
      document.addEventListener('click', formRatingAction);
    });
  }

  function formRatingAction(e) {
    const targetElement = e.target;
    if (targetElement.closest('.rating__input')) {
      const currentElement = targetElement.closest('.rating__input');
      const ratingValue = +currentElement.value;
      const rating = currentElement.closest('.rating');
      const ratingSet = rating.dataset.rating === 'set';
      ratingSet ? formRatingGet(rating, ratingValue) : null;
    }
  }

  function formRatingInit(rating, ratingSize) {
    let ratingItems = ``;
    for (let index = 0; index < ratingSize; index++) {
      index === 0 ? ratingItems += `<div class="rating__items">` : null;
      ratingItems += `
                <label class="rating__item">
                    <input class="rating__input" type="radio" name="rating" value="${index + 1}">
                </label>`;
      index === ratingSize ? ratingItems += `</div">` : null;
    }
    rating.insertAdjacentHTML("beforeend", ratingItems);
  }

  function formRatingGet(rating, ratingValue) {
    const resultRating = ratingValue;
    formRatingSet(rating, resultRating);
  }

  function formRatingSet(rating, value) {
    const ratingItems = rating.querySelectorAll('.rating__item');
    const resultFullItems = parseInt(value);
    const resultPartItem = value - resultFullItems;

    rating.hasAttribute('data-rating-title') ? rating.title = value : null;

    ratingItems.forEach((ratingItem, index) => {
      ratingItem.classList.remove('rating__item--active');
      ratingItem.querySelector('span') ? ratingItems[index].querySelector('span').remove() : null;

      if (index <= (resultFullItems - 1)) {
        ratingItem.classList.add('rating__item--active');
      }
      if (index === resultFullItems && resultPartItem) {
        ratingItem.insertAdjacentHTML("beforeend", `<span style="width:${resultPartItem * 100}%"></span>`);
      }
    });
  }

  function formRatingSend() {
  }
}
formRating();

//========================================================================================================================================================

if (document.querySelector('.block-reviews__slider')) {
  const mobileReviews = window.matchMedia('(max-width: 768px)').matches;
  const reviewsSwiper = new Swiper('.block-reviews__slider', {
    slidesPerView: 'auto',
    spaceBetween: 24,
    speed: mobileReviews ? 650 : 1000,
    centeredSlides: true,
    initialSlide: 0,
    loop: true,
    loopAdditionalSlides: 4,
    grabCursor: true,
    slideToClickedSlide: true,
    roundLengths: true,
    resistanceRatio: 0.78,
    touchEventsTarget: 'container',
    simulateTouch: true,
    mousewheel: {
      forceToAxis: true,
      sensitivity: 0.85,
      thresholdDelta: 8,
      thresholdTime: 160,
    },
    breakpoints: {
      320: {
        spaceBetween: 18,
      },
      768: {
        spaceBetween: 22,
      },
      1200: {
        spaceBetween: 28,
      },
    },
    autoplay: {
      delay: mobileReviews ? 3600 : 5200,
      disableOnInteraction: false,
      pauseOnMouseEnter: true,
      waitForTransition: true,
    },
    keyboard: {
      enabled: true,
    },
    navigation: {
      prevEl: '.block-reviews__arrow-prev',
      nextEl: '.block-reviews__arrow-next',
    },
    on: {
      init(swiper) {
        requestAnimationFrame(() => swiper.el.classList.add('is-ready'));
      },
    },
  });
}

//========================================================================================================================================================

//Спойлер
function initGsapScrollMotion() {
  if (!window.gsap || !window.ScrollTrigger) return false;
  if (window.matchMedia('(max-width: 768px)').matches) return false;

  gsap.registerPlugin(ScrollTrigger);

  const motionMedia = gsap.matchMedia();

  motionMedia.add('(prefers-reduced-motion: no-preference)', () => {
    const revealOnScroll = (targets, trigger, options = {}) => {
      const items = gsap.utils.toArray(targets);
      if (!items.length) return;

      gsap.fromTo(items, {
        autoAlpha: options.fromAlpha ?? 0.2,
        y: options.y ?? 52,
        scale: options.scale ?? 0.985,
      }, {
        autoAlpha: 1,
        y: 0,
        scale: 1,
        stagger: options.stagger ?? 0.08,
        ease: 'none',
        scrollTrigger: {
          trigger: trigger || items[0],
          start: options.start || 'top 92%',
          end: options.end || 'top 55%',
          scrub: options.scrub ?? 0.8,
          invalidateOnRefresh: true,
        },
      });
    };

    gsap.to('.block-intro__content', {
      yPercent: -18,
      autoAlpha: 0.15,
      ease: 'none',
      scrollTrigger: {
        trigger: '.block-intro',
        start: 'top top',
        end: 'bottom 35%',
        scrub: 0.9,
      },
    });

    revealOnScroll('.block-services__body > *:not(.title2)', '.block-services__body', {
      stagger: 0.12,
      end: 'top 48%',
    });

    revealOnScroll('.block-offer__heading > *:not(.title2)', '.block-offer__heading', {
      y: 38,
      end: 'top 58%',
    });

    revealOnScroll('.block-offer__column', '.block-offer__body', {
      y: 64,
      stagger: 0.14,
      start: 'top 94%',
      end: 'top 56%',
    });

    revealOnScroll('.block-contact-us .block-gallery, .block-contact-us .block-descr', '.block-contact-us', {
      y: 60,
      stagger: 0.12,
      end: 'top 48%',
    });

    revealOnScroll('.block-section .block-descr', '.block-section', {
      y: 46,
      scale: 1,
      stagger: 0.1,
      end: 'top 52%',
    });

    revealOnScroll('.heading-complex > *, .block-reviews__slider', '.block-reviews', {
      y: 52,
      stagger: 0.12,
      end: 'top 50%',
    });

    const reviewsSection = document.querySelector('.block-reviews');
    if (reviewsSection && window.matchMedia('(min-width: 769px)').matches) {
      const corporateSection = document.querySelector('.block-section');

      if (corporateSection) {
        gsap.fromTo(corporateSection, {
          autoAlpha: 1,
          scale: 1,
          yPercent: 0,
        }, {
          autoAlpha: 0,
          scale: 0.955,
          yPercent: -5,
          transformOrigin: '50% 100%',
          ease: 'none',
          scrollTrigger: {
            trigger: reviewsSection,
            start: 'top 108%',
            end: 'top 42%',
            scrub: 0.82,
            invalidateOnRefresh: true,
          },
        });
      }

      gsap.fromTo(reviewsSection, {
        clipPath: 'inset(9% 2.5% 9% 2.5% round 36px)',
        scale: 0.94,
        y: () => Math.min(window.innerHeight * 0.16, 140),
        boxShadow: '0 34px 90px rgba(4, 30, 51, 0.28)',
      }, {
        clipPath: 'inset(0% 0% 0% 0% round 0px)',
        scale: 1,
        y: 0,
        boxShadow: '0 0 0 rgba(4, 30, 51, 0)',
        ease: 'none',
        scrollTrigger: {
          trigger: reviewsSection,
          start: 'top 96%',
          end: 'top top',
          scrub: 0.78,
          invalidateOnRefresh: true,
        },
      });
    }

    revealOnScroll('.block-questions__top > *:not(.title2), .spollers__item', '.block-questions__body', {
      y: 36,
      stagger: 0.05,
      end: 'top 45%',
    });

    revealOnScroll('.footer__top, .footer__bottom', '.footer', {
      y: 42,
      stagger: 0.12,
      end: 'top 55%',
    });

    if (window.matchMedia('(min-width: 993px)').matches) {
      gsap.utils.toArray('.block-services, .block-contact-us, .block-questions').forEach(gallerySection => {
        const gallerySlider = gallerySection.querySelector('.block-gallery__slider');
        const galleryRows = gallerySlider ? gsap.utils.toArray('.block-gallery__row', gallerySlider) : [];

        galleryRows.forEach((row, index) => {
          gsap.fromTo(row, {
            y: 0,
          }, {
            y: () => {
              const availableTravel = Math.max(0, row.scrollHeight - gallerySlider.clientHeight);
              const lastSlide = row.lastElementChild;
              const cropReserve = lastSlide
                ? Math.min(lastSlide.offsetHeight * 0.32, gallerySlider.clientHeight * 0.2)
                : 0;
              const rowOffset = index === 0 ? 0 : Math.min(28, cropReserve * 0.15);
              return -Math.max(0, availableTravel - cropReserve - rowOffset);
            },
            ease: 'none',
            scrollTrigger: {
              trigger: gallerySection,
              start: 'top top',
              end: () => {
                const isLaptopHeight = window.matchMedia('(max-height: 900px)').matches;
                const rowPace = isLaptopHeight
                  ? (index === 0 ? 0.66 : 1.06)
                  : 0.82;

                return `+=${Math.round(window.innerHeight * rowPace)}`;
              },
              scrub: 0.62,
              invalidateOnRefresh: true,
            },
          });
        });
      });

      const servicesBody = document.querySelector('.block-services__body');
      const offerSection = document.querySelector('.block-offer');

      if (servicesBody && offerSection) {
        gsap.fromTo(servicesBody, {
          y: 0,
        }, {
          y: () => -Math.min(100, servicesBody.offsetHeight * 0.16),
          ease: 'none',
          scrollTrigger: {
            trigger: offerSection,
            start: 'top 110%',
            end: 'top 30%',
            scrub: 1.15,
            invalidateOnRefresh: true,
          },
        });
      }
    }

    gsap.utils.toArray('.title2')
      .filter(title => !title.closest('.block-reviews'))
      .forEach(title => {
        gsap.fromTo(title, {
          y: 30,
          scale: 0.985,
          autoAlpha: 0,
          filter: 'blur(8px)',
        }, {
          y: 0,
          scale: 1,
          autoAlpha: 1,
          filter: 'blur(0px)',
          ease: 'none',
          scrollTrigger: {
            trigger: title,
            start: 'top 94%',
            end: 'top 66%',
            scrub: 0.85,
            invalidateOnRefresh: true,
          },
        });
      });

    const corporateImage = document.querySelector('.block-section__image');
    const corporatePhoto = corporateImage?.querySelector('img');

    if (corporateImage && corporatePhoto) {
      const isMobileCorporateMotion = window.matchMedia('(max-width: 768px)').matches;
      const galleryAbove = document.querySelector('.block-contact-us .block-gallery');
      const getCorporateRightInset = (withRevealReserve = false) => {
        if (isMobileCorporateMotion || !galleryAbove) return 0;

        const imageRect = corporateImage.getBoundingClientRect();
        const galleryRect = galleryAbove.getBoundingClientRect();
        const boundaryInset = Math.max(0, imageRect.right - galleryRect.right);
        const revealReserve = withRevealReserve ? imageRect.width * 0.08 : 0;

        return Math.round(Math.min(imageRect.width, boundaryInset + revealReserve));
      };

      gsap.fromTo(corporateImage, {
        clipPath: () => `inset(0 ${getCorporateRightInset(true)}px 0 0)`,
      }, {
        clipPath: () => `inset(0 ${getCorporateRightInset(false)}px 0 0)`,
        ease: 'none',
        scrollTrigger: {
          trigger: '.block-section',
          start: 'top 92%',
          end: isMobileCorporateMotion ? 'top 64%' : 'top 48%',
          scrub: isMobileCorporateMotion ? 0.42 : 0.85,
          invalidateOnRefresh: true,
        },
      });

      gsap.fromTo(corporatePhoto, {
        scale: 1.09,
        xPercent: -1.5,
      }, {
        scale: 1.01,
        xPercent: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: '.block-section',
          start: isMobileCorporateMotion ? 'top 94%' : 'top bottom',
          end: isMobileCorporateMotion ? 'top 54%' : 'bottom top',
          scrub: isMobileCorporateMotion ? 0.48 : 1.15,
          invalidateOnRefresh: true,
        },
      });
    }

    const offerBackground = document.querySelector('.block-offer__bg1');
    if (offerBackground) {
      const offerSection = offerBackground.closest('.block-offer');

      gsap.fromTo(offerBackground, {
        autoAlpha: 0.12,
      }, {
        autoAlpha: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: '.block-offer',
          start: 'top 94%',
          end: 'top 74%',
          scrub: 0.4,
          invalidateOnRefresh: true,
        },
      });

      if (offerSection) {
        gsap.fromTo(offerSection, {
          '--offer-cloud-opacity': 0.12,
        }, {
          '--offer-cloud-opacity': 1,
          ease: 'none',
          scrollTrigger: {
            trigger: offerSection,
            start: 'top 94%',
            end: 'top 74%',
            scrub: 0.4,
            invalidateOnRefresh: true,
          },
        });
      }
    }

    gsap.utils.toArray([
      '.block-offer__bg1',
      '.block-reviews__bg',
    ]).forEach(background => {
      gsap.fromTo(background, {
        yPercent: -3,
        scale: 1.06,
      }, {
        yPercent: 4,
        scale: 1.1,
        ease: 'none',
        scrollTrigger: {
          trigger: background.parentElement,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1.2,
          invalidateOnRefresh: true,
        },
      });
    });

    ScrollTrigger.refresh();
  });

  motionMedia.add(
    '(min-width: 769px) and (max-width: 1939px) and (prefers-reduced-motion: no-preference)',
    () => {
      const gallerySection = document.querySelector('.block-contact-us');
      const gallery = gallerySection?.querySelector('.block-gallery');
      const corporateSection = document.querySelector('.block-section');
      const corporateImage = corporateSection?.querySelector('.block-section__image');

      if (!gallerySection || !gallery || !corporateSection || !corporateImage) return;

      const geometry = {
        galleryWidth: 0,
        galleryExpansion: 0,
        corporateWidth: 0,
        corporateExpansion: 0,
      };
      let expansionTween;

      const getLayoutLeft = (element) => {
        let left = 0;
        let current = element;

        while (current) {
          left += current.offsetLeft;
          current = current.offsetParent;
        }

        return left;
      };

      const measureGalleryBridge = () => {
        if (expansionTween) expansionTween.progress(0);

        gsap.set(gallery, { clearProps: 'width,marginLeft,flex' });
        gsap.set(corporateImage, { clearProps: 'width' });

        const galleryLeft = getLayoutLeft(gallery);
        const corporateLeft = getLayoutLeft(corporateImage);
        const viewportWidth = document.documentElement.clientWidth;

        geometry.galleryWidth = gallery.offsetWidth;
        geometry.galleryExpansion = Math.min(
          Math.max(0, galleryLeft - corporateLeft),
          Math.max(0, galleryLeft),
        );
        geometry.corporateWidth = corporateImage.offsetWidth;
        geometry.corporateExpansion = Math.min(
          Math.max(
            0,
            galleryLeft + geometry.galleryWidth - corporateLeft - geometry.corporateWidth,
          ),
          Math.max(0, viewportWidth - corporateLeft - geometry.corporateWidth),
        );

        gsap.set(gallery, {
          flex: '0 0 auto',
          width: geometry.galleryWidth,
        });
        gsap.set(corporateImage, { width: geometry.corporateWidth });
      };

      measureGalleryBridge();
      gallerySection.classList.add('has-gallery-bridge');
      gsap.set(gallery, { willChange: 'width, margin-left' });
      gsap.set(corporateImage, { willChange: 'width' });

      expansionTween = gsap.timeline({
        scrollTrigger: {
          trigger: corporateSection,
          start: 'top bottom',
          end: 'top 32%',
          scrub: 0.65,
          invalidateOnRefresh: true,
          onRefreshInit: measureGalleryBridge,
        },
      });

      expansionTween.fromTo(gallery, {
        width: () => geometry.galleryWidth,
        marginLeft: 0,
      }, {
        width: () => geometry.galleryWidth + geometry.galleryExpansion,
        marginLeft: () => -geometry.galleryExpansion,
        ease: 'none',
      }, 0);

      expansionTween.fromTo(corporateImage, {
        width: () => geometry.corporateWidth,
      }, {
        width: () => geometry.corporateWidth + geometry.corporateExpansion,
        ease: 'none',
      }, 0);

      return () => {
        gallerySection.classList.remove('has-gallery-bridge');
        gsap.set(gallery, { clearProps: 'width,marginLeft,flex,willChange' });
        gsap.set(corporateImage, { clearProps: 'width,willChange' });
      };
    },
  );

  return true;
}

function loadHeroVideoAfterMotion() {
  const heroVideo = document.querySelector('.block-intro__bg[data-video-src]');
  if (!heroVideo || heroVideo.hasAttribute('src')) return;

  heroVideo.src = heroVideo.dataset.videoSrc;
  heroVideo.load();

  const playPromise = heroVideo.play();
  if (playPromise) playPromise.catch(() => {});
}

function initMotionBeforeHeroVideo() {
  const motionIsReady = initGsapScrollMotion();
  const isMobile = window.matchMedia('(max-width: 768px)').matches;

  if (isMobile && !motionIsReady) return;

  requestAnimationFrame(() => {
    requestAnimationFrame(loadHeroVideoAfterMotion);
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initMotionBeforeHeroVideo, { once: true });
} else {
  initMotionBeforeHeroVideo();
}

window.addEventListener('load', () => {
  if (window.ScrollTrigger) ScrollTrigger.refresh();
}, { once: true });

function spollers() {
  const spollersArray = document.querySelectorAll("[data-spollers]");
  if (spollersArray.length > 0) {
    const spollersRegular = Array.from(spollersArray).filter((function (item, index, self) {
      return !item.dataset.spollers.split(",")[0];
    }));
    if (spollersRegular.length) initSpollers(spollersRegular);

    spollersArray.forEach(spollersBlock => {
      const mediaQuery = spollersBlock.dataset.spollers;
      if (mediaQuery) {
        const [maxWidth, type] = mediaQuery.split(",");
        const width = parseInt(maxWidth);

        if (type === "max" && window.innerWidth <= width) {
          if (!spollersBlock.classList.contains("_spoller-init")) {
            initSpollers([spollersBlock]);
          }
        } else if (type === "max" && window.innerWidth > width) {
          if (spollersBlock.classList.contains("_spoller-init")) {
            spollersBlock.classList.remove("_spoller-init");
            initSpollerBody(spollersBlock, false);
            spollersBlock.removeEventListener("click", setSpollerAction);
          }
        }
      }
    });

    function initSpollers(spollersArray, matchMedia = false) {
      spollersArray.forEach((spollersBlock => {
        spollersBlock = matchMedia ? spollersBlock.item : spollersBlock;
        if (matchMedia.matches || !matchMedia) {
          spollersBlock.classList.add("_spoller-init");
          initSpollerBody(spollersBlock);
          spollersBlock.addEventListener("click", setSpollerAction);

          initCloseButtons(spollersBlock);
        } else {
          spollersBlock.classList.remove("_spoller-init");
          initSpollerBody(spollersBlock, false);
          spollersBlock.removeEventListener("click", setSpollerAction);
        }
      }));
    }

    function initSpollerBody(spollersBlock, hideSpollerBody = true) {
      let spollerTitles = spollersBlock.querySelectorAll("[data-spoller]");
      if (spollerTitles.length) {
        spollerTitles = Array.from(spollerTitles).filter((item => item.closest("[data-spollers]") === spollersBlock));
        spollerTitles.forEach((spollerTitle => {
          if (hideSpollerBody) {
            spollerTitle.removeAttribute("tabindex");
            if (!spollerTitle.classList.contains("_spoller-active")) {
              if (spollerTitle.nextElementSibling) {
                spollerTitle.nextElementSibling.hidden = true;
              }
            }
          } else {
            spollerTitle.setAttribute("tabindex", "-1");
            if (spollerTitle.nextElementSibling) {
              spollerTitle.nextElementSibling.hidden = false;
            }
          }
        }));
      }
    }

    function initCloseButtons(spollersBlock) {
      const closeButtons = spollersBlock.querySelectorAll('.cabinet-orders-spollers__button');

      closeButtons.forEach(button => {
        button.removeEventListener('click', closeSpollerHandler);
        button.addEventListener('click', closeSpollerHandler);
      });
    }

    function closeSpollerHandler(e) {
      e.preventDefault();
      e.stopPropagation();

      const button = e.currentTarget;
      const spollersBlock = button.closest('[data-spollers]');
      const spollerItem = button.closest('.cabinet-orders-spollers__item');

      if (spollersBlock && spollerItem) {
        const spollerTitle = spollerItem.querySelector('[data-spoller]');

        if (spollerTitle && spollerTitle.classList.contains('_spoller-active')) {
          const spollerSpeed = spollersBlock.dataset.spollersSpeed ? parseInt(spollersBlock.dataset.spollersSpeed) : 500;

          spollerTitle.classList.remove('_spoller-active');
          spollerItem.classList.remove('_spoller-active');

          const contentBlock = spollerTitle.nextElementSibling;
          _slideUp(contentBlock, spollerSpeed);
        }
      }
    }

    function setSpollerAction(e) {
      const el = e.target;
      let spollerTitle = el.closest("[data-spoller]");
      if (!spollerTitle) {
        const spollerItem = el.closest('.spollers__item');
        if (!spollerItem) return;
        spollerTitle = spollerItem.querySelector('[data-spoller]');
      }
      if (!spollerTitle) return;

      if (el.closest('a') && !spollerTitle.closest('a')) {
        return;
      }

      const spollerItem = spollerTitle.closest(".spollers__item, .cabinet-orders-spollers__item, .menu-catalog__item");
      const spollersBlock = spollerTitle.closest("[data-spollers]");

      if (!spollersBlock) return;

      const oneSpoller = spollersBlock.hasAttribute("data-one-spoller");
      const spollerSpeed = spollersBlock.dataset.spollersSpeed ? parseInt(spollersBlock.dataset.spollersSpeed) : 500;

      if (!spollersBlock.querySelectorAll("._slide").length) {
        if (oneSpoller && !spollerTitle.classList.contains("_spoller-active")) {
          hideSpollersBody(spollersBlock);
        }

        spollerTitle.classList.toggle("_spoller-active");
        if (spollerItem) spollerItem.classList.toggle("_spoller-active");

        const contentBlock = spollerTitle.nextElementSibling;
        if (contentBlock) {
          _slideToggle(contentBlock, spollerSpeed);
        }

        e.preventDefault();
      }
    }

    function hideSpollersBody(spollersBlock) {
      const spollerActiveTitle = spollersBlock.querySelector("[data-spoller]._spoller-active");
      const spollerSpeed = spollersBlock.dataset.spollersSpeed ? parseInt(spollersBlock.dataset.spollersSpeed) : 500;
      if (spollerActiveTitle && !spollersBlock.querySelectorAll("._slide").length) {
        const spollerItem = spollerActiveTitle.closest(".spollers__item, .cabinet-orders-spollers__item, .menu-catalog__item");

        spollerActiveTitle.classList.remove("_spoller-active");
        if (spollerItem) spollerItem.classList.remove("_spoller-active");
        _slideUp(spollerActiveTitle.nextElementSibling, spollerSpeed);
      }
    }

    const spollersClose = document.querySelectorAll("[data-spoller-close]");
    if (spollersClose.length) {
      document.addEventListener("click", (function (e) {
        const el = e.target;
        if (!el.closest("[data-spollers]")) {
          spollersClose.forEach((spollerClose => {
            const spollersBlock = spollerClose.closest("[data-spollers]");
            const spollerSpeed = spollersBlock.dataset.spollersSpeed ? parseInt(spollersBlock.dataset.spollersSpeed) : 500;
            spollerClose.classList.remove("_spoller-active");

            const spollerItem = spollerClose.closest(".spollers__item, .cabinet-orders-spollers__item, .menu-catalog__item");
            if (spollerItem) spollerItem.classList.remove("_spoller-active");

            _slideUp(spollerClose.nextElementSibling, spollerSpeed);
          }));
        }
      }));
    }
  }
}

spollers();
window.addEventListener('resize', function () {
  spollers();
});

function initContactMenus() {
  const menus = Array.from(document.querySelectorAll('.contact-menu'));
  if (!menus.length) return;

  const closeDelay = 160;
  const focusCloseDelay = 80;
  const hoverQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
  const closeTimers = new WeakMap();
  const positionCleanupTimers = new WeakMap();
  const openStateOnPointerDown = new WeakMap();
  let activeMenu = null;

  function cancelClose(menu) {
    const timer = closeTimers.get(menu);
    if (timer) {
      window.clearTimeout(timer);
      closeTimers.delete(menu);
    }
  }

  function cancelPositionCleanup(menu) {
    const timer = positionCleanupTimers.get(menu);
    if (timer) {
      window.clearTimeout(timer);
      positionCleanupTimers.delete(menu);
    }
  }

  function clearMobilePosition(menu) {
    cancelPositionCleanup(menu);
    menu.classList.remove('is-mobile-positioned', 'is-mobile-opens-up');
    menu.style.removeProperty('--contact-menu-mobile-top');
    menu.style.removeProperty('--contact-menu-mobile-left');
    menu.style.removeProperty('--contact-menu-mobile-width');
  }

  function positionMobileMenu(menu, trigger, links) {
    if (window.innerWidth > 768) {
      clearMobilePosition(menu);
      return;
    }

    cancelPositionCleanup(menu);

    const menuWidth = trigger.offsetWidth;

    menu.classList.add('is-mobile-positioned');
    menu.style.setProperty('--contact-menu-mobile-width', `${menuWidth}px`);

    menu.classList.remove('is-mobile-opens-up');
  }

  function setMenuState(menu, isOpen) {
    const trigger = menu.querySelector('.contact-menu__trigger');
    const links = menu.querySelector('.contact-menu__links');

    cancelClose(menu);
    cancelPositionCleanup(menu);

    if (isOpen && trigger && links) {
      if (activeMenu && activeMenu !== menu) setMenuState(activeMenu, false);
      positionMobileMenu(menu, trigger, links);

      if (!menu.classList.contains('is-open')) {
        void links.offsetWidth;
      }
    }

    menu.classList.toggle('is-open', isOpen);
    trigger?.setAttribute('aria-expanded', String(isOpen));
    links?.setAttribute('aria-hidden', String(!isOpen));

    if (isOpen) {
      activeMenu = menu;
    } else {
      if (activeMenu === menu) activeMenu = null;
      if (!hoverQuery.matches && menu.contains(document.activeElement)) {
        document.activeElement.blur();
      }
      if (window.innerWidth <= 768 && trigger && links) {
        positionMobileMenu(menu, trigger, links);
      } else {
        clearMobilePosition(menu);
      }
    }
  }

  function scheduleClose(menu, delay = closeDelay, keepOpenForFocus = true) {
    cancelClose(menu);
    closeTimers.set(menu, window.setTimeout(() => {
      const focusKeepsMenuOpen = keepOpenForFocus && menu.contains(document.activeElement);
      if (!menu.matches(':hover') && !focusKeepsMenuOpen) {
        setMenuState(menu, false);
      }
    }, delay));
  }

  menus.forEach((menu, index) => {
    const trigger = menu.querySelector('.contact-menu__trigger');
    const links = menu.querySelector('.contact-menu__links');
    if (!trigger || !links) return;
    const opensOnClick = menu.classList.contains('contact-menu--offer');

    const linksId = links.id || `contact-menu-${index + 1}`;
    links.id = linksId;
    trigger.setAttribute('aria-haspopup', 'true');
    trigger.setAttribute('aria-controls', linksId);
    trigger.setAttribute('aria-expanded', 'false');
    links.setAttribute('aria-hidden', 'true');
    menu.classList.add('is-js');
    if (window.innerWidth <= 768) positionMobileMenu(menu, trigger, links);

    menu.addEventListener('pointerenter', (event) => {
      if (opensOnClick) return;
      if (event.pointerType === 'mouse' || event.pointerType === 'pen') {
        cancelClose(menu);
        setMenuState(menu, true);
      }
    });

    menu.addEventListener('pointerleave', (event) => {
      if (opensOnClick) return;
      if (event.pointerType === 'mouse' || event.pointerType === 'pen') {
        scheduleClose(menu, closeDelay, false);
      }
    });

    menu.addEventListener('focusin', () => {
      if (opensOnClick) return;
      cancelClose(menu);
      setMenuState(menu, true);
    });

    menu.addEventListener('focusout', () => {
      scheduleClose(menu, focusCloseDelay);
    });

    trigger.addEventListener('pointerdown', () => {
      if (opensOnClick || !hoverQuery.matches) {
        openStateOnPointerDown.set(trigger, menu.classList.contains('is-open'));
      }
    });

    trigger.addEventListener('click', (event) => {
      if (opensOnClick) {
        event.preventDefault();
        const wasOpen = openStateOnPointerDown.has(trigger)
          ? openStateOnPointerDown.get(trigger)
          : menu.classList.contains('is-open');
        openStateOnPointerDown.delete(trigger);
        setMenuState(menu, !wasOpen);
        return;
      }

      if (!hoverQuery.matches) {
        event.preventDefault();
        const wasOpen = openStateOnPointerDown.has(trigger)
          ? openStateOnPointerDown.get(trigger)
          : false;
        openStateOnPointerDown.delete(trigger);
        setMenuState(menu, !wasOpen);
      }
    });

    links.addEventListener('click', (event) => {
      if (event.target.closest('a')) setMenuState(menu, false);
    });

    menu.addEventListener('keydown', (event) => {
      if (event.key !== 'Escape') return;
      trigger.focus();
      setMenuState(menu, false);
    });
  });

  document.addEventListener('pointerdown', (event) => {
    if (activeMenu && !activeMenu.contains(event.target)) {
      setMenuState(activeMenu, false);
    }
  });

  document.addEventListener('touchstart', (event) => {
    if (!activeMenu) return;
    if (event.target.closest('.contact-menu__links a')) return;
    if (event.target.closest('.contact-menu__trigger')) return;
    setMenuState(activeMenu, false);
  }, { passive: true, capture: true });

  document.addEventListener('touchmove', () => {
    if (activeMenu) setMenuState(activeMenu, false);
  }, { passive: true, capture: true });

  window.addEventListener('scroll', () => {
    if (activeMenu) setMenuState(activeMenu, false);
  }, { passive: true });

  window.addEventListener('resize', () => {
    menus.forEach(menu => {
      const trigger = menu.querySelector('.contact-menu__trigger');
      const links = menu.querySelector('.contact-menu__links');
      if (!trigger || !links) return;

      if (window.innerWidth <= 768) {
        positionMobileMenu(menu, trigger, links);
      } else {
        clearMobilePosition(menu);
      }
    });
  }, { passive: true });
}

initContactMenus();
