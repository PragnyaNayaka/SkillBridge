

console.log("Welcome to SkillBridge!");

document.addEventListener("DOMContentLoaded", function() {

    // 1. Explore Students button
    let button = document.getElementById("exploreBtn");

    button.addEventListener("click", function() {

        document.getElementById("students").scrollIntoView({
            behavior: "smooth"
        });

    });


    // 2. Access HTML elements
    let searchInput = document.getElementById("searchInput");

    let students = document.querySelectorAll(".student-card");

    let noResult = document.getElementById("noResult");

    let skillFilter = document.getElementById("skillFilter");


    // 3. Create filtering function
    function filterStudents() {

        let searchText = searchInput.value.toLowerCase();

        let selectedSkill = skillFilter.value.toLowerCase();

        let found = false;

        // Check every student card
        students.forEach(function(student) {

            let studentDetails = student.textContent.toLowerCase();

            let matchesSearch = studentDetails.includes(searchText);

            let matchesSkill = selectedSkill === "" ||
                               studentDetails.includes(selectedSkill);

            // Check both conditions
            if (matchesSearch && matchesSkill) {

                found = true;

                student.style.display = "";

            }
            else {

                student.style.display = "none";

            }

        });


        // Show or hide no-result message
        if (found) {

            noResult.style.display = "none";

        }
        else {

            noResult.style.display = "block";

        }

    }


    // 4. Search bar event
    searchInput.addEventListener("input", filterStudents);


    // 5. Skill dropdown event
    skillFilter.addEventListener("change", filterStudents);

});
