let steps = [];

function addStep() {
  const id = steps.length;
  steps.push({ type: "SteadyState", duration: 300, power: 0.7 });

  const div = document.createElement("div");
  div.className = "step";
  div.id = "step-" + id;
  div.innerHTML = `
    <label>Type:
      <select onchange="updateType(${id}, this.value)">
        <option value="SteadyState">SteadyState</option>
        <option value="Intervals">Intervals</option>
        <option value="Warm up">Warm up</option>
        <option value="CoolDown">CoolDown</option>
      </select>
    </label>

    <label>Duration (sec):
      <input type="number" value="300" onchange="updateField(${id}, 'duration', this.value)" />
    </label>

    <label>Power (FTP % decimal):
      <input type="number" step="0.01" value="0.7" onchange="updateField(${id}, 'power', this.value)" />
    </label>
  `;

  document.getElementById("steps").appendChild(div);
}

function updateType(id, value) {
  steps[id].type = value;
}

function updateField(id, field, value) {
  steps[id][field] = value;
}

function downloadPlan() {
  const workoutName = document.getElementById("workoutName").value || "Custom Workout";

  let xml = `<?xml version="1.0"?>\n<workout_file>\n`;
  xml += `<name>${workoutName}</name>\n<description>Created via Workout Builder</description>\n<sportType>bike</sportType>\n`;
  xml += `<workout>\n`;

  steps.forEach(step => {
    if (step.type === "SteadyState") {
      xml += `  <SteadyState Duration="${step.duration}" Power="${step.power}" />\n`;
    }
    if (step.type === "CoolDown") {
      xml += `  <CoolDown Duration="${step.duration}" PowerLow="${step.power}" PowerHigh="${step.power}" />\n`;
    }
    if (step.type === "Intervals") {
      xml += `  <Intervals Number="4" OnDuration="${step.duration}" OffDuration="${step.duration / 2}" OnPower="${step.power}" OffPower="${step.power * 0.6}" />\n`;
    }
  });

  xml += `</workout>\n</workout_file>`;

  const blob = new Blob([xml], { type: "application/xml" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = workoutName + ".plan";
  a.click();
}

