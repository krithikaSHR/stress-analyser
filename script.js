// script.js

function startQuestionnaire() {
    document.querySelector(".container").classList.add("hidden");
    document.getElementById("work-type-selection").classList.remove("hidden");
  }
  
  function logout() {
    alert("Logging out...");
    window.location.href = "index.html"; // or your login page
  }
  
  function loadQuestions(workType) {
    document.getElementById("work-type-selection").classList.add("hidden");
    document.getElementById("questionnaire").classList.remove("hidden");
  
    const questions = [
      "How often do you feel overwhelmed with your work tasks?",
      "Do you find it difficult to balance work and personal life?",
      "How frequently do you feel anxious or stressed while working?",
      "How often do you feel isolated during work?",
      "Do you experience difficulty concentrating on tasks?",
      "Do you find your workload unmanageable?",
      "How often do you feel tired or fatigued at work?",
      "Do you feel valued and appreciated by your employer?",
      "Do you take regular breaks while working?",
      "How often do you work beyond your official hours?",
      "Do you feel motivated to complete your tasks each day?",
      "How often do you procrastinate or delay tasks?",
      "Do you feel supported by your manager or supervisor?",
      "Do you experience physical symptoms of stress (like headaches)?",
      "How frequently do you communicate with your team?",
      "Do you feel pressure to always be available online?",
      "How often do you skip meals during work?",
      "Do you have time for hobbies or personal interests?",
      "How often do you feel burned out?",
      "Do you find time to exercise or stay physically active?"
    ];
  
    const options = [
      { text: "Never", value: 0 },
      { text: "Rarely", value: 1 },
      { text: "Sometimes", value: 2 },
      { text: "Often", value: 3 }
    ];
  
    const container = document.getElementById("questions-container");
    container.innerHTML = "";
  
    questions.forEach((question, index) => {
      const div = document.createElement("div");
      div.className = "question-block";
      div.innerHTML = `
        <label>${index + 1}. ${question}</label><br/>
        <select name="q${index + 1}" required>
          ${options.map(opt => `<option value="${opt.value}">${opt.text}</option>`).join("")}
        </select>
      `;
      container.appendChild(div);
    });
  
    document.getElementById("questionnaire-form").addEventListener("submit", function (e) {
      e.preventDefault();
  
      const formData = new FormData(this);
      let totalScore = 0;
      for (let value of formData.values()) {
        totalScore += parseInt(value);
      }
  
      let stressLevel = '';
      if (totalScore <= 20) {
        stressLevel = 'Low Stress';
      } else if (totalScore <= 40) {
        stressLevel = 'Moderate Stress';
      } else {
        stressLevel = 'High Stress';
      }
  
      alert(`Your total score is ${totalScore}. You are experiencing ${stressLevel}.`);
      // Optionally redirect or reset
    });
  }
  