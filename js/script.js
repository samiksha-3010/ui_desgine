
      let mm = gsap.matchMedia();

      window.addEventListener("DOMContentLoaded", () => {
        // Smart nav
        // Mirror click for close button
        $("[data-close-menu]").click(function () {
          $(".w-nav-button").click();
        });

        // Mirror click for overlay
        $(".nav__menu-wrap").click(function (e) {
          // We check that the click is on the overlay, and not on the menu inside
          if (e.target === this) {
            const $navbar = document.querySelector(".w-nav-menu");
            if ($navbar?.hasAttribute("data-nav-menu-open")) {
              $(".w-nav-button").click();
            }
          }
        });

        // Smart nav
        (() => {
          const MOBILE_MAX = 479;
          const $header = document.querySelector(".header");
          const $navbar = document.querySelector(".w-nav-menu");
          const $body = document.querySelector("body");

          if (!$navbar) return;

          const isBurger = () => window.innerWidth <= MOBILE_MAX;

          const syncMenuState = () => {
            const isOpen = $navbar.hasAttribute("data-nav-menu-open");
            const isMobile = isBurger();

            $body.style.overflow = isOpen ? "hidden" : "";

            if (isMobile) {
              $header?.classList.toggle("menu-open", isOpen);
            } else {
              $header?.classList.remove("menu-open");
              // Close the menu when switching to the desktop
              const $btn = document.querySelector(".w-nav-button");
              if ($btn?.classList.contains("w--open")) $btn.click();
            }
          };

          // Observe menu state changes
          const observer = new MutationObserver(syncMenuState);
          observer.observe($navbar, {
            attributes: true,
            attributeFilter: ["data-nav-menu-open"],
          });

          // Resize handler with debouncing
          let resizeRAF;
          let lastIsBurger = isBurger();

          const onResize = () => {
            if (resizeRAF) return;
            resizeRAF = requestAnimationFrame(() => {
              resizeRAF = null;
              const currentIsBurger = isBurger();
              if (currentIsBurger !== lastIsBurger) {
                lastIsBurger = currentIsBurger;
                syncMenuState();
              }
            });
          };

          window.addEventListener("resize", onResize, { passive: true });
          window.addEventListener("orientationchange", onResize, {
            passive: true,
          });

          // Initial sync
          syncMenuState();
        })();
        // END Smart nav

        // Get current year
        document.querySelectorAll("[data-footer-year]").forEach((div) => {
          div.textContent = new Date().getFullYear();
        });
        // END Get current year -->
      });

      function handleHeaderScroll() {
        const header = document.querySelector(".header");

        if (!header) return;

        const toggleClass = () => {
          if (window.scrollY > 1) {
            header.classList.add("is-scrolled");
          } else {
            header.classList.remove("is-scrolled");
          }
        };

        toggleClass();

        ScrollTrigger.create({
          start: 1,
          onUpdate: toggleClass,
        });
      }
      handleHeaderScroll();

      function simpleFadeIn() {
        let targets = gsap.utils.toArray("[data-fadeIn]");
        targets.forEach((item) => {
          let delayAnim = parseFloat(item.getAttribute("data-anim-delay")) || 0;

          gsap.from(item, {
            scrollTrigger: {
              trigger: item,
              start: "top 95%",
              //invalidateOnRefresh: true,
              //refreshPriority: -1,
              //end: 'bottom 95%',
              //scrub: true,
              //markers: true,
            },
            opacity: 0,
            duration: 1,
            delay: delayAnim,
          });
        });
      }
      simpleFadeIn();

      function staggerFadeIn() {
        const sections = document.querySelectorAll("[data-stagger-fd-wrap]");

        sections.forEach((section) => {
          const cards = section.querySelectorAll("[data-stagger-fd-target]");

          if (cards.length === 0) return;

          gsap.from(cards, {
            scrollTrigger: {
              trigger: section,
              start: "top 85%",
              //invalidateOnRefresh: true,
              //refreshPriority: -1,
              // toggleActions: 'play none none none',
            },
            opacity: 0,
            stagger: 0.15,
            duration: 0.8,
            ease: "power2.out",
          });
        });
      }
      staggerFadeIn();







    //   new script added 




        
          function initHeroAnimation() {
            // Split текст заголовка
            const titleSplit = new SplitText('[data-hero="title"]', {
              type: "chars",
              charsClass: "char",
              mask: "chars",
            });

            // Split подзаголовок
            const subtitleSplit = new SplitText('[data-hero="title-min"]', {
              type: "words",
              wordsClass: "word",
            });

            // Устанавливаем начальные состояния
            gsap.set(titleSplit.chars, {
              //opacity: 0,
              //rotationX: -90,
              //transformOrigin: '50% 100%',
              //z: -200,
              //transformPerspective: 1000,
              yPercent: 100,
            });

            /*
    gsap.set('[data-hero="img"]', {
      scale: 1.3,
      opacity: 0,
    });
    */

            gsap.set(subtitleSplit.words, {
              opacity: 0,
              y: 30,
              rotationX: -45,
            });

            gsap.set('[data-hero="subtitle"]', {
              opacity: 0,
              y: 40,
            });

            gsap.set('[data-hero="scroll"]', {
              opacity: 0,
              y: 20,
            });

            gsap.set('[data-hero="nav"]', {
              opacity: 0,
              yPercent: -100,
            });

            gsap.set('[data-hero="line"]', {
              opacity: 0,
              scaleX: 0,
            });

            // Главная timeline анимации
            const heroTL = gsap.timeline({
              defaults: { ease: "power3.out" },
            });

            /*
    heroTL
    // 1. Изображение появляется с zoom
      .to(
      '[data-hero="img"]',
      {
        scale: 1,
        opacity: 1,
        duration: 2.5,
        ease: 'power2.out',
      },
      0
    )


    // 2. Буквы "Elyse" с 3D эффектом
      .to(
      titleSplit.chars,
      {
        opacity: 1,
        rotationX: 0,
        z: 0,
        duration: 1.8,
        stagger: {
          each: 0.08,
          // ease: 'power2.out',
        },
      },
      0.3
    )

    // 3. Подзаголовок справа
      .to(
      subtitleSplit.words,
      {
        opacity: 1,
        y: 0,
        rotationX: 0,
        duration: 1,
        stagger: 0.03,
      },
      1.2
    )

    // 4. Описание
      .to(
      '[data-hero="subtitle"]',
      {
        opacity: 1,
        y: 0,
        duration: 1.2,
      },
      1.5
    )

    // 5. Scroll индикатор
      .to(
      '[data-hero="scroll"]',
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
      },
      2
    )

    // 6. Nav
      .to(
      '[data-hero="nav"]',
      {
        opacity: 1,
        yPercent: 0,
        duration: 0.8,
      },
      2
    )

    // 7. Line
      .to(
      '[data-hero="line"]',
      {
        opacity: 1,
        scaleX: 1,
        duration: 0.8,
      },
      3
    );
    */

            // v2 ------------------------------------------------------------------
            heroTL
              .to(
                titleSplit.chars,
                {
                  //opacity: 1,
                  //rotationX: 0,
                  //z: 0,
                  yPercent: 0,
                  duration: 2,
                  stagger: {
                    each: 0.1,
                  },
                },
                0.8,
              )
              // 3. Подзаголовок справа
              .to(
                subtitleSplit.words,
                {
                  opacity: 1,
                  y: 0,
                  rotationX: 0,
                  duration: 1.2,
                  stagger: 0.04,
                },
                1.6,
              )
              // 4. Описание
              .to(
                '[data-hero="subtitle"]',
                {
                  opacity: 1,
                  y: 0,
                  duration: 1.5,
                },
                2,
              )
              // 5. Scroll индикатор
              .to(
                '[data-hero="scroll"]',
                {
                  opacity: 1,
                  y: 0,
                  duration: 1,
                },
                2.8,
              )
              // 6. Nav
              .to(
                '[data-hero="nav"]',
                {
                  opacity: 1,
                  yPercent: 0,
                  duration: 1,
                },
                2.8,
              )
              // 7. Line
              .to(
                '[data-hero="line"]',
                {
                  opacity: 1,
                  scaleX: 1,
                  duration: 1,
                },
                4,
              );
            // v2 ------------------------------------------------------------------

            // Parallax при скролле
            ScrollTrigger.create({
              trigger: ".hero",
              start: "top top",
              end: "bottom top",
              scrub: 1,
              onUpdate: (self) => {
                const progress = self.progress;

                // Изображение движется медленнее
                gsap.to('[data-hero="img"]', {
                  yPercent: progress * 30,
                  scale: 1 + progress * 0.1,
                  ease: "none",
                  duration: 0,
                });

                // Заголовок движется быстрее и исчезает
                gsap.to('[data-hero="title"]', {
                  yPercent: progress * -50,
                  opacity: 1 - progress,
                  ease: "none",
                  duration: 0,
                });

                // Контент справа
                gsap.to('[data-hero="content"]', {
                  yPercent: progress * -30,
                  opacity: 1 - progress * 1.5,
                  ease: "none",
                  duration: 0,
                });
              },
            });
          }
        



        
          function initNumberAnim() {
            ScrollTrigger.create({
              trigger: "[data-number]",
              start: "50% bottom",
              once: true,
              onEnter: () => {
                const numberElements =
                  document.querySelectorAll("[data-number]");

                numberElements.forEach((el) => {
                  const target = parseInt(el.textContent); // берем из HTML
                  el.textContent = "0"; // сначала ставим 0

                  gsap.to(el, {
                    textContent: target,
                    duration: 2,
                    ease: "power2.out",
                    snap: { textContent: 1 },
                    onUpdate: function () {
                      el.textContent = Math.ceil(this.targets()[0].textContent);
                    },
                  });
                });
              },
            });
          }
 
        
          document.addEventListener("DOMContentLoaded", () => {
            /*
    let st = ScrollTrigger.create({
      trigger: '.faq',
      pin: true,
      start: 'bottom bottom',
      endTrigger: '.cta',
      end: 'top top',
      pinSpacing: false,
    });

    // Анимируем элементы внутри .faq
    gsap.to('.faq .wrap', {
      y: -100,
      scrollTrigger: {
        trigger: '.faq',
        start: 'bottom bottom',
        endTrigger: '.cta',
        end: '20% top',
        scrub: 1,
        // markers: true
      },
    });
    */
          });
        

        
          // FAQ DROPDOWN - Universal (Click для мобильных, Hover для десктопа)
          function faqDropdown() {
            const $dropdowns = $("[data-dropdown]");
            const $dropdownToggles = $("[data-dropdown-toggle]");
            const $dropdownLists = $("[data-dropdown-list]");

            // Проверка типа устройства
            const isTouchDevice = window.matchMedia("(hover: none)").matches;

            // ===============================
            // ОБЩАЯ ИНИЦИАЛИЗАЦИЯ ARIA
            // ===============================
            function initAriaAttributes() {
              $dropdowns.each(function (index) {
                const $dropdown = $(this);
                const $toggle = $dropdown.find("[data-dropdown-toggle]");
                const $list = $dropdown.find("[data-dropdown-list]");

                const toggleId = `faq-toggle-${index}`;
                const listId = `faq-dropdown-${index}`;

                if (isTouchDevice) {
                  // Атрибуты для КЛИК-версии (мобильные)
                  $toggle.attr({
                    id: toggleId,
                    "aria-expanded": "false",
                    "aria-controls": listId,
                  });

                  $list.attr({
                    id: listId,
                    role: "region",
                    "aria-labelledby": toggleId,
                  });
                } else {
                  // Атрибуты для HOVER-версии (десктоп)
                  $toggle.attr({
                    id: toggleId,
                    "aria-describedby": listId,
                  });

                  $list.attr({
                    id: listId,
                    role: "tooltip",
                    "aria-hidden": "true",
                  });
                }
              });
            }

            // ===============================
            // МОБИЛЬНАЯ ВЕРСИЯ (Click)
            // ===============================
            function initMobileDropdown() {
              function updateAriaExpanded($dropdown, isActive) {
                const $toggle = $dropdown.find("[data-dropdown-toggle]");
                $toggle.attr("aria-expanded", isActive ? "true" : "false");
              }

              function openFirstDropdown() {
                let allDropdownsInactive =
                  $dropdowns.not(".active").length === $dropdowns.length;
                if (allDropdownsInactive) {
                  $dropdownToggles.eq(0).click();
                }
              }

              // Удаляем старые обработчики
              $dropdownToggles.off("click.faqDropdown");

              $dropdownToggles.on("click.faqDropdown", function (e) {
                e.preventDefault();
                let $parentDropdown = $(this).parent("[data-dropdown]");
                let $dropdownList = $parentDropdown.find(
                  "[data-dropdown-list]",
                );
                let isActive = $parentDropdown.hasClass("active");

                // Закрываем все дропдауны
                $dropdowns.each(function () {
                  updateAriaExpanded($(this), false);
                });
                $dropdowns.removeClass("active");
                $dropdownLists.slideUp("fast");

                // Открываем текущий, если был закрыт
                if (!isActive) {
                  $parentDropdown.addClass("active");
                  $dropdownList.slideDown(200);
                  updateAriaExpanded($parentDropdown, true);
                }
              });

              openFirstDropdown();
            }

            // ===============================
            // ДЕСКТОПНАЯ ВЕРСИЯ (Hover)
            // ===============================
            function initDesktopDropdown() {
              // Удаляем старые обработчики
              $dropdowns.off(
                "mouseenter.faqDropdown mouseleave.faqDropdown focusin.faqDropdown focusout.faqDropdown",
              );

              $dropdowns.on(
                "mouseenter.faqDropdown focusin.faqDropdown",
                function () {
                  const $list = $(this).find("[data-dropdown-list]");
                  $list.attr("aria-hidden", "false");
                },
              );

              $dropdowns.on(
                "mouseleave.faqDropdown focusout.faqDropdown",
                function () {
                  const $list = $(this).find("[data-dropdown-list]");
                  $list.attr("aria-hidden", "true");
                },
              );

              // Убираем классы и inline-стили, если остались от мобильной версии
              $dropdowns.removeClass("active");
              $dropdownLists.removeAttr("style");
            }

            // ===============================
            // CLEANUP
            // ===============================
            function cleanupDropdown() {
              // Удаляем все обработчики
              $dropdownToggles.off("click.faqDropdown");
              $dropdowns.off(
                "mouseenter.faqDropdown mouseleave.faqDropdown focusin.faqDropdown focusout.faqDropdown",
              );

              // Очищаем состояния
              $dropdowns.removeClass("active");
              $dropdownLists.removeAttr("style");

              // Удаляем ARIA атрибуты
              $dropdownToggles.removeAttr(
                "id aria-expanded aria-controls aria-describedby",
              );
              $dropdownLists.removeAttr("id role aria-labelledby aria-hidden");
            }

            // ===============================
            // ИНИЦИАЛИЗАЦИЯ
            // ===============================
            function init() {
              cleanupDropdown(); // Очищаем перед инициализацией
              initAriaAttributes();

              if (isTouchDevice) {
                initMobileDropdown();
              } else {
                initDesktopDropdown();
              }
            }

            init();

            // ===============================
            // РЕИНИЦИАЛИЗАЦИЯ ПРИ РЕСАЙЗЕ
            // ===============================
            const hoverQuery = window.matchMedia("(hover: none)");

            function handleHoverChange(e) {
              if (e.matches) {
                // Переключились на мобильное устройство
                cleanupDropdown();
                initAriaAttributes();
                initMobileDropdown();
              } else {
                // Переключились на десктоп
                cleanupDropdown();
                initAriaAttributes();
                initDesktopDropdown();
              }
            }

            // Слушатель изменений медиа-запроса
            if (hoverQuery.addEventListener) {
              hoverQuery.addEventListener("change", handleHoverChange);
            } else {
              // Fallback для старых браузеров
              hoverQuery.addListener(handleHoverChange);
            }
          }
        


        
          function initProjectSlider() {
            const projectsSlider = document.querySelector(".projects-slider");
            if (projectsSlider) {
              const projectSplide = new Splide(".projects-slider", {
                classes: {
                  pagination: "splide__pagination projects-pagination",
                  page: "splide__pagination__page projects-pagination-page",
                },
                type: "loop",
                perPage: 1,
                flickPower: 800,
                speed: 1000,
                arrows: false,
                pagination: true,
                gap: "14rem",
                focus: "center",
                updateOnMove: true,
                drag: false,
                isNavigation: true,
                breakpoints: {
                  480: {
                    perPage: 1,
                    gap: "1.5rem",
                    drag: true,
                  },
                },
              });

              const projectTitles = document.querySelectorAll(".project-title");
              const projectTexts = document.querySelectorAll(".project-text");

              const titleSplits = [];
              const textSplits = [];

              projectTitles.forEach((title) => {
                const split = new SplitText(title.querySelector("h2"), {
                  type: "lines",
                  // linesClass: 'split-line++',
                  mask: "lines",
                });
                titleSplits.push(split);
              });

              projectTexts.forEach((text) => {
                const split = new SplitText(text.querySelector("p"), {
                  type: "lines",
                  // linesClass: 'split-line++',
                  mask: "lines",
                });
                textSplits.push(split);
              });

              function animateIn(index) {
                const tl = gsap.timeline();

                projectTitles.forEach((t) => t.classList.remove("is-active"));
                projectTexts.forEach((t) => t.classList.remove("is-active"));

                projectTitles[index].classList.add("is-active");
                projectTexts[index].classList.add("is-active");

                tl.fromTo(
                  titleSplits[index].lines,
                  {
                    y: "100%",
                  },
                  {
                    y: "0%",
                    duration: 0.8,
                    stagger: 0.1,
                    ease: "power3.out",
                  },
                );

                tl.fromTo(
                  textSplits[index].lines,
                  {
                    y: "100%",
                  },
                  {
                    y: "0%",
                    duration: 0.6,
                    stagger: 0.08,
                    ease: "power3.out",
                  },
                  "-=0.5",
                );

                return tl;
              }

              function animateOut(index) {
                const tl = gsap.timeline();

                tl.to([titleSplits[index].lines, textSplits[index].lines], {
                  y: "-100%",
                  duration: 0.4,
                  stagger: 0.05,
                  ease: "power2.in",
                });

                return tl;
              }

              gsap.set([titleSplits[0].lines, textSplits[0].lines], {
                y: "100%",
              });

              projectTitles[0].classList.add("is-active");
              projectTexts[0].classList.add("is-active");

              // ScrollTrigger для первой анимации
              let hasAnimated = false;

              ScrollTrigger.create({
                trigger: ".project-titles",
                start: "top 80%",
                once: true,
                onEnter: () => {
                  if (!hasAnimated) {
                    animateIn(0);
                    hasAnimated = true;
                  }
                },
              });

              projectSplide.on("move", (newIndex, prevIndex) => {
                if (hasAnimated) {
                  animateOut(prevIndex);
                  animateIn(newIndex);
                }
              });

              projectSplide.mount();
            }
          }
        

  
    function initProjectSlider() {
      const projectsSlider = document.querySelector(".projects-slider");
      const projectsSection = document.querySelector(".projects");

      if (projectsSlider && projectsSection) {
        const projectSplide = new Splide(".projects-slider", {
          classes: {
            pagination: "splide__pagination projects-pagination",
            page: "splide__pagination__page projects-pagination-page",
          },
          type: "slide", // loop hataya — scroll-pin ke liye linear control chahiye
          perPage: 1,
          flickPower: 800,
          speed: 800,
          arrows: false,
          pagination: true,
          gap: "14rem",
          focus: "center",
          updateOnMove: true,
          drag: false,
          isNavigation: true,
          breakpoints: {
            480: {
              perPage: 1,
              gap: "1.5rem",
              drag: true,
              type: "loop", // mobile pe normal drag/loop rahega
            },
          },
        });

        const projectTitles = document.querySelectorAll(".project-title");
        const projectTexts = document.querySelectorAll(".project-text");

        const titleSplits = [];
        const textSplits = [];

        projectTitles.forEach((title) => {
          const split = new SplitText(title.querySelector("h2"), {
            type: "lines",
            mask: "lines",
          });
          titleSplits.push(split);
        });

        projectTexts.forEach((text) => {
          const split = new SplitText(text.querySelector("p"), {
            type: "lines",
            mask: "lines",
          });
          textSplits.push(split);
        });

        function animateIn(index) {
          const tl = gsap.timeline();

          projectTitles.forEach((t) => t.classList.remove("is-active"));
          projectTexts.forEach((t) => t.classList.remove("is-active"));

          projectTitles[index].classList.add("is-active");
          projectTexts[index].classList.add("is-active");

          tl.fromTo(
            titleSplits[index].lines,
            { y: "100%" },
            { y: "0%", duration: 0.8, stagger: 0.1, ease: "power3.out" }
          );

          tl.fromTo(
            textSplits[index].lines,
            { y: "100%" },
            { y: "0%", duration: 0.6, stagger: 0.08, ease: "power3.out" },
            "-=0.5"
          );

          return tl;
        }

        function animateOut(index) {
          const tl = gsap.timeline();

          tl.to([titleSplits[index].lines, textSplits[index].lines], {
            y: "-100%",
            duration: 0.4,
            stagger: 0.05,
            ease: "power2.in",
          });

          return tl;
        }

        gsap.set([titleSplits[0].lines, textSplits[0].lines], {
          y: "100%",
        });

        projectTitles[0].classList.add("is-active");
        projectTexts[0].classList.add("is-active");

        let hasAnimated = false;

        ScrollTrigger.create({
          trigger: ".project-titles",
          start: "top 80%",
          once: true,
          onEnter: () => {
            if (!hasAnimated) {
              animateIn(0);
              hasAnimated = true;
            }
          },
        });

        projectSplide.on("move", (newIndex, prevIndex) => {
          if (hasAnimated) {
            animateOut(prevIndex);
            animateIn(newIndex);
          }
        });

        projectSplide.mount();

        // --- Scroll-pin: poora section tab tak fix rahega jab tak saari slides pass na ho jayein ---
        const totalSlides = document.querySelectorAll(".projects-slide").length;

        let pinST;

        ScrollTrigger.matchMedia({
          "(min-width: 481px)": function () {
            pinST = ScrollTrigger.create({
              trigger: projectsSection, // poora section, sirf slider nahi
              start: "top top",
              end: () => "+=" + window.innerHeight * (totalSlides - 1),
              pin: true,
              pinSpacing: true,
              scrub: 1,
              anticipatePin: 1,
              snap: {
                snapTo: 1 / (totalSlides - 1),
                duration: 0.4,
                ease: "power1.inOut",
              },
              onUpdate: (self) => {
                const targetIndex = Math.round(
                  self.progress * (totalSlides - 1)
                );
                if (targetIndex !== projectSplide.index) {
                  projectSplide.go(targetIndex);
                }
              },
            });

            return () => pinST.kill();
          },
        });

        // Images load hone ke baad correct height/distance recalculate karo
        window.addEventListener("load", () => {
          ScrollTrigger.refresh();
        });
      }
    }
  

        
          document.addEventListener("DOMContentLoaded", () => {
            const amenitiesSlider = document.querySelector(".amenities-slider");
            if (amenitiesSlider) {
              const amenitiesSlider = new Splide(".amenities-slider", {
                type: "loop",
                perPage: 1,
                flickPower: 800,
                speed: 1000,
                arrows: false,
                pagination: false,
                gap: "1.5rem",
                updateOnMove: true,
                mediaQuery: "min",
                breakpoints: {
                  480: {
                    drag: false,
                    destroy: true,
                    perPage: 1,
                    gap: "1.5rem",
                    drag: true,
                  },
                },
              });
              amenitiesSlider.mount();
            }
          });
        
   
        
          function initAmenitiesAnimation() {
            console.log("initAmenitiesAnimation started");

            if (window.innerWidth <= 991) {
              //console.log('Mobile detected, animation skipped');
              //return;
            }

            const bigImages = gsap.utils.toArray(
              '[data-amenities-anim="big-image"]',
            );
            const smallImages = gsap.utils.toArray(
              '[data-amenities-anim="small-image"]',
            );
            const textBoxes = gsap.utils.toArray(".amenities-slide-box");
            const triggers = gsap.utils.toArray(
              '[data-amenities-anim="trigger"]',
            );
            const section = document.querySelector(".anim-track");
            const header = document.querySelector(".header");

            console.log("Big images found:", bigImages.length);
            console.log("Triggers found:", triggers.length);

            // -----------------------------
            const amenitiesST = [];

            const pauseAmenitiesST = () => {
              amenitiesST.forEach((st) => st && st.disable(false)); // false = не сбрасывать стили/прогресс
            };

            const resumeAmenitiesST = () => {
              amenitiesST.forEach((st) => st && st.enable(false));
              ScrollTrigger.refresh(true);
              ScrollTrigger.update();
            };

            // -----------------------------
            // Header hide/show
            if (section && header) {
              const headerST = ScrollTrigger.create({
                trigger: section,
                start: "top top",
                end: "bottom top",
                onEnter: () => {
                  gsap.to(header, {
                    yPercent: -100,
                    pointerEvents: "none",
                    duration: 0.3,
                  });
                },
                onLeave: () => {
                  gsap.to(header, {
                    yPercent: 0,
                    pointerEvents: "auto",
                    duration: 0.3,
                  });
                },
                onEnterBack: () => {
                  gsap.to(header, {
                    yPercent: -100,
                    pointerEvents: "none",
                    duration: 0.3,
                  });
                },
                onLeaveBack: () => {
                  gsap.to(header, {
                    yPercent: 0,
                    pointerEvents: "auto",
                    duration: 0.3,
                  });
                },
              });

              amenitiesST.push(headerST);
            }

            const sliceCount = 30;

            // Создаем SplitText для всех заголовков и текстов
            const titleSplits = [];
            const textSplits = [];

            textBoxes.forEach((box) => {
              const title = box.querySelector('[data-amenities-anim="title"]');
              const text = box.querySelector('[data-amenities-anim="text"]');

              if (title) {
                const titleSplit = new SplitText(title, {
                  type: "lines",
                  mask: "lines",
                });
                titleSplits.push(titleSplit);
              }

              if (text) {
                const textSplit = new SplitText(text, {
                  type: "lines",
                  mask: "lines",
                });
                textSplits.push(textSplit);
              }
            });

            // Функция для генерации градиента
            function generateMaskGradient(progressArray) {
              const step = 100 / sliceCount;
              let gradient = "linear-gradient(0deg";

              for (let i = 0; i < sliceCount; i++) {
                const start = i * step;
                const end = (i + 1) * step;
                const progress = progressArray[i];

                const visibleStart = start;
                const visibleEnd = start + step * progress;

                gradient += `, black ${visibleStart}% ${visibleEnd}%`;

                if (progress < 1) {
                  gradient += `, transparent ${visibleEnd}% ${end}%`;
                }
              }

              gradient += ")";
              return gradient;
            }

            // Устанавливаем начальное состояние для больших картинок (ВСЕ СКРЫТЫ)
            bigImages.forEach((img, index) => {
              if (index === 0) {
                // Первая картинка - скрыта справа с opacity (БЕЗ градиента)
                gsap.set(img, { x: 100, opacity: 0 });
              } else {
                // Остальные - скрыты через градиент
                const initialProgress = new Array(sliceCount).fill(0);
                img.style.setProperty(
                  "--mask-gradient",
                  generateMaskGradient(initialProgress),
                );
              }
            });

            // Устанавливаем начальное состояние для маленьких картинок (ВСЕ СКРЫТЫ)
            smallImages.forEach((img) => {
              gsap.set(img, { clipPath: "inset(100% 0% 0% 0%)" });
            });

            // Устанавливаем начальное состояние для текстов (ВСЕ СКРЫТЫ)
            titleSplits.forEach((split) =>
              gsap.set(split.lines, { y: "100%" }),
            );
            textSplits.forEach((split) => gsap.set(split.lines, { y: "100%" }));

            // Скрываем все textBoxes
            textBoxes.forEach((box) => {
              gsap.set(box, { opacity: 0, visibility: "hidden" });
            });

            // Флаг для отслеживания первой анимации
            let hasAnimatedFirst = false;

            // Анимация переходов
            triggers.forEach((trigger, index) => {
              console.log(`Setting up trigger ${index}`);

              if (index === 0) {
                // Первая картинка - выезжает справа с opacity
                const firstST = ScrollTrigger.create({
                  trigger: trigger,
                  start: "top 80%",
                  onEnter: () => {
                    if (!hasAnimatedFirst) {
                      hasAnimatedFirst = true;

                      gsap.to(bigImages[0], {
                        x: 0,
                        opacity: 1,
                        duration: 1.2,
                        ease: "power2.out",
                      });

                      gsap.to(smallImages[0], {
                        clipPath: "inset(0% 0% 0% 0%)",
                        duration: 0.8,
                        ease: "power2.out",
                        delay: 0.2,
                      });

                      gsap.set(textBoxes[0], {
                        opacity: 1,
                        visibility: "visible",
                      });

                      gsap
                        .timeline({ delay: 0.3 })
                        .to(titleSplits[0].lines, {
                          y: "0%",
                          duration: 0.8,
                          stagger: 0.1,
                          ease: "power3.out",
                        })
                        .to(
                          textSplits[0].lines,
                          {
                            y: "0%",
                            duration: 0.6,
                            stagger: 0.08,
                            ease: "power3.out",
                          },
                          "-=0.5",
                        );
                    }
                  },
                });

                amenitiesST.push(firstST);
              } else {
                const showProgressArray = new Array(sliceCount).fill(0);

                const showTl = gsap.timeline({
                  onUpdate: () => {
                    bigImages[index].style.setProperty(
                      "--mask-gradient",
                      generateMaskGradient(showProgressArray),
                    );
                  },
                  scrollTrigger: {
                    trigger: trigger,
                    start: "top center",
                    end: "center center",
                    scrub: 1,
                  },
                });

                amenitiesST.push(showTl.scrollTrigger);

                for (let i = 0; i < sliceCount; i++) {
                  showTl.to(
                    showProgressArray,
                    { [i]: 1, duration: 0.5, ease: "none" },
                    i * 0.015,
                  );
                }

                const smallTween = gsap.fromTo(
                  smallImages[index],
                  { clipPath: "inset(100% 0% 0% 0%)" },
                  {
                    clipPath: "inset(0% 0% 0% 0%)",
                    scrollTrigger: {
                      trigger: trigger,
                      start: "top center",
                      end: "center center",
                      scrub: 1,
                    },
                  },
                );

                amenitiesST.push(smallTween.scrollTrigger);

                // Тексты
                const textTimeline = gsap.timeline({
                  scrollTrigger: {
                    trigger: trigger,
                    start: "top center",
                    end: "center center",
                    scrub: 1,
                  },
                });

                amenitiesST.push(textTimeline.scrollTrigger);

                textTimeline
                  .to(
                    [titleSplits[index - 1].lines, textSplits[index - 1].lines],
                    {
                      y: "-100%",
                      duration: 0.3,
                      stagger: 0.02,
                      ease: "power2.in",
                    },
                  )
                  .to(textBoxes[index - 1], {
                    opacity: 0,
                    visibility: "hidden",
                    duration: 0.1,
                  })
                  .set(textBoxes[index], {
                    opacity: 1,
                    visibility: "visible",
                  })
                  .fromTo(
                    titleSplits[index].lines,
                    { y: "100%" },
                    {
                      y: "0%",
                      duration: 0.4,
                      stagger: 0.05,
                      ease: "power3.out",
                    },
                  )
                  .fromTo(
                    textSplits[index].lines,
                    { y: "100%" },
                    {
                      y: "0%",
                      duration: 0.3,
                      stagger: 0.04,
                      ease: "power3.out",
                    },
                    "-=0.2",
                  );
              }
            });

            // -----------------------------
            const ANCHOR_ID = "book-a-visit";
            const anchorTarget = document.getElementById(ANCHOR_ID);

            const rawCandidates = Array.from(
              document.querySelectorAll(`a[href*="#${ANCHOR_ID}"]`),
            );

            const isExactHashLink = (el) => {
              const href = el.getAttribute("href");
              if (!href) return false;

              try {
                const u = new URL(href, window.location.href);
                return u.hash === `#${ANCHOR_ID}`;
              } catch (e) {
                return (
                  href === `#${ANCHOR_ID}` || href.endsWith(`#${ANCHOR_ID}`)
                );
              }
            };

            const anchorBtns = rawCandidates.filter(isExactHashLink);

            if (anchorTarget && anchorBtns.length) {
              let autoScrolling = false;

              const wheelOpts = { passive: true };
              const touchOpts = { passive: true };

              const cleanupCancelListeners = () => {
                window.removeEventListener("wheel", onUserCancel, wheelOpts);
                window.removeEventListener(
                  "touchstart",
                  onUserCancel,
                  touchOpts,
                );
                window.removeEventListener("keydown", onUserCancel);
              };

              const cancelAutoScroll = () => {
                if (!autoScrolling) return;
                autoScrolling = false;
                resumeAmenitiesST();
                cleanupCancelListeners();
              };

              const onUserCancel = () => cancelAutoScroll();

              const addCancelListeners = () => {
                window.addEventListener("wheel", onUserCancel, wheelOpts);
                window.addEventListener("touchstart", onUserCancel, touchOpts);
                window.addEventListener("keydown", onUserCancel);
              };

              const waitScrollEnd = (getTargetY, cb) => {
                let raf = 0;
                let stable = 0;
                const threshold = 2;

                const tick = () => {
                  const y =
                    window.pageYOffset ||
                    document.documentElement.scrollTop ||
                    0;
                  const targetY = getTargetY();
                  const dist = Math.abs(y - targetY);

                  if (dist <= threshold) stable++;
                  else stable = 0;

                  if (stable >= 6) {
                    cancelAnimationFrame(raf);
                    cb();
                    return;
                  }
                  raf = requestAnimationFrame(tick);
                };

                raf = requestAnimationFrame(tick);
              };

              anchorBtns.forEach((btn) => {
                if (btn.dataset.amenitiesAnchorHooked === "1") return;
                btn.dataset.amenitiesAnchorHooked = "1";

                btn.addEventListener("click", (e) => {
                  e.preventDefault();

                  if (autoScrolling) return;
                  autoScrolling = true;

                  pauseAmenitiesST();

                  addCancelListeners();

                  const getTargetY = () =>
                    anchorTarget.getBoundingClientRect().top +
                    window.pageYOffset;

                  const smoother =
                    window.ScrollSmoother &&
                    typeof window.ScrollSmoother.get === "function" &&
                    window.ScrollSmoother.get();

                  if (smoother && typeof smoother.scrollTo === "function") {
                    smoother.scrollTo(anchorTarget, true, "top top");

                    waitScrollEnd(getTargetY, () => {
                      if (!autoScrolling) return;
                      autoScrolling = false;
                      resumeAmenitiesST();
                      cleanupCancelListeners();
                    });

                    return;
                  }

                  if (gsap && gsap.plugins && gsap.plugins.ScrollToPlugin) {
                    gsap.to(window, {
                      scrollTo: getTargetY(),
                      duration: 1.2,
                      ease: "power2.inOut",
                      onComplete: () => {
                        if (!autoScrolling) return;
                        autoScrolling = false;
                        resumeAmenitiesST();
                        cleanupCancelListeners();
                      },
                    });
                    return;
                  }

                  window.scrollTo({ top: getTargetY(), behavior: "smooth" });
                  waitScrollEnd(getTargetY, () => {
                    if (!autoScrolling) return;
                    autoScrolling = false;
                    resumeAmenitiesST();
                    cleanupCancelListeners();
                  });
                });
              });
            }

            console.log("Animation setup completed");
          }
        

     

        
          function ctaForm() {
            const clearButtons = document.querySelectorAll(".input-clear-btn");

            clearButtons.forEach((button) => {
              button.addEventListener("click", function () {
                const inputWrap = this.closest(".input-wrap");

                const input = inputWrap.querySelector(".input");

                if (input) {
                  input.value = "";
                  input.focus();
                }
              });
            });
          }
        

          const projectsData = {
            0: {
              title: "Lumière Duplex Residences",
              description:
                "These two-story residences capture the essence of luminous living, where natural light, elegant proportions, and refined materials shape every moment. With airy, sunlit rooms, private terraces, and thoughtfully curated amenities, the Lumière Duplex offers a lifestyle defined by comfort.",
              slides: [
                {
                  main: "https://cdn.prod.website-files.com/69372e47ab695bf5546b46ec/6949a648ea130e944737bc20_lumi%C3%A8re%20duplex%20bedroom.avif",
                  thumb:
                    "https://cdn.prod.website-files.com/69372e47ab695bf5546b46ec/6949a648ea130e944737bc20_lumi%C3%A8re%20duplex%20bedroom.avif",
                  label: "BEDROOM",
                  area: 240,
                  areaText: "total bedroom area",
                },
                {
                  main: "https://cdn.prod.website-files.com/69372e47ab695bf5546b46ec/6949a510c160f3d126bb3178_lumi%C3%A8re%20duplex%20bathroom.avif",
                  thumb:
                    "https://cdn.prod.website-files.com/69372e47ab695bf5546b46ec/6949a510c160f3d126bb3178_lumi%C3%A8re%20duplex%20bathroom.avif",
                  label: "BATHROOM",
                  area: 110,
                  areaText: "total bathroom area",
                },
                {
                  main: "https://cdn.prod.website-files.com/69372e47ab695bf5546b46ec/6949a51016c5eea63e6732a6_lumi%C3%A8re%20duplex%20living%20room.avif",
                  thumb:
                    "https://cdn.prod.website-files.com/69372e47ab695bf5546b46ec/6949a51016c5eea63e6732a6_lumi%C3%A8re%20duplex%20living%20room.avif",
                  label: "LIVING ROOM",
                  area: 480,
                  areaText: "total living room area",
                },
                {
                  main: "https://cdn.prod.website-files.com/69372e47ab695bf5546b46ec/6949a510b2786d9025a02a90_lumi%C3%A8re%20duplex%20office.avif",
                  thumb:
                    "https://cdn.prod.website-files.com/69372e47ab695bf5546b46ec/6949a510b2786d9025a02a90_lumi%C3%A8re%20duplex%20office.avif",
                  label: "OFFICE",
                  area: 150,
                  areaText: "total office area",
                },
                {
                  main: "https://cdn.prod.website-files.com/69372e47ab695bf5546b46ec/6949a51035cc097c109f08cd_lumi%C3%A8re%20duplex%20kitchen.avif",
                  thumb:
                    "https://cdn.prod.website-files.com/69372e47ab695bf5546b46ec/6949a51035cc097c109f08cd_lumi%C3%A8re%20duplex%20kitchen.avif",
                  label: "KITCHEN",
                  area: 190,
                  areaText: "total kitchen area",
                },
                {
                  main: "https://cdn.prod.website-files.com/69372e47ab695bf5546b46ec/6949a50f57af3707cbd55cfb_lumi%C3%A8re%20duplex%20duplex.avif",
                  thumb:
                    "https://cdn.prod.website-files.com/69372e47ab695bf5546b46ec/6949a50f57af3707cbd55cfb_lumi%C3%A8re%20duplex%20duplex.avif",
                  label: "DUPLEX",
                  area: 1860,
                  areaText: "total area",
                },
              ],
            },
            1: {
              title: "Crown Jewel Penthouse",
              description:
                "This exquisite home redefines elegance and offers an unparalleled lifestyle. With breathtaking panoramic views, masterfully curated interiors, and spaces designed to harmonize comfort and sophistication, the penthouse is more than a residence — it is a statement of refinement.",
              slides: [
                {
                  main: "https://cdn.prod.website-files.com/69372e47ab695bf5546b46ec/69496c26d804e38b9dd91b28_crown%20jewel%20bedroom.avif",
                  thumb:
                    "https://cdn.prod.website-files.com/69372e47ab695bf5546b46ec/69496c26d804e38b9dd91b28_crown%20jewel%20bedroom.avif",
                  label: "BEDROOM",
                  area: 250,
                  areaText: "total bedroom area",
                },
                {
                  main: "https://cdn.prod.website-files.com/69372e47ab695bf5546b46ec/6949a47402aa95d10fd8ad47_crown%20jewel%20bathroom.avif",
                  thumb:
                    "https://cdn.prod.website-files.com/69372e47ab695bf5546b46ec/6949a47402aa95d10fd8ad47_crown%20jewel%20bathroom.avif",
                  label: "BATHROOM",
                  area: 120,
                  areaText: "total bathroom area",
                },
                {
                  main: "https://cdn.prod.website-files.com/69372e47ab695bf5546b46ec/6949a4743f9a9b7f00045ec8_crown%20jewel%20living%20room.avif",
                  thumb:
                    "https://cdn.prod.website-files.com/69372e47ab695bf5546b46ec/6949a4743f9a9b7f00045ec8_crown%20jewel%20living%20room.avif",
                  label: "LIVING ROOM",
                  area: 520,
                  areaText: "total living room area",
                },
                {
                  main: "https://cdn.prod.website-files.com/69372e47ab695bf5546b46ec/6949a474f62ffe68d1fe2a12_crown%20jewel%20office.avif",
                  thumb:
                    "https://cdn.prod.website-files.com/69372e47ab695bf5546b46ec/6949a474f62ffe68d1fe2a12_crown%20jewel%20office.avif",
                  label: "OFFICE",
                  area: 160,
                  areaText: "total office area",
                },
                {
                  main: "https://cdn.prod.website-files.com/69372e47ab695bf5546b46ec/6949a47465eb8bfb8c30a5e5_crown%20jewel%20kitchen.avif",
                  thumb:
                    "https://cdn.prod.website-files.com/69372e47ab695bf5546b46ec/6949a47465eb8bfb8c30a5e5_crown%20jewel%20kitchen.avif",
                  label: "KITCHEN",
                  area: 180,
                  areaText: "total kitchen area",
                },
                {
                  main: "https://cdn.prod.website-files.com/69372e47ab695bf5546b46ec/6949a4745244867434b327b3_crown%20jewel%20penthouse.avif",
                  thumb:
                    "https://cdn.prod.website-files.com/69372e47ab695bf5546b46ec/6949a4745244867434b327b3_crown%20jewel%20penthouse.avif",
                  label: "PENTHOUSE",
                  area: 2000,
                  areaText: "total area",
                },
              ],
            },
            2: {
              title: "Aurelia Garden Suites",
              description:
                "These ground-level suites are designed as serene garden sanctuaries, where soft daylight, flowing layouts, and rich natural textures create an atmosphere of quiet retreat. With private landscaped terraces, generous living areas, and exclusive wellness-oriented amenities.",
              slides: [
                {
                  main: "https://cdn.prod.website-files.com/69372e47ab695bf5546b46ec/6949a596aa4843891ed4c197_aurelia%20garden%20bedroom.avif",
                  thumb:
                    "https://cdn.prod.website-files.com/69372e47ab695bf5546b46ec/6949a596aa4843891ed4c197_aurelia%20garden%20bedroom.avif",
                  label: "BEDROOM",
                  area: 220,
                  areaText: "total bedroom area",
                },
                {
                  main: "https://cdn.prod.website-files.com/69372e47ab695bf5546b46ec/6949a596bd4ee6e6d41c3c7f_aurelia%20garden%20bathroom.avif",
                  thumb:
                    "https://cdn.prod.website-files.com/69372e47ab695bf5546b46ec/6949a596bd4ee6e6d41c3c7f_aurelia%20garden%20bathroom.avif",
                  label: "BATHROOM",
                  area: 105,
                  areaText: "total bathroom area",
                },
                {
                  main: "https://cdn.prod.website-files.com/69372e47ab695bf5546b46ec/6949a5964f921296552502fa_aurelia%20garden%20living%20room.avif",
                  thumb:
                    "https://cdn.prod.website-files.com/69372e47ab695bf5546b46ec/6949a5964f921296552502fa_aurelia%20garden%20living%20room.avif",
                  label: "LIVING ROOM",
                  area: 440,
                  areaText: "total living room area",
                },
                {
                  main: "https://cdn.prod.website-files.com/69372e47ab695bf5546b46ec/6949a5966a0dace32b234526_aurelia%20garden%20office.avif",
                  thumb:
                    "https://cdn.prod.website-files.com/69372e47ab695bf5546b46ec/6949a5966a0dace32b234526_aurelia%20garden%20office.avif",
                  label: "OFFICE",
                  area: 130,
                  areaText: "total office area",
                },
                {
                  main: "https://cdn.prod.website-files.com/69372e47ab695bf5546b46ec/6949a59637c2fa65bcba1a63_aurelia%20garden%20kitchen.avif",
                  thumb:
                    "https://cdn.prod.website-files.com/69372e47ab695bf5546b46ec/6949a59637c2fa65bcba1a63_aurelia%20garden%20kitchen.avif",
                  label: "KITCHEN",
                  area: 175,
                  areaText: "total kitchen area",
                },
                {
                  main: "https://cdn.prod.website-files.com/69372e47ab695bf5546b46ec/6949a5962d26df51ec9745a8_aurelia%20garden%20garden.avif",
                  thumb:
                    "https://cdn.prod.website-files.com/69372e47ab695bf5546b46ec/6949a5962d26df51ec9745a8_aurelia%20garden%20garden.avif",
                  label: "GARDEN SUITE",
                  area: 1620,
                  areaText: "total area",
                },
              ],
            },
          };

          // ============================================
          // PROJECT MODAL CLASS
          // ============================================
          class ProjectModal {
            constructor() {
              this.thumbSlider = null;
              this.lastFocusedElement = null;
              this.currentProjectData = null;
              this.preloadedImages = new Set();
              this.sliceCount = 30;

              // ✅ NEW: open animation
              this.openTl = null;
              this.titleSplit = null;

              this.modal = document.getElementById("projectModal");
              this.modalContent = this.modal?.querySelector(".modal-content");
              this.modalClose = this.modal?.querySelector(".modal-close");
              this.navLinks = document.querySelectorAll("[data-open-modal]");
              this.modalBtn = document.querySelectorAll(".btn.modal-btn");

              this.init();
            }

            generateMaskGradient(progressArray) {
              const step = 100 / this.sliceCount;
              let gradient = "linear-gradient(0deg";

              for (let i = 0; i < this.sliceCount; i++) {
                const start = i * step;
                const end = (i + 1) * step;
                const progress = progressArray[i];

                const visibleStart = start;
                const visibleEnd = start + step * progress;

                gradient += `, black ${visibleStart}% ${visibleEnd}%`;

                if (progress < 1) {
                  gradient += `, transparent ${visibleEnd}% ${end}%`;
                }
              }

              gradient += ")";
              return gradient;
            }

            init() {
              if (!this.modal) return;

              this.bindEvents();
              this.setupPreloading();
            }

            // ✅ NEW: clean split/timeline before re-open / after close
            resetOpenAnimation() {
              if (!this.modal) return;

              if (this.openTl) {
                this.openTl.kill();
                this.openTl = null;
              }

              if (this.titleSplit) {
                this.titleSplit.revert();
                this.titleSplit = null;
              }

              // remove our wrappers (after revert they can remain empty)
              const wraps = this.modal.querySelectorAll("[data-split-wrap]");
              wraps.forEach((w) => w.remove());

              const descr = this.modal.querySelector(".modal-description");
              const btn = this.modal.querySelector(".modal-btn");

              gsap.set([descr, btn].filter(Boolean), {
                clearProps: "transform,opacity,visibility",
              });
            }

            // ✅ NEW: open animation (title split lines + descr/button from bottom)
            playOpenAnimation() {
              if (!this.modal || !this.modal.classList.contains("is-open"))
                return;

              // kill previous just in case
              this.resetOpenAnimation();

              const titleEl = this.modal.querySelector("#modalTitle");
              const descrEl = this.modal.querySelector(".modal-description");
              const descrInfo = this.modal.querySelector(".modal-slide-info");
              const btnEl = this.modal.querySelector(".modal-btn");
              const fadeItems = [descrEl, btnEl, descrInfo].filter(Boolean);

              this.openTl = gsap.timeline({ defaults: { ease: "power3.out" } });

              // TITLE — SplitText lines with mask
              if (titleEl) {
                this.titleSplit = new SplitText(titleEl, {
                  type: "lines",
                  linesClass: "split-line",
                });

                // wrap each line in overflow hidden container (mask)
                this.titleSplit.lines.forEach((line) => {
                  const wrap = document.createElement("div");
                  wrap.setAttribute("data-split-wrap", "");
                  wrap.style.overflow = "hidden";
                  wrap.style.display = "block";
                  line.parentNode.insertBefore(wrap, line);
                  wrap.appendChild(line);
                });

                this.openTl.fromTo(
                  this.titleSplit.lines,
                  { yPercent: 110, opacity: 0 },
                  {
                    yPercent: 0,
                    opacity: 1,
                    duration: 0.9,
                    stagger: 0.06,
                    delay: 1,
                  },
                  0,
                );
              }

              // DESCRIPTION + BUTTON
              if (fadeItems.length) {
                this.openTl.from(
                  fadeItems,
                  { opacity: 0, yPercent: 100, duration: 0.7, stagger: 0.1 },
                  1.1,
                );
              }
            }

            bindEvents() {
              // Клик по ссылкам с data-open-modal
              this.navLinks.forEach((link) => {
                link.addEventListener("click", (e) => {
                  e.preventDefault();

                  // ✅ Берем индекс из атрибута data-project-index
                  const projectIndex = parseInt(link.dataset.projectIndex);

                  if (projectIndex >= 0 && projectsData[projectIndex]) {
                    this.open(projectIndex);
                  }
                });
              });

              // Закрытие модалки
              if (this.modalClose) {
                this.modalClose.addEventListener("click", () => this.close());
              }

              // Кнопка "BOOK A VISIT" закрывает модалку и скроллит к якорю
              const bookVisitBtn = this.modal.querySelector(
                '.modal-btn[href="#book-a-visit"]',
              );
              if (bookVisitBtn) {
                bookVisitBtn.addEventListener("click", (e) => {
                  e.preventDefault();
                  this.close();

                  setTimeout(() => {
                    const targetElement =
                      document.querySelector("#book-a-visit");
                    if (targetElement) {
                      targetElement.scrollIntoView({
                        behavior: "smooth",
                        block: "start",
                      });
                    }
                  }, 100);
                });
              }

              // Закрытие по Escape
              document.addEventListener("keydown", (e) => {
                if (
                  e.key === "Escape" &&
                  this.modal.classList.contains("is-open")
                ) {
                  this.close();
                }
              });

              // Предотвращаем закрытие при клике внутри контента
              if (this.modalContent) {
                this.modalContent.addEventListener("click", (e) => {
                  e.stopPropagation();
                });
              }
            }

            setupPreloading() {
              // Preload на hover
              this.navLinks.forEach((link) => {
                link.addEventListener(
                  "mouseenter",
                  () => {
                    const projectIndex = parseInt(link.dataset.projectIndex);
                    if (projectIndex >= 0) {
                      this.preloadFirstSlide(projectIndex);
                    }
                  },
                  { once: true },
                );
              });

              // Intersection Observer для viewport preload
              if ("IntersectionObserver" in window) {
                const observer = new IntersectionObserver(
                  (entries) => {
                    entries.forEach((entry) => {
                      if (entry.isIntersecting) {
                        const projectIndex = parseInt(
                          entry.target.dataset.projectIndex,
                        );
                        if (projectIndex >= 0) {
                          this.preloadFirstSlide(projectIndex);
                          observer.unobserve(entry.target);
                        }
                      }
                    });
                  },
                  { rootMargin: "100px" },
                );

                this.navLinks.forEach((link) => observer.observe(link));
              }
            }

            preloadFirstSlide(projectIndex) {
              const data = projectsData[projectIndex];
              if (!data || this.preloadedImages.has(projectIndex)) return;

              const firstSlide = data.slides[0];

              const img = new Image();
              img.src = firstSlide.main;

              const thumb = new Image();
              thumb.src = firstSlide.thumb;

              this.preloadedImages.add(projectIndex);
            }

            open(projectIndex) {
              const data = projectsData[projectIndex];
              if (!data) return;

              this.currentProjectData = data;
              this.lastFocusedElement = document.activeElement;

              // ✅ clean previous split/timeline
              this.resetOpenAnimation();

              this.destroySliders();
              this.updateModalContent(data);

              this.createSlides(data); // ✅ Сначала создаем HTML
              this.initSliders(); // ✅ Потом инициализируем Splide

              this.show();
              this.updateSlideInfo(0);
            }

            updateModalContent(data) {
              const title = this.modal.querySelector("#modalTitle");
              const description = this.modal.querySelector("#modalDescr");

              if (title) title.textContent = data.title;
              if (description) description.textContent = data.description;
            }

            createSlides(data) {
              // Создаем фоновые картинки
              const bgImagesContainer =
                this.modal.querySelector(".modal-bg-images");
              if (bgImagesContainer) {
                const bgFragment = document.createDocumentFragment();

                data.slides.forEach((slide, index) => {
                  const div = document.createElement("div");
                  div.className = "modal-bg-image";
                  if (index === 0) div.classList.add("is-active");
                  div.innerHTML = `
          <img 
            ${index === 0 ? `src="${slide.main}"` : `data-src="${slide.main}"`}
            alt="${data.title} - ${slide.label}"
            class="modal-slide-img ${index === 0 ? "" : "lazy-bg"}"
          >
        `;
                  bgFragment.appendChild(div);
                });

                bgImagesContainer.innerHTML = "";
                bgImagesContainer.appendChild(bgFragment);

                // Устанавливаем начальное состояние
                setTimeout(() => {
                  const allBgImages =
                    this.modal.querySelectorAll(".modal-bg-image");
                  allBgImages.forEach((bgImg, index) => {
                    if (index === 0) {
                      gsap.set(bgImg, { opacity: 1, visibility: "visible" });

                      const fullProgress = new Array(this.sliceCount).fill(1);
                      bgImg.style.setProperty(
                        "--mask-gradient",
                        this.generateMaskGradient(fullProgress),
                      );
                    } else {
                      gsap.set(bgImg, { opacity: 0, visibility: "hidden" });

                      const resetProgress = new Array(this.sliceCount).fill(0);
                      bgImg.style.setProperty(
                        "--mask-gradient",
                        this.generateMaskGradient(resetProgress),
                      );
                    }
                  });
                }, 50);
              }

              // Слайдер миниатюр
              const thumbSliderList = this.modal.querySelector(
                ".modal-thumb-slider .splide__list",
              );
              if (thumbSliderList) {
                const thumbFragment = document.createDocumentFragment();

                data.slides.forEach((slide) => {
                  const li = document.createElement("li");
                  li.className = "splide__slide";
                  li.innerHTML = `
          <img 
            src="${slide.thumb}"
            alt="${slide.label} miniature"
            class="modal-thumb-img"
          >
        `;
                  thumbFragment.appendChild(li);
                });

                thumbSliderList.innerHTML = "";
                thumbSliderList.appendChild(thumbFragment);
              }
            }

            initSliders() {
              this.thumbSlider = new Splide(".modal-thumb-slider", {
                fixedWidth: "6.25rem",
                fixedHeight: "6.25rem",
                gap: "0.375rem",
                pagination: false,
                arrows: false,
                keyboard: "focused",
                drag: false,
                isNavigation: true,
                speed: 0,
                breakpoints: {
                  479: {
                    fixedWidth: "21rem",
                    fixedHeight: "18.25rem",
                    drag: true,
                    gap: "0.5rem",
                    speed: 600,
                    flickPower: 800,
                  },
                },
              });

              this.thumbSlider.on("moved", (newIndex, prevIndex) => {
                this.switchBackgroundImage(newIndex, prevIndex);
                this.updateSlideInfo(newIndex);
              });

              this.thumbSlider.mount();
            }

            updateSlideInfo(slideIndex) {
              if (!this.currentProjectData) return;

              const slideData = this.currentProjectData.slides[slideIndex];
              const infoLabel = this.modal.querySelector("#slideInfoLabel");
              const infoNumber = this.modal.querySelector("#slideInfoNumber");
              const infoText = this.modal.querySelector("#slideInfoText");

              if (!infoLabel || !infoNumber || !infoText) return;

              gsap.to([infoLabel, infoNumber, infoText], {
                opacity: 0,
                duration: 0.2,
                onComplete: () => {
                  infoLabel.textContent = slideData.label;
                  infoText.textContent = slideData.areaText;

                  const currentValue = parseInt(infoNumber.textContent) || 0;
                  gsap.to(
                    { value: currentValue },
                    {
                      value: slideData.area,
                      duration: 0.5,
                      ease: "power2.out",
                      onUpdate: function () {
                        infoNumber.textContent = Math.ceil(
                          this.targets()[0].value,
                        );
                      },
                    },
                  );

                  gsap.to([infoLabel, infoNumber, infoText], {
                    opacity: 1,
                    duration: 0.3,
                  });
                },
              });
            }

            switchBackgroundImage(newIndex, prevIndex) {
              if (newIndex === prevIndex) return;

              const bgImages = this.modal.querySelectorAll(".modal-bg-image");

              bgImages.forEach((img) => img.classList.remove("is-active"));

              if (bgImages[newIndex]) {
                bgImages[newIndex].classList.add("is-active");
                gsap.set(bgImages[newIndex], {
                  opacity: 1,
                  visibility: "visible",
                });

                const img =
                  bgImages[newIndex].querySelector(".modal-slide-img");
                if (
                  img &&
                  img.classList.contains("lazy-bg") &&
                  img.dataset.src
                ) {
                  img.src = img.dataset.src;
                  img.classList.remove("lazy-bg");
                }

                const progressArray = new Array(this.sliceCount).fill(0);

                const tl = gsap.timeline({
                  onUpdate: () => {
                    bgImages[newIndex].style.setProperty(
                      "--mask-gradient",
                      this.generateMaskGradient(progressArray),
                    );
                  },
                  onComplete: () => {
                    if (prevIndex >= 0 && bgImages[prevIndex]) {
                      gsap.set(bgImages[prevIndex], {
                        opacity: 0,
                        visibility: "hidden",
                      });

                      const resetProgress = new Array(this.sliceCount).fill(0);
                      bgImages[prevIndex].style.setProperty(
                        "--mask-gradient",
                        this.generateMaskGradient(resetProgress),
                      );
                    }
                  },
                });

                for (let i = 0; i < this.sliceCount; i++) {
                  tl.to(
                    progressArray,
                    {
                      [i]: 1,
                      duration: 0.8,
                      ease: "none",
                    },
                    i * 0.01,
                  );
                }
              }
            }

            show() {
              this.modal.classList.remove("is-closing");
              this.modal.classList.add("is-open");
              this.modal.setAttribute("aria-hidden", "false");
              document.body.style.overflow = "hidden";

              // ✅ start open animation after layout
              requestAnimationFrame(() => {
                requestAnimationFrame(() => {
                  this.playOpenAnimation();
                });
              });

              setTimeout(() => {
                this.setupFocusTrap();
                if (this.modalClose) this.modalClose.focus();
              }, 100);
            }

            close() {
              this.modal.classList.add("is-closing");
              this.modal.classList.remove("is-open");

              setTimeout(() => {
                this.modal.classList.remove("is-closing");
                this.modal.setAttribute("aria-hidden", "true");
                document.body.style.overflow = "";

                // ✅ clean split/timeline
                this.resetOpenAnimation();

                if (this.tabKeyHandler) {
                  document.removeEventListener("keydown", this.tabKeyHandler);
                  this.tabKeyHandler = null;
                }

                this.destroySliders();

                if (this.lastFocusedElement) {
                  this.lastFocusedElement.focus();
                }

                this.currentProjectData = null;
              }, 1250);
            }

            destroySliders() {
              if (this.thumbSlider) {
                this.thumbSlider.destroy();
                this.thumbSlider = null;
              }
            }

            setupFocusTrap() {
              const focusableElements = this.modalContent.querySelectorAll(
                'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
              );

              // ✅ FIX: было закомментировано у тебя, но использовалось
              const firstFocusable = focusableElements[0];
              const lastFocusable =
                focusableElements[focusableElements.length - 1];

              this.handleTabKey = (e) => {
                if (
                  e.key !== "Tab" ||
                  !this.modal.classList.contains("is-open")
                )
                  return;

                if (e.shiftKey) {
                  if (document.activeElement === firstFocusable) {
                    e.preventDefault();
                    lastFocusable.focus();
                  }
                } else {
                  if (document.activeElement === lastFocusable) {
                    e.preventDefault();
                    firstFocusable.focus();
                  }
                }
              };

              if (this.tabKeyHandler) {
                document.removeEventListener("keydown", this.tabKeyHandler);
              }

              this.tabKeyHandler = this.handleTabKey;
              document.addEventListener("keydown", this.handleTabKey);
            }
          }
        

    

        
          document.addEventListener("DOMContentLoaded", () => {
            initHeroAnimation();
            initNumberAnim();
            faqDropdown();
            initProjectSlider();
            initAmenitiesAnimation();
            ctaForm();
            new ProjectModal();

            // Parallax при скролле для каждого элемента
            gsap.utils
              .toArray('[data-anim="img-paralax"]')
              .forEach((element) => {
                gsap.to(element, {
                  yPercent: 15,
                  scale: 1.05,
                  ease: "none",
                  scrollTrigger: {
                    trigger: element,
                    start: "top 45%",
                    end: "bottom top",
                    scrub: 1,
                  },
                });
              });
          });
 