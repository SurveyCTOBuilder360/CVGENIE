// generateTemplates.js
// Node.js script to generate template folders with metadata

const fs = require("fs");
const path = require("path");

// Paths
const baseFamiliesDir = path.join(__dirname, "templates", "base-families");
const compiledDir = path.join(__dirname, "templates", "compiled");

// Helper function to pad numbers
const padNumber = (num, size = 3) => String(num).padStart(size, "0");

const generateTemplates = () => {
  const families = fs.readdirSync(baseFamiliesDir).filter(f => fs.statSync(path.join(baseFamiliesDir, f)).isDirectory());
  let templateCount = 1;

  families.forEach(family => {
    const familyPath = path.join(baseFamiliesDir, family);
    const themesPath = path.join(familyPath, "themes");

    if (!fs.existsSync(themesPath)) return;

    const themes = fs.readdirSync(themesPath).filter(f => f.endsWith(".json"));

    themes.forEach(themeFile => {
      // Generate unique template ID
      const templateId = `${family}-${themeFile.replace(".json","")}-${padNumber(templateCount)}`;
      const compiledPath = path.join(compiledDir, templateId);

      // Create folder if not exists
      if (!fs.existsSync(compiledPath)) fs.mkdirSync(compiledPath, { recursive: true });

      // Create metadata.json
      const metadata = {
        id: templateId,
        family: family,
        theme: themeFile,
        sections: ["Header","Summary","Experience","Education","Skills"], // default sections
        ats_safe: true
      };

      fs.writeFileSync(path.join(compiledPath, "metadata.json"), JSON.stringify(metadata, null, 2));

      templateCount++;
    });
  });

  console.log(`${templateCount-1} templates generated in /templates/compiled/`);
};

// Run the generator
generateTemplates();
