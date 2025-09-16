document.addEventListener('DOMContentLoaded', function() {
    // Initialize particles.js background effect
    particlesJS('particles-js', {
        particles: {
            number: {
                value: 80,
                density: {
                    enable: true,
                    value_area: 800
                }
            },
            color: {
                value: '#ffffff'
            },
            shape: {
                type: 'circle',
                stroke: {
                    width: 0,
                    color: '#fff'
                }
            },
            opacity: {
                value: 0.5,
                random: true,
                anim: {
                    enable: true,
                    speed: 1,
                    opacity_min: 0.1
                }
            },
            size: {
                value: 3,
                random: true,
                anim: {
                    enable: false
                }
            },
            move: {
                enable: true,
                speed: 1,
                direction: 'none',
                random: false,
                straight: false,
                out_mode: 'out'
            }
        },
        interactivity: {
            detect_on: 'window',
            events: {
                onhover: {
                    enable: true,
                    mode: 'repulse'
                },
                onclick: {
                    enable: true,
                    mode: 'push'
                }
            }
        },
        retina_detect: true
    });

    // Hanapin yung enter button
    const enterBtn = document.querySelector('.enter');
    if (enterBtn) {
        // Redirect on click
        enterBtn.addEventListener('click', function () {
            window.location.href = 'next-page.html';  // Palitan ito ng pangalan ng page mo
        });

        // Support sa keyboard (Enter / Space)
        enterBtn.addEventListener('keydown', function (e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.click();
            }
        });
    } else {
        console.error('.enter element not found');
    }
});
