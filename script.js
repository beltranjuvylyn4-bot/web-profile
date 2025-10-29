// Fetch data from JSON
fetch('data.json')
  .then(res => res.json())
  .then(data => {
    // ===================== HERO =====================
    document.getElementById('hero-name').textContent = data.name;
    document.getElementById('hero-desc').textContent = data.hero.description;
    document.getElementById('hero-cta').textContent = data.hero.cta;
    document.getElementById('hero-image').src = data.hero.image;

    // ===================== WORK =====================
    const workGrid = document.getElementById('work-grid');
    data.work.forEach(item => {
      const card = document.createElement('article');
      card.classList.add('work-card');
      card.innerHTML = `
        <img src="${item.image}" alt="${item.title}">
        <h3>${item.title}</h3>
        <p>${item.description}</p>
      `;
      workGrid.appendChild(card);
    });

    // ===================== EXPERIENCE =====================
    const timeline = document.getElementById('timeline');
    data.experience.forEach(item => {
      const entry = document.createElement('div');
      entry.classList.add('timeline-item');
      entry.innerHTML = `
        <div class="dot"></div>
        <div class="content">
          <h3>${item.year}</h3>
          <p>${item.description}</p>
        </div>
      `;
      timeline.appendChild(entry);
    });


    // ===================== SKILLS =====================
    const skillsSection = document.createElement('section');
    skillsSection.classList.add('section');
    skillsSection.id = 'skills';
    skillsSection.innerHTML = `<h2>🛠️ Skills & Tools</h2><div class="skills-container" id="skills-container"></div>`;
    document.body.insertBefore(skillsSection, document.getElementById('work'));

    const skillsContainer = document.getElementById('skills-container');
    data.skills.forEach(skill => {
      const skillEl = document.createElement('div');
      skillEl.classList.add('skill');
      skillEl.innerHTML = `
        <h4>${skill.name}</h4>
        <div class="progress-bar" style="--width: ${skill.level};"></div>
      `;
      skillsContainer.appendChild(skillEl);
    });

    // Animate skill progress bars on intersection
    const skillObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if(entry.isIntersecting){
        const bar = entry.target.querySelector('.progress-bar::after') || entry.target.querySelector('.progress-bar');
        const width = bar.style.getPropertyValue('--width');
        bar.style.width = width; // Animate the bar width
        entry.target.classList.add('show');
        }
    });
    }, { threshold: 0.2 });

    document.querySelectorAll('.skill').forEach(el => skillObserver.observe(el));


    // Hobbies Section
    const hobbiesGrid = document.getElementById("hobbies-grid");

    data.hobbies.forEach(hobby => {
    const hobbyCard = document.createElement("div");
    hobbyCard.classList.add("hobby-card");
    hobbyCard.textContent = `🎯 ${hobby}`;
    hobbiesGrid.appendChild(hobbyCard);
    });


    // ===================== EDUCATION =====================
    const eduSection = document.createElement('section');
    eduSection.classList.add('section');
    eduSection.id = 'education';
    eduSection.innerHTML = `<h2>🎓 Education</h2><div class="education-cards"></div>`;
    document.body.insertBefore(eduSection, document.getElementById('contact'));

    const eduContainer = eduSection.querySelector('.education-cards');
    data.education.forEach(edu => {
      const eduCard = document.createElement('article');
      eduCard.classList.add('edu-card');
      eduCard.innerHTML = `<h3>${edu.level}</h3><p>${edu.description}</p>`;
      eduContainer.appendChild(eduCard);
    });

    // ===================== SOCIAL LINKS =====================
    // ===================== SOCIAL LINKS =====================
    const socialSection = document.createElement('div');
    socialSection.classList.add('social-links');

    // GitHub
    const github = document.createElement('a');
    github.href = "https://github.com/beltranjuvylyn4-bot";
    github.target = "_blank";
    github.textContent = "🐙 GitHub";
    socialSection.appendChild(github);

    // Facebook
    const facebook = document.createElement('a');
    facebook.href = "https://www.facebook.com/juvylyn.beltran.50";
    facebook.target = "_blank";
    facebook.textContent = "📘 Facebook";
    socialSection.appendChild(facebook);

    // Phone number (clickable)
    const phone = document.createElement('a');
    phone.href = "tel:+639757687140";
    phone.textContent = "📞 09757687140";
    socialSection.appendChild(phone);

    // Append to hero-right section below the CTA
    document.querySelector('.hero-right').appendChild(socialSection);



    // ===================== ANIMATIONS =====================
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if(entry.isIntersecting){
          entry.target.classList.add('show');
        }
      });
    }, { threshold: 0.2 });

    document.querySelectorAll('.section, .work-card, .timeline-item, .skill, .edu-card, #hobbies-list li').forEach(el => {
      observer.observe(el);
    });

  })
  .catch(err => console.error('Error fetching data:', err));

  
