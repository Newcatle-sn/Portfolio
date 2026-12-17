# Portfolio — Adama LO

Portfolio d'**Adama LO**, analyste SOC (cybersécurité défensive) basé à Dakar, Sénégal.

**Site en ligne : https://newcatle-sn.github.io/Portfolio/**

- Certifié **CompTIA Security+ (SY0-701)** et **TryHackMe SAL1**
- **Top 1 %** mondial sur TryHackMe
- Projet phare : [Home Lab SOC — Active Directory](https://github.com/Newcatle-sn/Projet-SOC) (Elastic SIEM, Sysmon, Kali Linux)
- [Cinq rapports de pentest Active Directory](https://github.com/Newcatle-sn/Rapports-Pentests-HTB) (Hack The Box)

## Contenu du site

| Section | Contenu |
| --- | --- |
| À propos | Parcours, formation, langues, méthode de travail |
| Compétences | 8 domaines (SIEM, Active Directory, threat hunting, réseau, CTI, réponse à incident, scripting, offensif) et outils |
| Projets | Home Lab SOC (scénarios, détection, MITRE ATT&CK, aperçu du rapport), rapports de pentest HTB, investigations SOC |
| Certifications | 32 certificats triés par organisme, par domaine et par date, avec visionneuse |
| Parcours | Chronologie de mai 2025 à aujourd'hui |
| Carnet de recherche | Thèmes étudiés et documentés |
| Contact | LinkedIn, GitHub, TryHackMe |

Le site est bilingue (français / anglais) et pensé pour ordinateur, tablette et mobile.

## Technique

HTML, CSS et JavaScript natifs, sans dépendance ni étape de build. Déploiement automatique sur GitHub Pages à chaque push sur `main` (`.github/workflows/static.yml`).

```
index.html            page unique
404.html              page d'erreur
assets/css/style.css  design (thème sombre, responsive)
assets/js/data.js     contenu : certifications, rapports, labs, parcours, traductions
assets/js/main.js     rendu, filtres, tri, visionneuse, langue, menu mobile
assets/img/           certificats, aperçus des rapports, icônes
```

### Ajouter une certification

1. Déposer l'image dans `assets/img/certs/` en deux tailles : `mon-certificat-sm.webp` (vignette, ~640 px) et `mon-certificat.webp` (grande taille).
2. Ajouter une entrée dans `CERTS` de `assets/js/data.js` (catégorie, domaine, date, titre FR/EN). Le tri, les filtres et les compteurs se mettent à jour seuls.

### Aperçu en local

```
python -m http.server 8000
```

puis ouvrir http://localhost:8000.
