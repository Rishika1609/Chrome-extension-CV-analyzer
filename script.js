 /*document.getElementById("analyzeBtn").addEventListener("click", () => {
   const file = document.getElementById("cvFile").files[0];
   const jd = document.getElementById("jdText").value.trim();

  if (!file) return alert("Please upload your CV file.");
   if (!jd) return alert("Please paste the Job Description.");

  document.getElementById("result").innerHTML =
     " File selected: <b>" + file.name + "</b><br/> JD length: " + jd.length;
});*/

function analyze() {
  const cv = document.getElementById("cv").value.toLowerCase();
  const jd = document.getElementById("jd").value.toLowerCase();
  const result = document.getElementById("result");

  if (!cv) {
    result.innerHTML = "Please enter CV";
    return;
  }

  const skillsList = [
    "html", "css", "javascript", "react",
    "node", "python", "java", "sql",
    "communication", "teamwork", "problem solving"
  ];

  let foundSkills = [];
  let missingSkills = [];

  skillsList.forEach(skill => {
    if (cv.includes(skill)) {
      foundSkills.push(skill);
    } else if (jd && jd.includes(skill)) {
      missingSkills.push(skill);
    }
  });

  if (!jd) {
    result.innerHTML = `
      <h3>Summary:</h3>
      <p>Candidate has knowledge in ${foundSkills.join(", ")}.</p>

      <h3>Key Skills:</h3>
      <p>${foundSkills.join(", ")}</p>

      <h3>Suggestions:</h3>
      <ul>
        <li>Add projects with description</li>
        <li>Use numbers (like % or results)</li>
        <li>Improve formatting</li>
      </ul>
    `;
  } else {
    let matchScore = Math.floor(
      (foundSkills.length / (foundSkills.length + missingSkills.length)) * 100
    );

    result.innerHTML = `
      <h3>Match Score: ${matchScore}%</h3>

      <h3>Matched Skills:</h3>
      <p>${foundSkills.join(", ")}</p>

      <h3>Missing Skills:</h3>
      <p>${missingSkills.join(", ")}</p>

      <h3>Suggestions:</h3>
      <ul>
        <li>Add missing skills</li>
        <li>Customize CV for job</li>
        <li>Highlight relevant work</li>
      </ul>
    `;
  }
}
