function searchCourses() {
  let input = document.getElementById("searchInput").value.toLowerCase();
  let cards = document.querySelectorAll(".courses .card");

  let visible = 0;

  cards.forEach((card) => {
    let text = card.textContent.toLowerCase();

    if (text.includes(input)) {
      card.style.display = "block";
      visible++;
    } else {
      card.style.display = "none";
    }
  });

  document.getElementById("noResults").style.display = visible
    ? "none"
    : "block";
}

function searchCareers() {
  let input = document.getElementById("careerSearchInput").value.toLowerCase();
  let cards = document.querySelectorAll(".courses .card");

  let visible = 0;

  cards.forEach((card) => {
    let text = card.textContent.toLowerCase();

    if (text.includes(input)) {
      card.style.display = "block";
      visible++;
    } else {
      card.style.display = "none";
    }
  });

  // optional: no results message
  let noResults = document.getElementById("noResults");

  if (noResults) {
    noResults.style.display = visible ? "none" : "block";
  }
}
function searchUniversities() {
  let input = document.getElementById("uniSearchInput").value.toLowerCase();
  let cards = document.querySelectorAll(".courses .card");

  let visible = 0;

  cards.forEach((card) => {
    let text = card.textContent.toLowerCase();

    if (text.includes(input)) {
      card.style.display = "block";
      visible++;
    } else {
      card.style.display = "none";
    }
  });

  // optional no results
  let noResults = document.getElementById("noResults");

  if (noResults) {
    noResults.style.display = visible ? "none" : "block";
  }
}
