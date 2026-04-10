import "../style/index.css";

/**
 * EDIT ONLY INSIDE THIS RENDER FUNCTION
 */
function render(variables = {}) {
  console.log("These are the current variables: ", variables); // print on the console

  // 1. Lógica para la portada (Cover)
  let cover = `<div class="cover"><img src="${variables.background}" /></div>`;
  if (variables.includeCover == false) cover = "<div class='cover'></div>";

  // 2. Lógica para los nombres (Si es null, sale tu nombre)
  let name = variables.name === null ? "Alberto" : variables.name;
  let lastName = variables.lastName === null ? "Oliveira" : variables.lastName;

  // 3. Lógica para el Rol
  let role = variables.role === null ? "Full Stack Developer" : variables.role;

  // 4. Lógica para la Ubicación
  let city = variables.city === null ? "Laoag" : variables.city;
  let country = variables.country === null ? "Philippines" : variables.country;

  // 5. Lógica para las Redes Sociales (Usernames)
  let twitter =
    variables.twitter === null ? "4geeksacademy" : variables.twitter;
  let github = variables.github === null ? "4geeksacademy" : variables.github;
  let linkedin =
    variables.linkedin === null ? "school/4geeksacademy" : variables.linkedin;
  let instagram =
    variables.instagram === null ? "4geeksacademy" : variables.instagram;

  // reset the website body with the new html output
  document.querySelector("#widget_content").innerHTML = `<div class="widget">
            ${cover}
          <img src="${variables.avatarURL}" class="photo" />
          <h1>${name} ${lastName}</h1>
          <h2>${role}</h2>
          <h3>${city}, ${country}</h3>
          <ul class="${variables.socialMediaPosition}">
            <li><a href="https://twitter.com/${twitter}"><i class="fab fa-twitter"></i></a></li>
            <li><a href="https://github.com/${github}"><i class="fab fa-github"></i></a></li>
            <li><a href="https://linkedin.com/in/${linkedin}"><i class="fab fa-linkedin"></i></a></li>
            <li><a href="https://instagram.com/${instagram}"><i class="fab fa-instagram"></i></a></li>
          </ul>
        </div>
    `;
}

/**
 * Don't change any of the lines below, here is where we do the logic for the dropdowns
 */
window.onload = function() {
  window.variables = {
    includeCover: true,
    background: "https://images.unsplash.com/photo-1511974035430-5de47d3b95da",
    avatarURL: "https://randomuser.me/api/portraits/men/42.jpg", // He cambiado a un avatar masculino
    socialMediaPosition: "position-right",
    twitter: null,
    github: null,
    linkedin: null,
    instagram: null,
    name: null,
    lastName: null,
    role: null,
    country: null,
    city: null
  };
  render(window.variables); // render the card for the first time

  document.querySelectorAll(".picker").forEach(function(elm) {
    elm.addEventListener("change", function(e) {
      const attribute = e.target.getAttribute("for");
      let values = {};
      values[attribute] =
        this.value == "" || this.value == "null"
          ? null
          : this.value == "true"
          ? true
          : this.value == "false"
          ? false
          : this.value;
      render(Object.assign(window.variables, values));
    });
  });
};
