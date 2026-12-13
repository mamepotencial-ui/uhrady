# Web kampaně Neplaťte navíc

Statický web bez serveru: `index.html`, `vzory.html`, `style.css`, `app.js`.

## Co upravit před spuštěním
- `app.js`, objekt `STROPY`: až vyjde vyhláška pro rok 2027, přepsat čísla a poznámku (teď je to návrh MPSV: 360/410/315/145, tří a vícelůžkový pokoj zůstává 335).
- `index.html`: stropy v kartách „Kolik se smí platit“ a ukázkové vyúčtování v úvodu.
- `index.html`, sekce `#podpora`: číslo transparentního účtu místo „číslo účtu doplníme“.
- Název kampaně „Neplaťte navíc“ je pracovní.

## Hostování zdarma (GitHub Pages) na uhrady.mame-potencial.cz
WordPress spolku na www.mame-potencial.cz zůstává beze změny.
1. Založit GitHub účet spolku na e-mail spolku (ne osobní účet, jinak je vidět jméno autora).
2. Založit veřejný repozitář a nahrát všech pět souborů včetně `CNAME`.
3. Settings → Pages → Deploy from branch → `main` / root. Do pole Custom domain zadat `uhrady.mame-potencial.cz`.
4. U hostingu domény přidat DNS záznam: typ CNAME, název `uhrady`, hodnota `<ucet-spolku>.github.io`.
   Ostatních záznamů (WordPress, e-mail) se nedotýkat.
5. Po ověření domény zapnout „Enforce HTTPS“.
