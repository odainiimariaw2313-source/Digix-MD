# DIGIX — prototip web

Prototip static, responsive, în limba română, realizat pe baza documentului de strategie din repository. Nu necesită instalare de pachete sau build.

## Rulare locală

Clonează repository-ul și pornește un server static:

```sh
git clone https://github.com/odainiimariaw2313-source/Digix-MD.git
cd Digix-MD
python3 -m http.server 8000
```

Apoi accesează `http://localhost:8000`. Dacă versiunea dorită este pe o ramură separată, folosește `git switch numele-ramurii` înainte de a porni serverul. Este necesar Python 3; nu sunt necesare PHP, instalarea pachetelor sau compilare. Poți deschide și `index.html` direct în browser.

## Ce include

- Landing page SaaS în tema navy, cu CTA-uri către demonstrație și formular.
- Demo de chat cu răspunsuri simulate pentru imobiliare, clinici, saloane, comerț și servicii profesionale.
- Calculator estimativ pentru timpul lunar petrecut în conversații; nu promite economii garantate.
- Secțiuni de probleme și soluții, proces în trei pași, industrii și întrebări frecvente.
- Formular cu validare și confirmare locală; include domeniu și mesaj opțional, fără transmitere sau stocare.
- Animații fade-up, indicare de tastare, apariție numerică a calculatorului, navigare mobilă și `prefers-reduced-motion`.
- Variante alternative ale paginii disponibile separat în `Varianta2/`.

Funcționalitățile, integrările, prețurile și rezultatele DIGIX sunt marcate ca informații ce trebuie confirmate cu echipa înainte de publicare.
