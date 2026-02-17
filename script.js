/* script.js */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Navigation Active State (ScrollSpy)
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.island-nav a');

    window.addEventListener('scroll', () => {
        let current = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= (sectionTop - 300)) { // 300px offset for triggering
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    });

    // 2. Typing Effect (Hero Terminal)
    const consoleElement = document.getElementById('typing-console');
    if (consoleElement) {
        const commands = [
            { text: "ssh user@nidal.dev", type: "cmd" },
            { text: "Authenticating...", type: "output" },
            { text: "Access Granted.", type: "output success" },
            { text: "load_profile --full", type: "cmd" },
            { text: "Loading Data Engineer Modules...", type: "output" },
            { text: "Loading AI Architecture...", type: "output" },
            { text: "System Ready.", type: "output success" }
        ];

        let lineIndex = 0;
        let charIndex = 0;
        let currentLine = null;

        function typeWriter() {
            if (lineIndex < commands.length) {
                if (charIndex === 0) {
                    currentLine = document.createElement('div');
                    currentLine.className = 'line';

                    // Add Prompt
                    if (commands[lineIndex].type === 'cmd') {
                        const prompt = document.createElement('span');
                        prompt.className = 'prompt';
                        prompt.innerText = '$ ';
                        currentLine.appendChild(prompt);
                    } else {
                        const prompt = document.createElement('span');
                        prompt.className = 'prompt-out';
                        prompt.innerText = '> ';
                        currentLine.appendChild(prompt);
                    }

                    consoleElement.appendChild(currentLine);
                }

                // Type character
                const text = commands[lineIndex].text;
                if (charIndex < text.length) {
                    const charSpan = document.createElement('span');
                    charSpan.innerText = text.charAt(charIndex);
                    charSpan.className = commands[lineIndex].type === 'output success' ? 'success-text' :
                        commands[lineIndex].type === 'cmd' ? 'cmd-text' : '';
                    currentLine.appendChild(charSpan);
                    charIndex++;
                    setTimeout(typeWriter, Math.random() * 50 + 30); // Random typing speed
                } else {
                    // Line Finished
                    lineIndex++;
                    charIndex = 0;
                    setTimeout(typeWriter, 500); // Pause between lines
                }
            } else {
                // Loop or blinking cursor at end
                const cursor = document.createElement('span');
                cursor.className = 'cursor blink';
                cursor.innerText = '_';
                consoleElement.appendChild(cursor);
            }
        }

        typeWriter();
    }

    // 3. Smooth Anchor Scrolling
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // 4. Scroll Reveal Animations
    const revealElements = document.querySelectorAll('.glass-panel, h2, .project-row, .stack-category');

    // Add initial class
    revealElements.forEach(el => el.classList.add('reveal'));

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, { threshold: 0.1 });

    revealElements.forEach(el => revealObserver.observe(el));

    // 5. Cursor Spotlight Effect
    document.addEventListener('mousemove', (e) => {
        const x = e.clientX;
        const y = e.clientY;
        document.body.style.setProperty('--mouse-x', `${x}px`);
        document.body.style.setProperty('--mouse-y', `${y}px`);
    });
});
