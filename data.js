  // Testimonials Data
  const testimonials = [
  ];

  // Projects Data
  const projects = [
    {
      img: "images/labalai.png",
      title: "Labalai Resort (Coming Soon)",
      description: "A resort booking system with online payment integration."
    }
  ];

  // Render Testimonials
  const testimonialsContainer = document.getElementById("testimonials-container");
  if (testimonials.length > 0) {
    testimonials.forEach(t => {
      testimonialsContainer.innerHTML += `
        <div class="col-md-4">
          <div class="p-4 shadow rounded bg-white h-100 d-flex flex-column">
            <p class="flex-grow-1">"${t.text}"</p>
            <strong>- ${t.name}</strong>
          </div>
        </div>
      `;
    });
  } else {
    testimonialsContainer.innerHTML = `
      <p class="text-muted">No testimonials yet. Be the first to work with us!</p>
    `;
  }

  // Render Projects
  const projectsContainer = document.getElementById("projects-container");
  if (projects.length > 0) {
    projects.forEach(p => {
      projectsContainer.innerHTML += `
        <div class="col-md-4">
          <div class="card shadow-sm h-100">
            <img src="${p.img}" class="card-img-top" alt="${p.title}">
            <div class="card-body text-center">
              <h5 class="card-title">${p.title}</h5>
              <p class="card-text">${p.description}</p>
            </div>
          </div>
        </div>
      `;
    });
  } else {
    projectsContainer.innerHTML = `
      <p class="text-muted text-center">No projects added yet. Stay tuned!</p>
    `;
  }