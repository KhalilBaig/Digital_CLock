function digitalClock() {
    let a = new Date()
    let h = a.getHours();
    let m = a.getMinutes()
    let s = a.getSeconds();
    let D = a.getDate();          // 1–31
let M = a.getMonth() + 1;   // 0–11 → add 1 for real month
let Y =    a.getFullYear();     // e.g. 2025


    h = String(h).padStart(2, '0');
    m = String(m).padStart(2, '0');
    s = String(s).padStart(2, '0');
    D = String(D).padStart(2, '0');
    M = String(M).padStart(2, '0');
    Y = String(Y).padStart(2, '0');

    document.getElementById('clock').textContent = (`${h}:${m}:${s}`)
    document.getElementById('date').textContent = (` ${D}/${M}/${Y}`)

}
setInterval(digitalClock, 1000)
digitalClock();