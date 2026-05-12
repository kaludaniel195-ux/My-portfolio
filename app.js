document.querySelector(".year").innerHTML = new Date().getFullYear()
const call_action = document.querySelector(".call-action")
const menu_btn = document.querySelector(".menu-btn")
menu_btn.addEventListener('click', show_navbar)
call_action.addEventListener('click', show_navbar)


function show_navbar(){
       document.querySelector("nav").classList.toggle("show-nav")
       menu_btn.classList.toggle("change-bg")
}




const skill_cards = document.querySelector(".skills-card")
const project_card = document.querySelector(".projects")

skill_card.forEach(function(card){
    let skill_card = ` <div>
                    <img src="${card.image}" alt="">
                        <b>${card.name}</b>
                </div>`

            skill_cards.innerHTML += skill_card
})

projects_cards_daniel.forEach(function(my_project){
    let all_cards = ` <div class="project-card">
              <div class="card-image">
                <img src="${my_project.image}" alt="">
              </div>
              <div class="card-body">
                <h3>${my_project.name}</h3>
                <p>${my_project.description}</p>
                <a href="${my_project.link}" class="btn">View Project</a>
              </div>
            </div>`

            project_card.innerHTML += all_cards
})
