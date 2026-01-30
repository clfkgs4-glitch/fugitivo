// LOADING SCREEN (aparece só na primeira visita)
document.addEventListener("DOMContentLoaded", function() {
    if(!sessionStorage.getItem("visited")) {
        document.getElementById("loading-screen").style.display = "flex";
        setTimeout(() => {
            document.getElementById("loading-screen").style.display = "none";
            sessionStorage.setItem("visited", "true");
        }, 6000); // 6 segundos
    } else {
        document.getElementById("loading-screen").style.display = "none";
    }
});

// Notificação Test
// function showRaidNotification(message) {
//     const container = document.getElementById('raid-notification-container');
//     const notif = document.createElement('div');
//     notif.className = 'raid-notification';
//     notif.innerText = message;
//     container.appendChild(notif);
//     setTimeout(() => { notif.remove(); }, 4000);
// }

// Exemplo de uso:
// showRaidNotification('FugitivoTV entrou online!');
// showRaidNotification('Novo follower: Jogador123');



// TWITCH ONLINE/OFFLINE
const status = document.getElementById("status");
fetch("https://decapi.me/twitch/uptime/fugitivotv")
    .then(res => res.text())
    .then(data => {
        if(data.toLowerCase().includes("offline")){
            status.textContent = "🔴 Offline";
            status.style.color = "#ff4d4d";
        } else {
            status.textContent = "🟢 Online agora";
            status.style.color = "#4dff4d";
            status.style.textShadow = "0 0 10px #4dff4d";
        }
    })
    .catch(()=>{ status.textContent="⚠️ Erro ao verificar estado"; });

// Sub goal animado
const currentSubs = 421; // <-- muda aqui manualmente
const subGoal = 450;

const progressBar = document.getElementById('subProgress');
const progressText = document.getElementById('subText');

if(progressBar && progressText){
    const progress = (currentSubs / subGoal) * 100;
    progressBar.style.width = progress + '%';
    progressText.textContent = `${currentSubs} / ${subGoal} Subs`;
}


// FOLLOWERS
fetch("https://decapi.me/twitch/followcount/fugitivotv")
    .then(res=>res.text())
    .then(data=>{
        document.getElementById("followers").textContent="👥 Followers: "+data;
    });
