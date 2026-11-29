(function() {
            'use strict';

            // ===== ELEMENTS =====
            const loader = document.getElementById('loader');
            const coverSection = document.getElementById('cover-section');
            const bookWrapper = document.getElementById('book-wrapper');
            const mainContent = document.getElementById('main-content');
            const musicToggle = document.getElementById('music-toggle');
            const bgMusic = document.getElementById('bg-music');

            // ===== LOADER =====
            window.addEventListener('load', function() {
                setTimeout(function() {
                    loader.classList.add('hidden');
                }, 1800);
            });

            // ===== BOOK OPEN =====
            let bookOpened = false;

           function openBook() {
            if (bookOpened) return;
            bookOpened = true;

            bookWrapper.classList.add('open');

            // 🎵 TRY TO PLAY MUSIC IMMEDIATELY ON CLICK 🎵
            bgMusic.play().then(() => {
                musicPlaying = true;
                musicStarted = true;
                musicToggle.classList.remove('paused');
            }).catch((error) => {
                console.log("Audio play failed:", error);
            });

            setTimeout(function() {
                coverSection.style.transition = 'opacity 1.2s ease, transform 1.2s ease';
                coverSection.classList.add('hidden');

                setTimeout(function() {
                    mainContent.classList.add('visible');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                    // The startMusic function is no longer needed here, but we can keep a fallback
                    if (!musicPlaying) startMusic();
                }, 600);
            }, 800);
        }

            bookWrapper.addEventListener('click', openBook);

            // ===== MUSIC =====
            let musicPlaying = false;
            let musicStarted = false;

            function startMusic() {
                if (musicStarted) {
                    if (!musicPlaying) {
                        bgMusic.play().catch(function() {});
                        musicPlaying = true;
                        musicToggle.classList.remove('paused');
                    }
                    return;
                }
                musicStarted = true;
                bgMusic.volume = 0.3;
                let vol = 0;
                const fadeInterval = setInterval(function() {
                    if (vol < 0.3) {
                        vol += 0.02;
                        bgMusic.volume = Math.min(vol, 0.3);
                    } else {
                        clearInterval(fadeInterval);
                    }
                }, 100);

                bgMusic.play().then(function() {
                    musicPlaying = true;
                    musicToggle.classList.remove('paused');
                }).catch(function() {
                    musicPlaying = false;
                    musicToggle.classList.add('paused');
                });
            }

            musicToggle.addEventListener('click', function() {
                if (!musicStarted) {
                    musicStarted = true;
                    bgMusic.volume = 0.3;
                }
                if (musicPlaying) {
                    bgMusic.pause();
                    musicPlaying = false;
                    musicToggle.classList.add('paused');
                } else {
                    bgMusic.play().then(function() {
                        musicPlaying = true;
                        musicToggle.classList.remove('paused');
                    }).catch(function() {});
                }
            });

            // ===== SAVE THE DATE - PULL TO REVEAL =====
            const scrollPaper = document.getElementById('scroll-paper');
            const scrollTassel = document.getElementById('scroll-tassel');
            const dragHint = document.getElementById('drag-hint');
            const scrollContainer = document.getElementById('scroll-container');
            let isDragging = false;
            let startY = 0;
            let currentY = 0;
            let revealed = false;

            function revealScroll() {
                if (revealed) return;
                revealed = true;
                scrollPaper.classList.add('open');
                dragHint.classList.add('hidden');
            }

            scrollTassel.addEventListener('click', function(e) {
                e.stopPropagation();
                revealScroll();
            });

            scrollTassel.addEventListener('mousedown', startDrag);
            scrollTassel.addEventListener('touchstart', startDrag, { passive: false });

            function startDrag(e) {
                if (revealed) return;
                e.preventDefault();
                isDragging = true;
                startY = e.type === 'touchstart' ? e.touches[0].clientY : e.clientY;
                currentY = startY;
                scrollTassel.style.transition = 'none';
            }

            function onDrag(e) {
                if (!isDragging) return;
                e.preventDefault();
                const clientY = e.type === 'touchmove' ? e.touches[0].clientY : e.clientY;
                currentY = clientY;
                const diff = currentY - startY;
                if (diff > 40) {
                    revealScroll();
                    isDragging = false;
                    scrollTassel.style.transition = 'transform 0.2s ease';
                    scrollTassel.style.transform = 'translateX(-50%) translateY(10px)';
                    setTimeout(function() {
                        scrollTassel.style.transform = 'translateX(-50%)';
                    }, 300);
                }
            }

            function endDrag() {
                if (!isDragging) return;
                isDragging = false;
                scrollTassel.style.transition = 'transform 0.2s ease';
                scrollTassel.style.transform = 'translateX(-50%)';
            }

            document.addEventListener('mousemove', onDrag);
            document.addEventListener('touchmove', onDrag, { passive: false });
            document.addEventListener('mouseup', endDrag);
            document.addEventListener('touchend', endDrag);

            scrollContainer.addEventListener('click', function(e) {
                if (e.target.closest('.scroll-tassel')) return;
                revealScroll();
            });

            // ===== COUNTDOWN =====
            const targetDate = new Date('October 18, 2025 16:00:00').getTime();

            function updateCountdown() {
                const now = new Date().getTime();
                const diff = targetDate - now;

                if (diff <= 0) {
                    document.getElementById('cd-days').textContent = '00';
                    document.getElementById('cd-hrs').textContent = '00';
                    document.getElementById('cd-min').textContent = '00';
                    document.getElementById('cd-sec').textContent = '00';
                    return;
                }

                const days = Math.floor(diff / (1000 * 60 * 60 * 24));
                const hrs = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
                const min = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
                const sec = Math.floor((diff % (1000 * 60)) / 1000);

                document.getElementById('cd-days').textContent = String(days).padStart(2, '0');
                document.getElementById('cd-hrs').textContent = String(hrs).padStart(2, '0');
                document.getElementById('cd-min').textContent = String(min).padStart(2, '0');
                document.getElementById('cd-sec').textContent = String(sec).padStart(2, '0');
            }

            updateCountdown();
            setInterval(updateCountdown, 1000);

            // ===== ADD TO CALENDAR =====
            document.getElementById('add-calendar').addEventListener('click', function() {
                const title = encodeURIComponent("Ohm's First Birthday");
                const details = encodeURIComponent('Join us for cake, games and dinner as we celebrate Ohm turning one!');
                const location = encodeURIComponent('The Garden Pavilion, Green Park, New Delhi');
                const start = '20251018T160000';
                const end = '20251018T220000';
                const url = 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + title + '&dates=' + start + '/' + end + '&details=' + details + '&location=' + location;
                window.open(url, '_blank');
            });

            // ===== PARTY CAROUSEL =====
            const partyTrack = document.getElementById('party-track');
            const partyDots = document.getElementById('party-dots');
            const partyCards = partyTrack.querySelectorAll('.party-card');
            let partyIndex = 0;
            let partyStartX = 0;
            let partyCurrentX = 0;
            let partyIsDragging = false;
            let partyStartTranslate = 0;
            let partyCurrentTranslate = 0;
            let partyCardWidth = 0;

            function initParty() {
                const card = partyCards[0];
                if (!card) return;
                const style = getComputedStyle(card);
                partyCardWidth = card.offsetWidth + parseInt(style.marginRight || 0) + 16;
                partyCurrentTranslate = -partyIndex * partyCardWidth;
                partyTrack.style.transform = 'translateX(' + partyCurrentTranslate + 'px)';

                partyDots.innerHTML = '';
                for (let i = 0; i < partyCards.length; i++) {
                    const dot = document.createElement('div');
                    dot.className = 'dot' + (i === 0 ? ' active' : '');
                    dot.dataset.index = i;
                    dot.addEventListener('click', function() {
                        goToPartySlide(parseInt(this.dataset.index));
                    });
                    partyDots.appendChild(dot);
                }
                updatePartyBlur();
            }

            function goToPartySlide(index) {
                partyIndex = Math.max(0, Math.min(index, partyCards.length - 1));
                partyCurrentTranslate = -partyIndex * partyCardWidth;
                partyTrack.style.transition = 'transform 0.45s cubic-bezier(0.23, 1, 0.32, 1)';
                partyTrack.style.transform = 'translateX(' + partyCurrentTranslate + 'px)';
                updatePartyDots();
                updatePartyBlur();
            }

            function updatePartyDots() {
                const dots = partyDots.querySelectorAll('.dot');
                dots.forEach(function(dot, i) {
                    dot.classList.toggle('active', i === partyIndex);
                });
            }

            function updatePartyBlur() {
                partyCards.forEach(function(card, i) {
                    card.classList.toggle('blurred', i !== partyIndex);
                });
            }

            partyTrack.addEventListener('mousedown', partyStartDrag);
            partyTrack.addEventListener('touchstart', partyStartDrag, { passive: true });

            function partyStartDrag(e) {
                partyIsDragging = true;
                partyStartX = e.type === 'touchstart' ? e.touches[0].clientX : e.clientX;
                partyStartTranslate = partyCurrentTranslate;
                partyTrack.style.transition = 'none';
            }

            function partyOnDrag(e) {
                if (!partyIsDragging) return;
                const clientX = e.type === 'touchmove' ? e.touches[0].clientX : e.clientX;
                const diff = clientX - partyStartX;
                partyCurrentTranslate = partyStartTranslate + diff;
                partyTrack.style.transform = 'translateX(' + partyCurrentTranslate + 'px)';
            }

            function partyEndDrag() {
                if (!partyIsDragging) return;
                partyIsDragging = false;
                const diff = partyCurrentTranslate - partyStartTranslate;
                const threshold = partyCardWidth * 0.2;
                if (diff < -threshold) {
                    goToPartySlide(partyIndex + 1);
                } else if (diff > threshold) {
                    goToPartySlide(partyIndex - 1);
                } else {
                    goToPartySlide(partyIndex);
                }
            }

            document.addEventListener('mousemove', partyOnDrag);
            document.addEventListener('touchmove', partyOnDrag, { passive: true });
            document.addEventListener('mouseup', partyEndDrag);
            document.addEventListener('touchend', partyEndDrag);

            // ===== STORY CAROUSEL =====
            const storyTrack = document.getElementById('story-track');
            const storyDots = document.getElementById('story-dots');
            const storyCards = storyTrack.querySelectorAll('.story-card');
            let storyIndex = 0;
            let storyStartX = 0;
            let storyCurrentX = 0;
            let storyIsDragging = false;
            let storyStartTranslate = 0;
            let storyCurrentTranslate = 0;
            let storyCardWidth = 0;

            function initStory() {
                const card = storyCards[0];
                if (!card) return;
                const style = getComputedStyle(card);
                storyCardWidth = card.offsetWidth + parseInt(style.marginRight || 0) + 16;
                storyCurrentTranslate = -storyIndex * storyCardWidth;
                storyTrack.style.transform = 'translateX(' + storyCurrentTranslate + 'px)';

                storyDots.innerHTML = '';
                for (let i = 0; i < storyCards.length; i++) {
                    const dot = document.createElement('div');
                    dot.className = 'dot' + (i === 0 ? ' active' : '');
                    dot.dataset.index = i;
                    dot.addEventListener('click', function() {
                        goToStorySlide(parseInt(this.dataset.index));
                    });
                    storyDots.appendChild(dot);
                }
                updateStoryBlur();
            }

            function goToStorySlide(index) {
                storyIndex = Math.max(0, Math.min(index, storyCards.length - 1));
                storyCurrentTranslate = -storyIndex * storyCardWidth;
                storyTrack.style.transition = 'transform 0.45s cubic-bezier(0.23, 1, 0.32, 1)';
                storyTrack.style.transform = 'translateX(' + storyCurrentTranslate + 'px)';
                updateStoryDots();
                updateStoryBlur();
            }

            function updateStoryDots() {
                const dots = storyDots.querySelectorAll('.dot');
                dots.forEach(function(dot, i) {
                    dot.classList.toggle('active', i === storyIndex);
                });
            }

            function updateStoryBlur() {
                storyCards.forEach(function(card, i) {
                    card.classList.toggle('blurred', i !== storyIndex);
                });
            }

            storyTrack.addEventListener('mousedown', storyStartDrag);
            storyTrack.addEventListener('touchstart', storyStartDrag, { passive: true });

            function storyStartDrag(e) {
                storyIsDragging = true;
                storyStartX = e.type === 'touchstart' ? e.touches[0].clientX : e.clientX;
                storyStartTranslate = storyCurrentTranslate;
                storyTrack.style.transition = 'none';
            }

            function storyOnDrag(e) {
                if (!storyIsDragging) return;
                const clientX = e.type === 'touchmove' ? e.touches[0].clientX : e.clientX;
                const diff = clientX - storyStartX;
                storyCurrentTranslate = storyStartTranslate + diff;
                storyTrack.style.transform = 'translateX(' + storyCurrentTranslate + 'px)';
            }

            function storyEndDrag() {
                if (!storyIsDragging) return;
                storyIsDragging = false;
                const diff = storyCurrentTranslate - storyStartTranslate;
                const threshold = storyCardWidth * 0.2;
                if (diff < -threshold) {
                    goToStorySlide(storyIndex + 1);
                } else if (diff > threshold) {
                    goToStorySlide(storyIndex - 1);
                } else {
                    goToStorySlide(storyIndex);
                }
            }

            document.addEventListener('mousemove', storyOnDrag);
            document.addEventListener('touchmove', storyOnDrag, { passive: true });
            document.addEventListener('mouseup', storyEndDrag);
            document.addEventListener('touchend', storyEndDrag);

            // ===== MAP / LOCATION =====
            document.getElementById('map-card').addEventListener('click', function() {
                window.open('https://maps.google.com/?q=The+Garden+Pavilion+Green+Park+New+Delhi', '_blank');
            });

            document.getElementById('get-directions').addEventListener('click', function() {
                window.open('https://maps.google.com/?q=The+Garden+Pavilion+Green+Park+New+Delhi', '_blank');
            });

            document.getElementById('copy-address').addEventListener('click', function() {
                const address = 'The Garden Pavilion, Green Park, New Delhi 110016';
                if (navigator.clipboard && navigator.clipboard.writeText) {
                    navigator.clipboard.writeText(address).then(function() {
                        const btn = document.getElementById('copy-address');
                        const original = btn.textContent;
                        btn.textContent = 'Copied!';
                        setTimeout(function() {
                            btn.textContent = original;
                        }, 2000);
                    }).catch(function() {
                        fallbackCopy(address);
                    });
                } else {
                    fallbackCopy(address);
                }
            });

            function fallbackCopy(text) {
                const textarea = document.createElement('textarea');
                textarea.value = text;
                textarea.style.position = 'fixed';
                textarea.style.opacity = '0';
                document.body.appendChild(textarea);
                textarea.select();
                try {
                    document.execCommand('copy');
                    const btn = document.getElementById('copy-address');
                    const original = btn.textContent;
                    btn.textContent = 'Copied!';
                    setTimeout(function() {
                        btn.textContent = original;
                    }, 2000);
                } catch (e) {
                    // silent
                }
                document.body.removeChild(textarea);
            }

            // ===== INIT =====
            window.addEventListener('load', function() {
                setTimeout(function() {
                    initParty();
                    initStory();
                }, 2000);
            });

            window.addEventListener('resize', function() {
                const card = partyCards[0];
                if (card) {
                    const style = getComputedStyle(card);
                    partyCardWidth = card.offsetWidth + parseInt(style.marginRight || 0) + 16;
                    partyCurrentTranslate = -partyIndex * partyCardWidth;
                    partyTrack.style.transform = 'translateX(' + partyCurrentTranslate + 'px)';
                }
                const sCard = storyCards[0];
                if (sCard) {
                    const sStyle = getComputedStyle(sCard);
                    storyCardWidth = sCard.offsetWidth + parseInt(sStyle.marginRight || 0) + 16;
                    storyCurrentTranslate = -storyIndex * storyCardWidth;
                    storyTrack.style.transform = 'translateX(' + storyCurrentTranslate + 'px)';
                }
            });

        })();