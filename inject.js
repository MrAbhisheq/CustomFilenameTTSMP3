(function () {
  console.log("🚀 inject.js waiting for config...");

  const checkDOM = setInterval(() => {
    const textarea = document.getElementById("voicetext");
    const downloadBtn = document.getElementById("downloadenbutton");
    const tabs = document.querySelector(".tabs");

    if (textarea && downloadBtn && tabs && !document.getElementById("customFilenameInput")) {
      clearInterval(checkDOM);

      // Add custom filename input
      const input = document.createElement("input");
      input.type = "text";
      input.id = "customFilenameInput";
      input.placeholder = "Audio File Name";
      input.style.display = "block";
      input.style.marginTop = "10px";
      input.style.marginBottom = "10px";
      input.style.padding = "6px";
      input.style.fontSize = "14px";
      input.style.boxSizing = "border-box";
      input.style.width = textarea.offsetWidth + "px";
      input.style.border = "2px solid #000000";
      textarea.parentNode.insertBefore(input, textarea.nextSibling);

      // Add Batch Mode toggle button
      const toggleButton = document.createElement("button");
      toggleButton.textContent = "🔁 Toggle Batch Mode";
      toggleButton.style.marginLeft = "10px";
      toggleButton.style.padding = "6px 10px";
      toggleButton.style.fontSize = "14px";
      tabs.appendChild(toggleButton);

      // Batch upload UI
      const batchSection = document.createElement("div");
      batchSection.style.marginTop = "20px";
      batchSection.style.display = "none";
      batchSection.innerHTML = `
        <input type="file" id="batchFileInput" accept=".xlsx,.csv" />
        <br><br>
        <button id="startBatchBtn">📥 Start Batch Download</button>
      `;
      textarea.parentNode.appendChild(batchSection);

      let isBatchMode = false;
      let batchData = [];

      // Toggle mode
      toggleButton.addEventListener("click", () => {
        isBatchMode = !isBatchMode;
        textarea.style.display = isBatchMode ? "none" : "block";
        input.style.display = isBatchMode ? "none" : "block";
        batchSection.style.display = isBatchMode ? "block" : "none";
      });

      // File upload
      document.getElementById("batchFileInput").addEventListener("change", (event) => {
        const file = event.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = function (e) {
          console.log("📥 FileReader loaded");
          const data = new Uint8Array(e.target.result);
          const workbook = XLSX.read(data, { type: "array" });
          const sheet = workbook.Sheets[workbook.SheetNames[0]];
          const rows = XLSX.utils.sheet_to_json(sheet, { header: 1 });
          console.log("Raw rows from XLSX:", rows);

          batchData = rows
            .map(r => ({ filename: r[0], text: r[1] }))
            .filter(r => r.filename && r.text);

          console.log("Parsed batchData:", batchData);
          if (!batchData.length) {
            alert("Please upload a valid XLSX or CSV file.");
          }
        };
        reader.readAsArrayBuffer(file);
      });

      // Batch download trigger
      document.getElementById("startBatchBtn").addEventListener("click", async () => {
        if (!batchData.length) {
          alert("Please upload a valid XLSX or CSV file first.");
          return;
        }

        for (const { filename, text } of batchData) {
          textarea.value = text;
          downloadBtn.click();

          await new Promise(r => setTimeout(r, 3000)); // wait for download (adjust as needed)
          const input = document.getElementById("customFilenameInput");
          input.value = filename;
        }
      });

      // Patch saveAs for custom naming
      const waitForSaveAs = setInterval(() => {
        if (typeof saveAs === "function") {
          clearInterval(waitForSaveAs);
          const originalSaveAs = saveAs;
          window.saveAs = function (blob, defaultName) {
            const input = document.getElementById("customFilenameInput");
            const customName = input?.value?.trim();
            const filename = customName
              ? (customName.endsWith(".mp3") ? customName : customName + ".mp3")
              : defaultName;

            console.log("🎯 Downloading with name:", filename);
            originalSaveAs(blob, filename);
          };
        }
      }, 300);
    }
  }, 500);

  // Tab switch from voicetext to input
  document.addEventListener("keydown", function (e) {
    const textarea = document.getElementById("voicetext");
    const input = document.getElementById("customFilenameInput");
    if (document.activeElement === textarea && e.key === "Tab" && !e.shiftKey && input) {
      e.preventDefault();
      input.focus();
    }
  });
})();
