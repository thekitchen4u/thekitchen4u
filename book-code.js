function updateActiveStep(stepNum) {
    for (let i = 1; i <= 5; i++) {
        const step = document.getElementById(`step${i}`);
        if (i <= stepNum) {
            step.classList.add('active');  // filled
        } else {
            step.classList.remove('active'); // empty
        }
    }
}

// Update your clk functions:
function clk1(){
  updateActiveStep(1);
  document.getElementById('cls-f').style.marginLeft = "0px";
  document.getElementById('d6-2-h1').textContent = "Consultation";
  document.getElementById('d6-2-p').textContent = "Measure & discuss your requirements in detail.";
}
function clk2(){
  updateActiveStep(2);
  document.getElementById('cls-f').style.marginLeft = "-800px";
  document.getElementById('d6-2-h1').textContent = "Design & 3D";
  document.getElementById('d6-2-p').textContent = "We prepare layouts and 3D renders to review.";
}
function clk3(){
  updateActiveStep(3);
  document.getElementById('cls-f').style.marginLeft = "-1600px";
  document.getElementById('d6-2-h1').textContent = "Material Selection";
  document.getElementById('d6-2-p').textContent = "Pick finishes, colours and hardware options.";
}
function clk4(){
  updateActiveStep(4);
  document.getElementById('cls-f').style.marginLeft = "-2400px";
  document.getElementById('d6-2-h1').textContent = "Production & Installation";
  document.getElementById('d6-2-p').textContent = "Factory-made modules are delivered and fitted.";
}
function clk5(){
  updateActiveStep(5);
  document.getElementById('cls-f').style.marginLeft = "-3200px";
  document.getElementById('d6-2-h1').textContent = "After-sales";
  document.getElementById('d6-2-p').textContent = "Warranty, support and future service visits.";
}

// Automatic slider
const steps = [clk1, clk2, clk3, clk4, clk5];
let currentStep = 0;

function runSteps() {
  steps[currentStep]();
  currentStep++;
  if (currentStep >= steps.length) currentStep = 0;
}

setInterval(runSteps, 2000);
runSteps();
