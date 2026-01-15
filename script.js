
//student

//GET

let student = document.getElementById('student');

let studentData = async ()=>{
    let res = await fetch(`https://placementstracker-4.onrender.com/api/students`);
    let data = await res.json();
    // console.log(data);
    showStudent(data)
}

let showStudent = (data)=>{
    console.log(data);
    data.map((obj) => {
        let main = document.createElement('main');
        main.setAttribute('class', 'mainTag');
        main.innerHTML = 
        `<img src="${obj.personal_info.profile_image}" alt="Profile Image">
        <h1>${obj.personal_info.full_name}</h1>
        <p>Student ID: ${obj.student_id}</p>
        <p>DOB: ${obj.personal_info.date_of_birth}</p>
        <p>Gender: ${obj.personal_info.gender} </p>
        <h2>Academic Info:</h2>
        <p>Department: ${obj.academic_info.department} </p>
        <p>Degree: ${obj.academic_info.degree} </p>
        <p>Yop: ${obj.academic_info.graduation_year} </p>
        <h2>Skills:</h2>
        <p>Programming: ${obj.skills.programming} </p>
        <p>Databases: ${obj.skills.databases} </p>
        <p>Tools: ${obj.skills.tools} </p>
        `;

        student.append(main);
    });

}

// POST new student
let addStudent = async () => {
    let full_name = document.getElementById('fullName').value.trim();
    let student_id = document.getElementById('studentId').value.trim();
    let dob = document.getElementById('dob').value.trim();
    let gender = document.getElementById('gender').value.trim();
    let department = document.getElementById('department').value.trim();
    let degree = document.getElementById('degree').value.trim();
    let graduation_year = parseInt(document.getElementById('graduationYear').value.trim());
    let programming = document.getElementById('programming').value.trim().split(',').map(s => s.trim());
    let databases = document.getElementById('databases').value.trim().split(',').map(s => s.trim());
    let tools = document.getElementById('tools').value.trim().split(',').map(s => s.trim());
    let profile_image = document.getElementById('profileImage').value.trim();

    if (!full_name || !student_id) {
        alert("Please enter at least Full Name and Student ID");
        return;
    }

    let studentObj = {
        student_id,
        personal_info: {
            full_name,
            date_of_birth: dob || "Not Available",
            gender: gender || "Not Available",
            profile_image: profile_image || ""
        },
        academic_info: {
            department: department || "Not Available",
            degree: degree || "Not Available",
            graduation_year: graduation_year || 0
        },
        skills: {
            programming: programming.length ? programming : ["Not Available"],
            databases: databases.length ? databases : ["Not Available"],
            tools: tools.length ? tools : ["Not Available"]
        }
    };

    try {
        let res = await fetch("https://placementstracker-4.onrender.com/api/students", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(studentObj)
        });

        if (!res.ok) {
            let text = await res.text();
            console.error("POST Error:", text);
            alert("Failed to add student. Check console.");
            return;
        }

        let data = await res.json();
        console.log("POST SUCCESS:", data);

        // Clear form
        document.getElementById('fullName').value = "";
        document.getElementById('studentId').value = "";
        document.getElementById('dob').value = "";
        document.getElementById('gender').value = "";
        document.getElementById('department').value = "";
        document.getElementById('degree').value = "";
        document.getElementById('graduationYear').value = "";
        document.getElementById('programming').value = "";
        document.getElementById('databases').value = "";
        document.getElementById('tools').value = "";
        document.getElementById('profileImage').value = "";

        // Refresh student list
        studentData();

    } catch (err) {
        console.error("Network Error:", err);
    }
};

//GET BY student id

let singleStudentDiv = document.getElementById('singleStudent');

let getStudentById = async () => {
    let studentId = document.getElementById('studentIdInput').value.trim();
    if (!studentId) {
        alert("Please enter a Student ID");
        return;
    }

    try {
        let res = await fetch(`https://placementstracker-4.onrender.com/api/students/${studentId}`);

        if (!res.ok) {
            let text = await res.text();
            console.error("Error fetching student:", text);
            alert("Student not found or server error");
            return;
        }

        let obj = await res.json();
        displaySingleStudent(obj);

    } catch (err) {
        console.error("Network Error:", err);
    }
};

let displaySingleStudent = (obj) => {

    let main = document.createElement('main');
    main.setAttribute('class', 'mainTag');
    main.innerHTML = `
        <img src="${obj.personal_info.profile_image}" alt="Profile Image">
        <h1>${obj.personal_info.full_name}</h1>
        <p>Student ID: ${obj.student_id}</p>
        <p>DOB: ${obj.personal_info.date_of_birth}</p>
        <p>Gender: ${obj.personal_info.gender}</p>
        <h2>Academic Info:</h2>
        <p>Department: ${obj.academic_info.department}</p>
        <p>Degree: ${obj.academic_info.degree}</p>
        <p>YOP: ${obj.academic_info.graduation_year}</p>
        <h2>Skills:</h2>
        <p>Programming: ${obj.skills.programming.join(', ')}</p>
        <p>Databases: ${obj.skills.databases.join(', ')}</p>
        <p>Tools: ${obj.skills.tools.join(', ')}</p>
    `;

    singleStudentDiv.append(main);
};

//DELETE by student id

let deleteStudentById = async () => {
    let studentId = document.getElementById('deleteStudentId').value.trim();
    if (!studentId) {
        alert("Please enter a Student ID");
        return;
    }

    try {
        let res = await fetch(`https://placementstracker-4.onrender.com/api/students/${studentId}`, {
            method: "DELETE"
        });

        if (!res.ok) {
            let text = await res.text();
            console.error("Error deleting student:", text);
            alert("Failed to delete student. Check console.");
            return;
        }

        let data = await res.json();
        console.log("DELETE SUCCESS:", data);
        alert(`Student with ID ${studentId} deleted successfully.`);

        // Refresh student list
        studentData();

        // Clear input
        document.getElementById('deleteStudentId').value = "";

    } catch (err) {
        console.error("Network Error:", err);
    }
};

//PUT by studenet id (UPDATE)

let updateStudentById = async () => {
    let studentId = document.getElementById('updateStudentId').value.trim();
    if (!studentId) {
        alert("Please enter a Student ID");
        return;
    }

    let full_name = document.getElementById('updateFullName').value.trim();
    let dob = document.getElementById('updateDob').value.trim();
    let gender = document.getElementById('updateGender').value.trim();
    let department = document.getElementById('updateDepartment').value.trim();
    let degree = document.getElementById('updateDegree').value.trim();
    let graduation_year = parseInt(document.getElementById('updateGraduationYear').value.trim());
    let programming = document.getElementById('updateProgramming').value.trim().split(',').map(s => s.trim());
    let databases = document.getElementById('updateDatabases').value.trim().split(',').map(s => s.trim());
    let tools = document.getElementById('updateTools').value.trim().split(',').map(s => s.trim());
    let profile_image = document.getElementById('updateProfileImage').value.trim();

    // Build update object
    let updatedStudent = {
        personal_info: {},
        academic_info: {},
        skills: {}
    };

    if (full_name) updatedStudent.personal_info.full_name = full_name;
    if (dob) updatedStudent.personal_info.date_of_birth = dob;
    if (gender) updatedStudent.personal_info.gender = gender;
    if (profile_image) updatedStudent.personal_info.profile_image = profile_image;

    if (department) updatedStudent.academic_info.department = department;
    if (degree) updatedStudent.academic_info.degree = degree;
    if (!isNaN(graduation_year)) updatedStudent.academic_info.graduation_year = graduation_year;

    if (programming.length && programming[0] !== "") updatedStudent.skills.programming = programming;
    if (databases.length && databases[0] !== "") updatedStudent.skills.databases = databases;
    if (tools.length && tools[0] !== "") updatedStudent.skills.tools = tools;

    try {
        let res = await fetch(`https://placementstracker-4.onrender.com/api/students/${studentId}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(updatedStudent)
        });

        if (!res.ok) {
            let text = await res.text();
            console.error("UPDATE Error:", text);
            alert("Failed to update student. Check console.");
            return;
        }

        let data = await res.json();
        console.log("UPDATE SUCCESS:", data);
        alert(`Student with ID ${studentId} updated successfully.`);

        // Refresh student list
        studentData();

        // Clear inputs
        document.getElementById('updateStudentId').value = "";
        document.getElementById('updateFullName').value = "";
        document.getElementById('updateDob').value = "";
        document.getElementById('updateGender').value = "";
        document.getElementById('updateDepartment').value = "";
        document.getElementById('updateDegree').value = "";
        document.getElementById('updateGraduationYear').value = "";
        document.getElementById('updateProgramming').value = "";
        document.getElementById('updateDatabases').value = "";
        document.getElementById('updateTools').value = "";
        document.getElementById('updateProfileImage').value = "";

    } catch (err) {
        console.error("Network Error:", err);
    }
};

studentData()


//college

//GET

let college = document.getElementById('college');

let collegeData = async () =>{
    let res = await fetch(`https://placementstracker-4.onrender.com/api/colleges`);
    let data = await res.json();

    showCollege(data);
}

let showCollege = (data) =>{
    console.log(data);
    data.map((obj) => {
        let main = document.createElement('main');
        main.setAttribute('class', 'data');
        main.innerHTML = 
        `
        <h3>College Name: ${obj.name || obj.college_name} - ${obj.location?.pincode || 'Not Available'}</h3>
        <h3>College ID: ${obj.college_id}</h3>
        <p>College Type: ${obj.type||'Not Available'}</p>
        <p>Departements: ${obj.departments?.join(', ') || 'Not Available'}</p>
        <p>Total Students: ${obj.total_students || 'Not Available'}</p>
        `;

        college.append(main);

    });
}

// POST new college
let addCollege = async () => {
    let name = document.getElementById('collegeName').value.trim();
    let college_id = document.getElementById('collegeId').value.trim();
    let type = document.getElementById('collegeType').value.trim();
    let city = document.getElementById('collegeCity').value.trim();
    let state = document.getElementById('collegeState').value.trim();
    let country = document.getElementById('collegeCountry').value.trim();
    let pincode = document.getElementById('collegePincode').value.trim();
    let departments = document.getElementById('collegeDepartments').value.trim().split(',').map(dep => dep.trim());
    let total_students = parseInt(document.getElementById('collegeTotal').value.trim());

    if (!name || !college_id) {
        alert("Please enter at least College Name and College ID");
        return;
    }

    let collegeObj = {
        college_id,
        name,
        type: type || "Not Available",
        location: {
            city: city || "Not Available",
            state: state || "Not Available",
            country: country || "Not Available",
            pincode: pincode || "Not Available"
        },
        departments: departments.length ? departments : ["Not Available"],
        total_students: total_students || 0
    };

    try {
        let res = await fetch("https://placementstracker-4.onrender.com/api/colleges", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(collegeObj)
        });

        if (!res.ok) {
            let text = await res.text();
            console.error("POST Error:", text);
            alert("Failed to add college. Check console.");
            return;
        }

        let data = await res.json();
        console.log("POST SUCCESS:", data);

        // Clear form
        document.getElementById('collegeName').value = "";
        document.getElementById('collegeId').value = "";
        document.getElementById('collegeType').value = "";
        document.getElementById('collegeCity').value = "";
        document.getElementById('collegeState').value = "";
        document.getElementById('collegeCountry').value = "";
        document.getElementById('collegePincode').value = "";
        document.getElementById('collegeDepartments').value = "";
        document.getElementById('collegeTotal').value = "";

        // Refresh college list
        collegeData();

    } catch (err) {
        console.error("Network Error:", err);
    }
};


collegeData();

//company

//GET

let company = document.getElementById('company');

let compnayData = async () =>{
    let res = await fetch(`https://placementstracker-4.onrender.com/api/companies`);
    let data = await res.json();

    showCompany(data);
}

let showCompany = (data) =>{
    console.log(data);
    data.map((obj) => {
        let main = document.createElement('main');
        main.setAttribute('class', 'data');
        main.innerHTML = 
        `
        <h3>Company Name: ${obj.name || obj.company_name}</h3>
        <h3>Company ID: ${obj.company_id || obj.companie_id }</h3>
        <p>Industry: ${obj.industry || 'Not Available'}</p>
        `;

        company.append(main);

    });
}

// POST
let addCompany = async () => {
    let name = document.getElementById('companyName').value.trim();
    let id = document.getElementById('companyId').value.trim();
    let industry = document.getElementById('industry').value.trim();

    if (!name || !id) {
        alert("Company Name and Company ID are required");
        return;
    }

    let companyObj = {
        company_id: id,
        name: name,
        industry: industry || "Not Available"
    };

    try {
        let res = await fetch("https://placementstracker-4.onrender.com/api/companies", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(companyObj)
        });

        if (!res.ok) {
            let text = await res.text();
            console.error("POST Error:", text);
            alert("Failed to add company. See console.");
            return;
        }

        let data = await res.json();
        console.log("POST SUCCESS:", data);

        // Clear inputs
        document.getElementById('companyName').value = "";
        document.getElementById('companyId').value = "";
        document.getElementById('industry').value = "";

        // Reload company list
        compnayData();

    } catch (err) {
        console.error("Network Error:", err);
    }
};



compnayData();

//job roles

//GET

let job = document.getElementById('job');

let jobData = async () =>{
    let res = await fetch(`https://placementstracker-4.onrender.com/api/job-roles`);
    let data = await res.json();

    showJobRole(data);
}

let showJobRole = (data) =>{
    console.log(data);
    data.map((obj) => {
        let main = document.createElement('main');
        main.setAttribute('class', 'data');
        main.innerHTML = 
        `
        <h3>Job Role: ${obj.title}</h3>
        <p>Role ID: ${obj.role_id}</p>
        `;

        job.append(main);

    });
}

// POST new job role
let addJobRole = async () => {
    let title = document.getElementById('jobTitle').value.trim();
    let roleId = document.getElementById('jobRoleId').value.trim();

    if (!title || !roleId) {
        alert("Please enter both Job Title and Role ID");
        return;
    }

    let jobObj = {
        role_id: roleId,             // user-entered
        title: title,
    };

    try {
        let res = await fetch("https://placementstracker-4.onrender.com/api/job-roles", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(jobObj)
        });

        if (!res.ok) {
            let text = await res.text();
            console.error("POST Error:", text);
            alert("Failed to add job role. Check console.");
            return;
        }

        let data = await res.json();
        console.log("POST SUCCESS:", data);

        // Clear inputs
        document.getElementById('jobTitle').value = "";
        document.getElementById('jobRoleId').value = "";

        // Refresh list
        jobData();

    } catch (err) {
        console.error("Network Error:", err);
    }
}



jobData();


function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({
    behavior: "smooth"
  });
}

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 120;
    if (scrollY >= sectionTop) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach(link => {
    link.classList.remove("active");
    if (link.getAttribute("href").includes(current)) {
      link.classList.add("active");
    }
  });
});

const goTop = document.getElementById("goTop");

  window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
      goTop.style.display = "flex";
    } else {
      goTop.style.display = "none";
    }
  });

  goTop.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });