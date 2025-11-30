document.addEventListener("DOMContentLoaded", () => {
    // Load Components
    loadComponent('header-container', 'components/header.html');
    loadComponent('footer-container', 'components/footer.html');

    // Load Data
    loadSkills();
    loadProjects();
    loadTools();

    // Init Libs
    AOS.init({ duration: 1000, once: true });
    initParticles();
});

function loadComponent(id, file) {
    fetch(file).then(res => res.text()).then(data => document.getElementById(id).innerHTML = data);
}

function loadSkills() {
    fetch('data/skills.json').then(res => res.json()).then(data => {
        const container = document.getElementById('skills-container');
        data.forEach(skill => {
            container.innerHTML += `<div class="skill-badge"><i class="${skill.icon} text-[#FFD700]"></i> ${skill.name}</div>`;
        });
    });
}

function loadProjects() {
    fetch('data/projects.json').then(res => res.json()).then(data => {
        const container = document.getElementById('projects-container');
        data.forEach(p => {
            let tags = p.tech.map(t => `<span>${t}</span>`).join(' ');
            container.innerHTML += `
            <div class="bg-[#0a0a0a] p-8 rounded shadow-xl border border-[#222] hover:border-[#FFD700] transition duration-300">
                <div class="flex justify-between mb-4"><i class="fa-regular fa-folder text-2xl text-[#FFD700]"></i></div>
                <h3 class="text-xl font-bold text-white mb-2">${p.title}</h3>
                <p class="text-sm text-gray-400 mb-4">${p.desc}</p>
                <div class="text-xs font-mono text-[#FFD700] gap-2 flex">${tags}</div>
            </div>`;
        });
    });
}

function loadTools() {
    fetch('data/tools.json').then(res => res.json()).then(data => {
        const container = document.getElementById('tools-container');
        data.forEach(t => {
            container.innerHTML += `
            <div class="bg-[#0a0a0a] p-6 rounded border border-[#222] hover:border-[#FFD700] transition group">
                <div class="flex items-center gap-3 mb-3"><i class="${t.icon} text-2xl text-[#FFD700]"></i><h3 class="text-white font-bold text-lg">${t.name}</h3></div>
                <p class="text-sm text-gray-400 mb-4">${t.desc}</p>
                <a href="${t.link}" class="text-[#FFD700] text-sm hover:underline font-mono">Try it out &rarr;</a>
            </div>`;
        });
    });
}

function initParticles() {
    particlesJS("particles-js", {
        "particles": { "number": { "value": 70 }, "color": { "value": "#FFD700" }, "shape": { "type": "circle" }, "opacity": { "value": 0.5 }, "size": { "value": 3 }, "line_linked": { "enable": true, "distance": 150, "color": "#FFD700", "opacity": 0.3 }, "move": { "enable": true, "speed": 2 } },
        "interactivity": { "detect_on": "canvas", "events": { "onhover": { "enable": true, "mode": "grab" }, "onclick": { "enable": true, "mode": "repulse" } }, "modes": { "grab": { "distance": 250 }, "repulse": { "distance": 200 } } },
        "retina_detect": true
    });
}