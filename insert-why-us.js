
const fs = require('fs');
let html = fs.readFileSync('index.html', 'utf8');
const whyUsSnippet = fs.readFileSync('why-us-snippet.html', 'utf8');

// 1. Insert why-us section
html = html.replace('</section>\n\n    <!-- SVG Clip Path & Mask Definitions -->', '</section>\n\n    <!-- Why Us Section -->\n    ' + whyUsSnippet + '\n\n    <!-- SVG Clip Path & Mask Definitions -->');

// 2. Insert CSS
const cssToInsert = \
        /* ANIMATION UTILITIES */
        .fade-in-up {
            opacity: 0;
            transform: translateY(30px);
            transition: opacity 0.8s ease, transform 0.8s ease;
        }
        .fade-in-up.in-view {
            opacity: 1;
            transform: translateY(0);
        }
        
        /* WHY US SPECIFIC STYLES */
        .why-card {
            background: rgba(255, 255, 255, 0.02);
            transition: background 0.3s ease;
        }
        .why-card:hover {
            background: rgba(255, 255, 255, 0.05);
        }
\;
html = html.replace('        /* PORTFOLIO SCROLL SECTION */', cssToInsert + '\n        /* PORTFOLIO SCROLL SECTION */');

// 3. Insert JS
const jsToInsert = \
        // Intersection Observer for Animations
        const fadeObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('in-view');
                }
            });
        }, { threshold: 0.1 });
        document.querySelectorAll('.fade-in-up').forEach(el => fadeObserver.observe(el));
\;
html = html.replace('    </script>\n</body>', jsToInsert + '\n    </script>\n</body>');

fs.writeFileSync('index.html', html);
console.log('Insertion completed.');

