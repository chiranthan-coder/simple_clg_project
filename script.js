document.getElementById('resumeForm').addEventListener('submit', function (e) {
  e.preventDefault();

  const name = document.getElementById('name').value;
  const email = document.getElementById('email').value;
  const phone = document.getElementById('phone').value;
  const dob = document.getElementById('dob').value;
  const address = document.getElementById('address').value;
  const nationality = document.getElementById('nationality').value;
  const linkedin = document.getElementById('linkedin').value;
  const hobbies = document.getElementById('hobbies').value;
  const languages = document.getElementById('languages').value;
  const experience = document.getElementById('experience').value;
  const skills = document.getElementById('skills').value;
  const declaration = document.getElementById('declaration').value;
  const career = document.getElementById('career').value;

  const edu1 = document.getElementById('edu1').value;
  const board1 = document.getElementById('board1').value;
  const year1 = document.getElementById('year1').value;
  const edu2 = document.getElementById('edu2').value;
  const board2 = document.getElementById('board2').value;
  const year2 = document.getElementById('year2').value;
  const edu3 = document.getElementById('edu3').value;
  const board3 = document.getElementById('board3').value;
  const year3 = document.getElementById('year3').value;

  const photoInput = document.getElementById('photo');
  const reader = new FileReader();

  reader.onload = function (event) {
    const imageDataURL = event.target.result;

    const resumeHTML = `
    <div class="resume-output">
      <div class="left">
        <img src="${imageDataURL}">
        <h2><b>${name}</b></h2>
        <p><b><u>Email</u></b>: ${email}</p>
        <p><b><u>Phone</u></b>: ${phone}</p>
        <p><b><u>D.O.B</u></b>: ${dob}</p>
        <p><b><u>Address</u></b>: ${address}</p>
        <p><b><u>Nationality</u></b>: ${nationality}</p>
        <p><b><u>Linkedin</u></b>: <a href="${linkedin}" target="_blank" style="color: #fff;">${linkedin}</a></p>
        <h3><b><u>Skills</u></b></h3>
        <ul style="list-style: none; padding: 0; text-align: left;">
        ${skills.split('\n').map(skill => `<li>• ${skill}</li>`).join('')}</ul>
        <h3><b><u>Languages</u></b></h3>
        <ul style="list-style: none; padding: 0; text-align: left;">
        ${languages.split('\n').map(lang => `<li>• ${lang}</li>`).join('')}</ul>
        <h3><b><u>Hobbies</u></b></h3>
        <ul style="list-style: none; padding: 0; text-align: left;">
        ${hobbies.split('\n').map(hobby => `<li>• ${hobby}</li>`).join('')}</ul>
      </div>
      <div class="right">
        <h3>Career Objective</h3><p>${career}</p>
        <h3>Work Experience</h3><p>${experience}</p>
        <h3>Education</h3>
        <p><strong>${edu3}</strong><br>${board3} - ${year3}</p>
        <p><strong>${edu2}</strong><br>${board2} - ${year2}</p>
        <p><strong>${edu1}</strong><br>${board1} - ${year1}</p>
        <h3>Declaration</h3><p>${declaration}</p>
        <p>Date: ${new Date().toLocaleDateString()}</p>
      </div>
    </div>`;

    const output = document.getElementById('output');
    output.innerHTML = resumeHTML;
    output.style.display = 'block';
    document.getElementById('downloadBtn').style.display = 'block';

    document.getElementById('downloadBtn').onclick = () => {
      html2canvas(output.querySelector(".resume-output")).then(canvas => {
        const imgData = canvas.toDataURL('image/png');
        const pdf = new jspdf.jsPDF('p', 'pt', 'a4');
        const imgProps = pdf.getImageProperties(imgData);
        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
        pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
        pdf.save(`${name}_Resume.pdf`);
      });
    };
  };

  if (photoInput.files.length > 0) {
    reader.readAsDataURL(photoInput.files[0]);
  } else {
    alert("Please upload a photo.");
  }
});