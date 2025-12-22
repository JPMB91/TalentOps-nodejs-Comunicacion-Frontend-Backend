const bcrypt = require("bcryptjs");

async function generateHashes() {
  const password1 = await bcrypt.hash("password123", 10);
  const password2 = await bcrypt.hash("maria456", 10);
  const password3 = await bcrypt.hash("operaciones", 10);

  console.log("Hash para 'password123':", password1);
  console.log("Hash para 'maria456':", password2);
  console.log("Hash para 'op':", password3);
}

generateHashes();
