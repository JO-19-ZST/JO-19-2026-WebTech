document.getElementById("test").addEventListener("click", function () {
    console.log("Kliknięto");
});

const load = document.getElementById("load");
load.addEventListener("click", wczytajGalerie);

const statusEl = document.getElementById("status");
const ul = document.getElementById("lista");

//pokazPodpis();
//console.log("Strona działa");

//poKolei();
//razem();

function czekaj(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

async function przygotujPodpis(nazwa, ms) {
    console.log(`Start ${nazwa}`);
    await czekaj(ms);
    return `Gotowe ${nazwa}`;
}

async function pokazPodpis() {
    const wynik = await przygotujPodpis("Mak", 3000);
    console.log(wynik);
}

async function poKolei() {
    console.time("czas");
    let wynik = await przygotujPodpis("Mak", 2000);
    console.log(wynik);
    wynik = await przygotujPodpis("Lis", 500);
    console.log(wynik);
    console.timeEnd("czas");
}

async function razem() {
    console.time("czas");
    const Mak = przygotujPodpis("Mak", 2000)
    const Lis = przygotujPodpis("Lis", 500)
    let wynik = await Lis
    console.log(wynik);
    wynik = await Mak
    console.log(wynik);
    console.timeEnd("czas");
}

async function pobierzZdjecia(adres) {
    const wynik = await fetch(adres);
    console.log(`Status HTTP: ${wynik.status}`);

    if (!wynik.ok) {
        throw new Error(`Błąd HTTP: ${wynik.status}`);
    }

    const json = await wynik.json();
    return json;
}

async function wczytajGalerie() {
    try {
        load.disabled = true;
        statusEl.textContent = "Ładowanie galerii...";
        ul.replaceChildren();
        await czekaj(2000);

        const wynik = await pobierzZdjecia("./photos.json");
        console.table(wynik);

        if (wynik.length === 0) {
            statusEl.textContent = "Galeria jest pusta";
            return;
        }

        statusEl.textContent = `Liczba zdjęć: ${wynik.length}`;
        for (const zdjecie of wynik) {
            const li = document.createElement("li");
            li.textContent = `${zdjecie.filename} — pobrania: ${zdjecie.downloads}`;
            ul.append(li);
        }
    }
    catch (error) {
        statusEl.textContent = "Nie udało się pobrać galerii";
        console.error(error);
    }
    finally {
        load.disabled = false
    }
}