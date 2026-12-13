document.addEventListener("DOMContentLoaded", function(){
    let registerForm = document.getElementById("registerForm");

    let studentName = document.getElementById("studentName");

    let college = document.getElementById("college");

    let branch = document.getElementById("branch");

    let year = document.getElementById("year");

    let skills = document.getElementById("skills");

    let interests = document.getElementById("interests");

    let about = document.getElementById("about");

    registerForm.addEventListener("submit",function(event){
        // console.log(registerForm);

    event.preventDefault();
    let nameValue = studentName.value;
    let collegeValue = college.value;
    let branchValue = branch.value;
    let yearValue = year.value;
    let skillsValue = skills.value;
    let interestsValue = interests.value;
    let aboutValue = about.value;
    
    console.log({
        name:nameValue,
        college:collegeValue,
        branch: branchValue,
        year: yearValue,
        skills: skillsValue,
        interests:interestsValue,
        about:aboutValue

    });
   }); 
});

