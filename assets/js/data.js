/* Portfolio data — Adama LO.
   Every date and title below comes from the certificate files, the published
   reports or the public TryHackMe profile. Edit here to add a new item. */

const LINKS = {
  linkedin: "https://www.linkedin.com/in/adama-lo-0b19a5350/",
  github: "https://github.com/Newcatle-sn",
  tryhackme: "https://tryhackme.com/p/NewCastle.2.0",
  socRepo: "https://github.com/Newcatle-sn/Projet-SOC",
  socReport: "https://github.com/Newcatle-sn/Projet-SOC/blob/main/Home_Lab_SOC_Active_Directory.pdf",
  htbRepo: "https://github.com/Newcatle-sn/Rapports-Pentests-HTB",
  comptiaVerify: "https://verify.comptia.org"
};

/* ---------- Certifications ----------
   cat:    pro | thm | cisco
   domain: blue | red | net | dev | lang | gen
   precision: "day" (default) or "month"            */
const CERTS = [
  /* Professional certifications */
  {
    id: "sal1", cat: "pro", domain: "blue", date: "2026-11-13", img: "sal1",
    issuer: "TryHackMe",
    title: { fr: "SAL1 — Security Analyst Level 1", en: "SAL1 — Security Analyst Level 1" },
    note: { fr: "Identifiant : 6af7017fda90161b346e53e1", en: "Credential ID: 6af7017fda90161b346e53e1" }
  },
  {
    id: "secplus", cat: "pro", domain: "blue", date: "2026-09-25", img: "comptia-security-plus",
    issuer: "CompTIA",
    title: { fr: "CompTIA Security+ ce (SY0-701)", en: "CompTIA Security+ ce (SY0-701)" },
    note: { fr: "Valide jusqu'au 25 septembre 2029", en: "Valid through September 25, 2029" }
  },

  /* TryHackMe — learning paths & events */
  { id: "thm-downtime", cat: "thm", domain: "blue", date: "2026-10-27", img: "thm-downtime", issuer: "TryHackMe",
    title: { fr: "Downtime — certificat de participation", en: "Downtime — certificate of participation" },
    note: { fr: "Triage d'alertes, threat hunting, forensique et réponse à incident", en: "Alert triage, threat hunting, forensics and incident response" } },
  { id: "thm-soc1", cat: "thm", domain: "blue", date: "2026-10-18", img: "thm-soc-level-1", issuer: "TryHackMe", hours: "65 h 29",
    title: { fr: "SOC Level 1 — parcours", en: "SOC Level 1 — learning path" } },
  { id: "thm-offensive", cat: "thm", domain: "red", date: "2026-06-22", img: "thm-offensive-pentesting", issuer: "TryHackMe", hours: "32 h",
    title: { fr: "Offensive Pentesting — parcours", en: "Offensive Pentesting — learning path" } },
  { id: "thm-redteam", cat: "thm", domain: "red", date: "2026-05-29", img: "thm-red-teaming", issuer: "TryHackMe", hours: "50 h 20",
    title: { fr: "Red Teaming — parcours", en: "Red Teaming — learning path" } },
  { id: "thm-pentestplus", cat: "thm", domain: "red", date: "2026-04-28", img: "thm-pentest-plus", issuer: "TryHackMe", hours: "32 h 25",
    title: { fr: "CompTIA PenTest+ — parcours", en: "CompTIA PenTest+ — learning path" } },
  { id: "thm-webapp", cat: "thm", domain: "red", date: "2026-03-27", img: "thm-web-app-pentesting", lowres: true, issuer: "TryHackMe",
    title: { fr: "Web Application Pentesting — parcours", en: "Web Application Pentesting — learning path" } },
  { id: "thm-cs101", cat: "thm", domain: "gen", date: "2026-02-28", img: "thm-cyber-security-101", lowres: true, issuer: "TryHackMe",
    title: { fr: "Cyber Security 101 — parcours", en: "Cyber Security 101 — learning path" } },
  { id: "thm-devsecops", cat: "thm", domain: "dev", date: "2026-02-03", img: "thm-devsecops", issuer: "TryHackMe", hours: "26 h 45",
    title: { fr: "DevSecOps — parcours", en: "DevSecOps — learning path" } },
  { id: "thm-aoc25", cat: "thm", domain: "gen", date: "2025-12-24", img: "thm-advent-of-cyber-2025", issuer: "TryHackMe",
    title: { fr: "Advent of Cyber 2025", en: "Advent of Cyber 2025" },
    note: { fr: "24 challenges de cybersécurité", en: "24 cyber security challenges" } },
  { id: "thm-presec", cat: "thm", domain: "gen", date: "2025-09-23", img: "thm-pre-security", issuer: "TryHackMe", hours: "7 h 38",
    title: { fr: "Pre Security — parcours", en: "Pre Security — learning path" } },
  { id: "thm-webfund", cat: "thm", domain: "red", date: "2025-09-08", img: "thm-web-fundamentals", issuer: "TryHackMe", hours: "21 h 20",
    title: { fr: "Web Fundamentals — parcours", en: "Web Fundamentals — learning path" } },
  { id: "thm-jrpt", cat: "thm", domain: "red", date: "2025-09-05", img: "thm-jr-penetration-tester", issuer: "TryHackMe", hours: "30 h 40",
    title: { fr: "Jr Penetration Tester — parcours", en: "Jr Penetration Tester — learning path" } },

  /* Cisco Networking Academy & FORCE-N */
  { id: "cisco-splunk", cat: "cisco", domain: "blue", date: "2026-06-12", img: null, issuer: "Cisco Networking Academy",
    title: { fr: "Introduction to Splunk", en: "Introduction to Splunk" },
    note: { fr: "Cours terminé — relevé d'apprentissage NetAcad", en: "Course completed — NetAcad learning transcript" } },
  { id: "cisco-eh", cat: "cisco", domain: "red", date: "2026-01-15", img: "cisco-ethical-hacker", issuer: "Cisco Networking Academy",
    title: { fr: "Ethical Hacker", en: "Ethical Hacker" } },
  { id: "cisco-jca", cat: "cisco", domain: "blue", date: "2026-01-05", img: "cisco-junior-analyst-path", issuer: "Cisco Networking Academy",
    title: { fr: "Parcours d'un Analyste Junior en Cybersécurité", en: "Junior Cybersecurity Analyst Career Path" } },
  { id: "cisco-ctm", cat: "cisco", domain: "blue", date: "2025-12-23", img: "cisco-cyber-threat-management", issuer: "Cisco Networking Academy",
    title: { fr: "Gestion des cybermenaces", en: "Cyber Threat Management" } },
  { id: "cisco-nd", cat: "cisco", domain: "blue", date: "2025-12-12", img: "cisco-network-defense", issuer: "Cisco Networking Academy",
    title: { fr: "Défense du réseau", en: "Network Defense" } },
  { id: "cisco-es", cat: "cisco", domain: "blue", date: "2025-12-02", img: "cisco-endpoint-security", issuer: "Cisco Networking Academy",
    title: { fr: "Endpoint Security", en: "Endpoint Security" } },
  { id: "cisco-ndic", cat: "cisco", domain: "net", date: "2025-11-23", img: "cisco-networking-devices", issuer: "Cisco Networking Academy",
    title: { fr: "Networking Devices and Initial Configuration", en: "Networking Devices and Initial Configuration" } },
  { id: "cisco-nb", cat: "cisco", domain: "net", date: "2025-11-10", img: "cisco-networking-basics", issuer: "Cisco Networking Academy",
    title: { fr: "Notions de base sur les réseaux", en: "Networking Basics" } },
  { id: "cisco-js2", cat: "cisco", domain: "dev", date: "2025-11-04", img: "cisco-javascript-2", issuer: "Cisco Networking Academy · JS Institute",
    title: { fr: "JavaScript Essentials 2", en: "JavaScript Essentials 2" } },
  { id: "cisco-js1", cat: "cisco", domain: "dev", date: "2025-10-30", img: "cisco-javascript-1", issuer: "Cisco Networking Academy · JS Institute",
    title: { fr: "JavaScript Essentials 1", en: "JavaScript Essentials 1" } },
  { id: "cisco-css", cat: "cisco", domain: "dev", date: "2025-10-28", img: "cisco-css", issuer: "Cisco Networking Academy · JS Institute",
    title: { fr: "CSS Essentials", en: "CSS Essentials" } },
  { id: "cisco-html", cat: "cisco", domain: "dev", date: "2025-10-27", img: "cisco-html", issuer: "Cisco Networking Academy · JS Institute",
    title: { fr: "HTML Essentials", en: "HTML Essentials" } },
  { id: "cisco-py2", cat: "cisco", domain: "dev", date: "2025-09-19", img: "cisco-python-2", issuer: "Cisco Networking Academy · Python Institute",
    title: { fr: "Python Essentials 2", en: "Python Essentials 2" } },
  { id: "forcen", cat: "cisco", domain: "blue", date: "2025-08-01", precision: "month", img: "forcen-junior-analyst", issuer: "Programme FORCE-N",
    title: { fr: "Attestation de réussite — Analyste Junior en Cybersécurité", en: "Certificate of achievement — Junior Cybersecurity Analyst" } },
  { id: "cisco-py1", cat: "cisco", domain: "dev", date: "2025-08-01", img: "cisco-python-1", issuer: "Cisco Networking Academy · Python Institute",
    title: { fr: "Python Essentials 1", en: "Python Essentials 1" } },
  { id: "cisco-eng2", cat: "cisco", domain: "lang", date: "2025-07-27", img: "cisco-english-it-2", issuer: "Cisco Networking Academy · OpenEDG",
    title: { fr: "English for IT 2", en: "English for IT 2" } },
  { id: "cisco-eng1", cat: "cisco", domain: "lang", date: "2025-07-25", img: "cisco-english-it-1", issuer: "Cisco Networking Academy · OpenEDG",
    title: { fr: "English for IT 1", en: "English for IT 1" } },
  { id: "cisco-intro", cat: "cisco", domain: "gen", date: "2025-05-24", img: "cisco-intro-cybersecurity", issuer: "Network Training Academy (NTA) · Cisco NetAcad",
    title: { fr: "Introduction à la cybersécurité", en: "Introduction to Cybersecurity" },
    note: { fr: "Programme FORCE-N — cohorte 4", en: "FORCE-N programme — cohort 4" } }
];

/* ---------- Hack The Box reports ---------- */
const REPORTS = [
  {
    id: "escape-two", name: "Escape Two", level: "easy", date: "2026-11-03", pages: 19, file: "Escape%20Two.pdf",
    summary: {
      fr: "Compromission complète d'un domaine à partir d'un compte à faibles privilèges : fichier Excel corrompu réparé via ses magic bytes, Password Spraying, accès MSSQL puis WinRM, abus d'une permission WriteOwner et mauvaise configuration AD CS jusqu'au hash NTLM d'Administrator.",
      en: "Full domain compromise from a low-privileged account: a corrupted Excel file repaired through its magic bytes, password spraying, MSSQL then WinRM access, abuse of a WriteOwner permission and an AD CS misconfiguration up to the Administrator NTLM hash."
    },
    tags: ["SMB", "MSSQL", "Password Spraying", "BloodHound", "ACL / DACL", "AD CS"]
  },
  {
    id: "baby", name: "Baby", level: "easy", date: "2026-11-05", pages: 11, file: "Baby.pdf",
    summary: {
      fr: "Énumération LDAP et Password Spraying à partir d'identifiants exposés, puis élévation de privilèges grâce à SeBackupPrivilege : extraction des ruches du registre et de NTDS.dit, et Pass-the-Hash jusqu'au compte Administrator.",
      en: "LDAP enumeration and password spraying from exposed credentials, then privilege escalation through SeBackupPrivilege: dumping the registry hives and NTDS.dit, and Pass-the-Hash up to the Administrator account."
    },
    tags: ["LDAP", "Password Spraying", "SeBackupPrivilege", "NTDS.dit", "Pass-the-Hash"]
  },
  {
    id: "phantom", name: "Phantom", level: "medium", date: "2026-11-06", pages: 17, file: "Phantom.pdf",
    summary: {
      fr: "Partage SMB public contenant un e-mail avec une pièce jointe encodée en Base64, Password Spraying, déchiffrement d'un conteneur VeraCrypt révélant une sauvegarde de routeur VyOS, puis Resource-Based Constrained Delegation (S4U2Self / S4U2Proxy) pour usurper un administrateur du domaine.",
      en: "Public SMB share holding an e-mail with a Base64-encoded attachment, password spraying, decryption of a VeraCrypt container exposing a VyOS router backup, then Resource-Based Constrained Delegation (S4U2Self / S4U2Proxy) to impersonate a domain admin."
    },
    tags: ["SMB", "Password Spraying", "VeraCrypt", "RBCD", "Kerberos S4U"]
  },
  {
    id: "sendai", name: "Sendai", level: "medium", date: "2026-11-06", pages: 16, file: "Sendai.pdf",
    summary: {
      fr: "Énumération SMB anonyme et RID, réinitialisation d'un mot de passe expiré, analyse BloodHound pour compromettre le compte gMSA MGTSVC$, puis exploitation ESC4 / ESC1 avec Certipy pour obtenir un certificat au nom d'Administrator.",
      en: "Anonymous SMB and RID enumeration, reset of an expired password, BloodHound analysis to take over the MGTSVC$ gMSA account, then ESC4 / ESC1 exploitation with Certipy to request a certificate as Administrator."
    },
    tags: ["RID brute", "BloodHound", "gMSA", "AD CS ESC4 / ESC1", "Certipy", "WinRM"]
  },
  {
    id: "retro", name: "Retro", level: "easy", date: "2026-11-07", pages: 12, file: "Retro.pdf",
    summary: {
      fr: "Énumération SMB et exploitation d'un compte machine pré-créé pour un premier accès, puis attaque ESC1 sur les modèles de certificats AD CS afin d'usurper l'identité de l'administrateur du domaine.",
      en: "SMB enumeration and abuse of a pre-created machine account for initial access, then an ESC1 attack on AD CS certificate templates to impersonate the domain administrator."
    },
    tags: ["SMB", "Pre-created computer account", "AD CS ESC1"]
  }
];

/* ---------- SOC investigations & labs ---------- */
const LABS = [
  {
    id: "downtime", platform: "TryHackMe", kind: { fr: "Événement CTF", en: "CTF event" },
    title: { fr: "Downtime", en: "Downtime" },
    text: {
      fr: "Traquer une activité étrange sur un réseau compromis, du triage des alertes jusqu'au threat hunting, à la forensique et à la réponse à incident.",
      en: "Tracking strange activity across a compromised network, from alert triage to threat hunting, forensics and incident response."
    },
    tags: ["Alert triage", "Threat hunting", "Forensics", "IR"]
  },
  {
    id: "repossessed", platform: "TryHackMe", kind: { fr: "SOC Simulator", en: "SOC Simulator" },
    title: { fr: "Repossessed", en: "Repossessed" },
    text: {
      fr: "Un poste du service marketing lance un processus inattendu : analyse de l'arbre de processus, d'un script PowerShell d'énumération qui crée un service de persistance, puis rédaction du rapport d'escalade (True Positive).",
      en: "A marketing workstation spawns an unexpected process: process-tree analysis, a PowerShell enumeration script that creates a persistence service, then writing the escalation report (True Positive)."
    },
    tags: ["SIEM", "PowerShell", "Persistence", "Escalation report"]
  },
  {
    id: "bots2", platform: "Splunk", kind: { fr: "Investigation", en: "Investigation" },
    title: { fr: "Boss of the SOC v2", en: "Boss of the SOC v2" },
    text: {
      fr: "Investigation basée sur des intrusions réelles : plus de 40 millions d'événements, 22 hôtes et plus de 100 sources de logs. Leçon retenue : la qualité des règles de détection et la richesse des sources de logs font la précision de l'analyste.",
      en: "Investigation built on real intrusions: over 40 million events, 22 hosts and more than 100 log sources. Takeaway: detection-rule quality and log-source coverage drive the analyst's accuracy."
    },
    tags: ["Splunk SPL", "Correlation", "Detection engineering"]
  },
  {
    id: "bots1", platform: "TryHackMe · Splunk", kind: { fr: "Investigation", en: "Investigation" },
    title: { fr: "Boss of the SOC v1", en: "Boss of the SOC v1" },
    text: {
      fr: "Le site web de Wayne Enterprises a été défiguré : reconstitution du parcours de l'attaquant dans Splunk, de la reconnaissance du serveur web jusqu'à ses actions sur l'objectif.",
      en: "Wayne Enterprises' website was defaced: rebuilding the attacker's path in Splunk, from web-server reconnaissance to actions on objectives."
    },
    tags: ["Splunk SPL", "Web logs", "Kill chain"]
  },
  {
    id: "pseclipse", platform: "TryHackMe · Splunk", kind: { fr: "Investigation", en: "Investigation" },
    title: { fr: "PS Eclipse", en: "PS Eclipse" },
    text: {
      fr: "Des fichiers portent une extension inconnue sur le poste d'un client : identification du binaire suspect téléchargé, de sa source et de l'activité PowerShell liée à une tentative de ransomware.",
      en: "Files on a client's workstation carry an unknown extension: identifying the suspicious downloaded binary, its source and the PowerShell activity behind a ransomware attempt."
    },
    tags: ["Sysmon", "PowerShell", "Ransomware"]
  },
  {
    id: "lateral", platform: "TryHackMe · Splunk", kind: { fr: "Challenge", en: "Challenge" },
    title: { fr: "Investigation Lateral Movement", en: "Lateral Movement investigation" },
    text: {
      fr: "Une alerte EDR signale l'installation d'un service inconnu sur un serveur de partage : remontée jusqu'à l'origine via les événements 7045 et les traces d'exécution PsExec.",
      en: "An EDR alert flags an unknown service installed on a file server: tracing it back to its origin through 7045 events and PsExec execution traces."
    },
    tags: ["Event ID 7045", "PsExec", "Lateral movement"]
  },
  {
    id: "benign", platform: "TryHackMe · Splunk", kind: { fr: "Investigation", en: "Investigation" },
    title: { fr: "Benign", en: "Benign" },
    text: {
      fr: "Un hôte du service RH est suspecté : analyse des seuls journaux de création de processus (Event ID 4688) pour repérer un compte imposteur et des tâches planifiées suspectes.",
      en: "An HR host is suspected: working only from process-creation logs (Event ID 4688) to spot an imposter account and suspicious scheduled tasks."
    },
    tags: ["Event ID 4688", "Scheduled tasks", "Splunk SPL"]
  },
  {
    id: "insight", platform: "Hack The Box Academy", kind: { fr: "Étude de cas", en: "Case study" },
    title: { fr: "Analyse de la compromission d'Insight Nexus", en: "Insight Nexus breach analysis" },
    text: {
      fr: "Deux groupes actifs dans le même environnement : accès initial via un mot de passe par défaut sur ManageEngine, création de comptes AD privilégiés, déploiement d'un espiogiciel par GPO et exfiltration via un portail PHP vulnérable.",
      en: "Two threat groups in the same environment: initial access through a default password on ManageEngine, creation of privileged AD accounts, spyware pushed through GPO and exfiltration via a vulnerable PHP portal."
    },
    tags: ["Wazuh", "TheHive", "Incident handling"]
  }
];

/* ---------- Home Lab SOC scenarios ---------- */
const SOC_SCENARIOS = [
  { phase: { fr: "Accès initial", en: "Initial access" }, attack: { fr: "Brute force RDP (Hydra)", en: "RDP brute force (Hydra)" }, detect: "4625 → 4624", mitre: "T1110" },
  { phase: { fr: "Accès initial", en: "Initial access" }, attack: { fr: "Web shell PHP sur IIS", en: "PHP web shell on IIS" }, detect: { fr: "Logs IIS (intégration Elastic)", en: "IIS logs (Elastic integration)" }, mitre: "T1505.003" },
  { phase: { fr: "Identifiants", en: "Credentials" }, attack: { fr: "Kerberoasting (GetUserSPNs)", en: "Kerberoasting (GetUserSPNs)" }, detect: "4769", mitre: "T1558.003" },
  { phase: { fr: "Identifiants", en: "Credentials" }, attack: { fr: "DCSync (secretsdump)", en: "DCSync (secretsdump)" }, detect: "4662", mitre: "T1003.006" },
  { phase: { fr: "Mouvement latéral", en: "Lateral movement" }, attack: { fr: "Accès aux partages SMB", en: "SMB share access" }, detect: "5140 · 5145", mitre: "T1021.002" },
  { phase: { fr: "Mouvement latéral", en: "Lateral movement" }, attack: { fr: "PsExec (Impacket)", en: "PsExec (Impacket)" }, detect: "7045 + Sysmon", mitre: "T1569.002" },
  { phase: { fr: "Post-exploitation", en: "Post-exploitation" }, attack: { fr: "Simulateur de ransomware Py-Ran", en: "Py-Ran ransomware simulator" }, detect: { fr: "Sysmon · Elastic Security", en: "Sysmon · Elastic Security" }, mitre: "T1486" }
];

const SOC_GALLERY = [
  { img: "soc-architecture-diagram", wide: true, cap: { fr: "Architecture logique du laboratoire", en: "Logical architecture of the lab" } },
  { img: "soc-cover", cap: { fr: "Rapport — page de garde", en: "Report — cover page" } },
  { img: "soc-architecture", cap: { fr: "Architecture globale et ressources", en: "Overall architecture and resources" } },
  { img: "soc-initial-access", cap: { fr: "Chapitre 2 — Brute force RDP", en: "Chapter 2 — RDP brute force" } },
  { img: "soc-credential", cap: { fr: "Chapitre 3 — Kerberoasting", en: "Chapter 3 — Kerberoasting" } },
  { img: "soc-lateral", cap: { fr: "Chapitre 4 — Mouvement latéral", en: "Chapter 4 — Lateral movement" } },
  { img: "soc-ransomware", cap: { fr: "Chapitre 5 — Ransomware", en: "Chapter 5 — Ransomware" } },
  { img: "soc-ransomware-kibana", cap: { fr: "Investigation du chiffrement dans Kibana", en: "Investigating the encryption in Kibana" } }
];

/* ---------- Timeline ---------- */
const TIMELINE = [
  { when: { fr: "2019", en: "2019" }, kind: "edu",
    title: { fr: "Baccalauréat série S2", en: "Baccalaureate, S2 (science) track" },
    text: { fr: "Lycée d'Excellence Privé Léon Gontran Damas.", en: "Lycée d'Excellence Privé Léon Gontran Damas." } },
  { when: { fr: "2020 — 2024", en: "2020 — 2024" }, kind: "edu",
    title: { fr: "Licence 3 Mathématiques et Informatique", en: "Bachelor-level studies (L3) in Mathematics & Computer Science" },
    text: { fr: "Université Iba Der Thiam de Thiès : une formation qui a forgé ma rigueur et mon raisonnement analytique.", en: "Université Iba Der Thiam, Thiès: a background that shaped my rigour and analytical reasoning." } },
  { when: { fr: "Mai 2025", en: "May 2025" }, kind: "blue",
    title: { fr: "Reconversion en cybersécurité", en: "Career switch to cybersecurity" },
    text: { fr: "Programme FORCE-N (cohorte 4) avec Network Training Academy : réseau, sécurité des terminaux, défense réseau et gestion des cybermenaces. Inscription sur TryHackMe.", en: "FORCE-N programme (cohort 4) with Network Training Academy: networking, endpoint security, network defense and cyber threat management. Joined TryHackMe." } },
  { when: { fr: "Août 2025", en: "Aug 2025" }, kind: "blue",
    title: { fr: "Attestation FORCE-N — Analyste Junior en Cybersécurité", en: "FORCE-N certificate — Junior Cybersecurity Analyst" },
    text: { fr: "Première validation du parcours défensif.", en: "First milestone on the defensive track." } },
  { when: { fr: "Sept. 2025", en: "Sep 2025" }, kind: "red",
    title: { fr: "Premiers pas offensifs", en: "First offensive steps" },
    text: { fr: "TryHackMe : Jr Penetration Tester, Web Fundamentals et Pre Security.", en: "TryHackMe: Jr Penetration Tester, Web Fundamentals and Pre Security." } },
  { when: { fr: "Oct. 2025 — Janv. 2026", en: "Oct 2025 — Jan 2026" }, kind: "net",
    title: { fr: "Fondamentaux Cisco Networking Academy", en: "Cisco Networking Academy foundations" },
    text: { fr: "Réseau, Endpoint Security, défense du réseau, gestion des cybermenaces, Ethical Hacker et le parcours d'Analyste Junior en Cybersécurité. Advent of Cyber 2025 en décembre.", en: "Networking, Endpoint Security, Network Defense, Cyber Threat Management, Ethical Hacker and the Junior Cybersecurity Analyst career path. Advent of Cyber 2025 in December." } },
  { when: { fr: "Févr. — Juin 2026", en: "Feb — Jun 2026" }, kind: "red",
    title: { fr: "Spécialisation en sécurité offensive", en: "Offensive security specialisation" },
    text: { fr: "TryHackMe : DevSecOps, Cyber Security 101, Web Application Pentesting, CompTIA PenTest+, Red Teaming et Offensive Pentesting.", en: "TryHackMe: DevSecOps, Cyber Security 101, Web Application Pentesting, CompTIA PenTest+, Red Teaming and Offensive Pentesting." } },
  { when: { fr: "Sept. 2026", en: "Sep 2026" }, kind: "cert",
    title: { fr: "CompTIA Security+ (SY0-701)", en: "CompTIA Security+ (SY0-701)" },
    text: { fr: "Une certification reconnue internationalement qui valide les fondamentaux de la sécurité.", en: "An internationally recognised certification validating core security knowledge." } },
  { when: { fr: "Oct. 2026", en: "Oct 2026" }, kind: "blue",
    title: { fr: "Cap sur le SOC", en: "Focus on the SOC" },
    text: { fr: "Parcours SOC Level 1, SOC Simulator, événement Downtime et investigations Splunk.", en: "SOC Level 1 path, SOC Simulator, the Downtime event and Splunk investigations." } },
  { when: { fr: "Nov. 2026", en: "Nov 2026" }, kind: "cert",
    title: { fr: "Certification TryHackMe SAL1 et 5 rapports de pentest AD", en: "TryHackMe SAL1 certification and 5 AD pentest reports" },
    text: { fr: "SAL1 obtenue le 13 novembre 2026, après un premier échec dont j'ai tiré un retour d'expérience. Publication des rapports Baby, Escape Two, Phantom, Retro et Sendai.", en: "SAL1 earned on 13 November 2026, after a first failed attempt I turned into an experience report. Published the Baby, Escape Two, Phantom, Retro and Sendai reports." } },
  { when: { fr: "Nov. — Déc. 2026", en: "Nov — Dec 2026" }, kind: "blue",
    title: { fr: "Home Lab SOC — Active Directory", en: "Home Lab SOC — Active Directory" },
    text: { fr: "Conception du lab, simulation de 7 attaques, investigation dans Elastic SIEM et publication d'un rapport de 42 pages.", en: "Built the lab, simulated 7 attacks, investigated them in Elastic SIEM and published a 42-page report." } }
];

/* ---------- Interface strings (English). French lives in index.html ---------- */
const I18N_EN = {
  "skip": "Skip to content",
  "nav.about": "About", "nav.skills": "Skills", "nav.projects": "Projects", "nav.certs": "Certifications",
  "nav.journey": "Journey", "nav.contact": "Contact",
  "hero.status": "Available now — junior SOC analyst internship",
  "hero.role": "SOC Analyst <span class=\"sep\">·</span> Defensive cybersecurity",
  "hero.lead": "I detect, investigate and document. <strong>CompTIA Security+</strong> and <strong>TryHackMe SAL1</strong> certified, ranked in the <strong>global top 1%</strong> on TryHackMe, I build Active Directory labs to understand attacks — and catch them better.",
  "hero.cta1": "View my projects", "hero.cta2": "My certifications",
  "hero.meta.loc": "Dakar, Senegal", "hero.meta.lang": "French C1 · Technical English B1",
  "console.title": "soc-console — investigation",
  "stat.top": "Global ranking on TryHackMe", "stat.pro": "Professional certifications", "stat.reports": "Active Directory pentest reports", "stat.certs": "Certificates & badges",
  "about.kicker": "01 — About", "about.title": "From mathematics to <span class=\"grad\">cybersecurity</span>.",
  "about.p1": "With a bachelor-level degree (L3) in Mathematics and Computer Science from Université Iba Der Thiam in Thiès, I chose to move into cybersecurity in May 2025. I laid the foundations with Cisco Networking Academy and the FORCE-N programme (networking, endpoint security, network defense, cyber threat management), then specialised in offensive security on TryHackMe, Hack The Box and PortSwigger: Linux, Windows, Active Directory and web application pentesting.",
  "about.p2": "Understanding how attackers operate naturally led me to defense. Today I focus on security operations: monitoring, log analysis, alert investigation, threat hunting and incident response across Windows, Linux and Active Directory environments.",
  "about.p3": "My method: simulate the attack, check what the SIEM really sees, close the blind spots, then document clearly so the team can act.",
  "about.f.edu": "Education", "about.f.edu.v": "L3 Mathematics & Computer Science", "about.f.edu.s": "Université Iba Der Thiam, Thiès · 2020–2024",
  "about.f.loc": "Location", "about.f.loc.v": "Dakar", "about.f.loc.s": "Senegal",
  "about.f.lang": "Languages", "about.f.lang.v": "French C1 · English B1", "about.f.lang.s": "Technical English",
  "about.f.goal": "Looking for", "about.f.goal.v": "Junior SOC analyst internship", "about.f.goal.s": "Available immediately",
  "about.traits": "Strengths",
  "trait.1": "Rigour and attention to detail", "trait.2": "Autonomy and technical curiosity", "trait.3": "Clear written reporting", "trait.4": "Teamwork",
  "method.title": "How I work",
  "method.1.t": "Simulate", "method.1.d": "Reproduce a real technique from Kali Linux in an isolated lab.",
  "method.2.t": "Collect", "method.2.d": "Check that Windows, Sysmon and the SIEM actually log the activity.",
  "method.3.t": "Investigate", "method.3.d": "Correlate events in Kibana or Splunk, build the timeline, qualify TP / FP.",
  "method.4.t": "Improve", "method.4.d": "Close the logging gaps and document findings and recommendations.",
  "skills.kicker": "02 — Skills", "skills.title": "A defender's toolbox, <span class=\"grad\">sharpened on offense</span>.",
  "skills.lead": "Skills practised in labs, SOC simulations and published reports.",
  "sk.siem.t": "SIEM & log analysis", "sk.siem.d": "Splunk (SPL), Elastic Stack, event correlation, alert investigation, false-positive qualification.",
  "sk.ad.t": "Windows & Active Directory", "sk.ad.d": "Windows Event Logs, Sysmon, authentication, Kerberos, PowerShell, persistence, lateral movement.",
  "sk.hunt.t": "Threat hunting & DFIR", "sk.hunt.d": "Proactive hunting (MITRE ATT&CK, Sigma), Windows forensics, incident timeline.",
  "sk.net.t": "Network & infrastructure", "sk.net.d": "DNS/HTTP analysis, network traffic, suspicious connections, IDS/IPS, malicious activity detection.",
  "sk.cti.t": "Threat intelligence", "sk.cti.d": "IOC analysis, enrichment, IP/domain reputation, MITRE ATT&CK, TTPs, Sigma rules.",
  "sk.ir.t": "Incident response & reporting", "sk.ir.d": "Alert triage and prioritisation, evidence collection, timeline, escalation, remediation advice.",
  "sk.script.t": "Scripting", "sk.script.d": "Bash, Python, PowerShell: automating analysis tasks and data processing.",
  "sk.off.t": "Offensive security", "sk.off.d": "AD enumeration, Kerberos attacks, AD CS (ESC1/ESC4), RBCD, web vulnerabilities — to understand what must be detected.",
  "skills.tools": "Tools I use",
  "proj.kicker": "03 — Projects", "proj.title": "Work you can <span class=\"grad\">read and verify</span>.",
  "proj.lead": "Every project is documented and published on GitHub.",
  "soc.badge": "Featured project · Blue Team",
  "soc.title": "Home Lab SOC — Active Directory",
  "soc.sub": "Detecting Active Directory attacks with Elastic SIEM and Kali Linux",
  "soc.p": "A 4-machine virtualised lab to simulate real attacks against an Active Directory domain, check their visibility in Elastic SIEM, close logging gaps and investigate each scenario in Kibana with KQL. Example: 134 failed logons (4625) followed by a successful logon (4624) on the same account confirm an RDP brute force.",
  "soc.k1": "virtual machines", "soc.k2": "simulated attacks", "soc.k3": "report pages", "soc.k4": "open-source security tools",
  "soc.vm1": "Domain controller · Windows Server", "soc.vm2": "Domain member · Windows 10", "soc.vm3": "Elastic SIEM · Debian 13", "soc.vm4": "Attacker · Kali Linux via OpenVPN",
  "soc.table": "Simulated scenarios and detection",
  "soc.th.phase": "Phase", "soc.th.attack": "Attack", "soc.th.detect": "Detection", "soc.th.mitre": "MITRE ATT&CK",
  "soc.next": "Next steps for the lab",
  "soc.next.1": "pfSense and Suricata to extend monitoring to network traffic.",
  "soc.next.2": "A SOAR to automate alert triage and cut detection and response times.",
  "soc.next.3": "MISP, Cortex and TheHive to enrich alerts and manage incidents.",
  "soc.gallery": "Report preview",
  "soc.read": "Read the report (PDF)", "soc.repo": "View the repository",
  "htb.title": "Active Directory pentest reports", "htb.sub": "Five Hack The Box Windows machines audited end-to-end: exploitation chains, technical evidence and remediation advice.",
  "htb.all": "All", "htb.easy": "Easy", "htb.medium": "Medium",
  "htb.read": "Read the report", "htb.repo": "All reports on GitHub",
  "labs.title": "SOC investigations & labs", "labs.sub": "Hands-on training on Splunk, TryHackMe SOC Simulator and real incident scenarios.",
  "certs.kicker": "04 — Certifications", "certs.title": "Proven, <span class=\"grad\">verifiable</span> skills.",
  "certs.lead": "Professional certifications, learning paths and badges, sorted by issuer and date. Click any certificate to view it.",
  "certs.verify": "Verify", "certs.view": "View certificate",
  "certs.review.t": "My SAL1 experience report",
  "certs.review.p": "I failed my first SAL1 attempt. Here is what I learned so others can pass on their first try:",
  "certs.review.1": "Never neglect an alert: investigate in the SIEM, except for clearly harmless e-mails.",
  "certs.review.2": "Start case reporting as soon as an incident is confirmed: actions, affected entities, recommendations.",
  "certs.review.3": "Use threat intelligence to back every conclusion with evidence.",
  "certs.review.4": "Not every True Positive needs escalation; when it does, explain the potential impact.",
  "certs.review.5": "Manage your time and take a breath between the exam phases.",
  "certs.review.6": "Don't underestimate the exam: details make the difference.",
  "certs.tab.all": "All", "certs.tab.pro": "Professional certifications", "certs.tab.thm": "TryHackMe", "certs.tab.cisco": "Cisco NetAcad · FORCE-N",
  "certs.sort.new": "Newest first", "certs.sort.old": "Oldest first", "certs.sort.az": "A → Z",
  "certs.sortlabel": "Sort", "certs.count": "certificates",
  "journey.kicker": "05 — Journey", "journey.title": "A path built <span class=\"grad\">step by step</span>.",
  "journey.lead": "From the maths classroom to the SOC, milestone after milestone.",
  "kb.kicker": "06 — Notebook", "kb.title": "What I study, <span class=\"grad\">I write down</span>.",
  "kb.lead": "80+ technical notes in my Obsidian vault, used to prepare every lab and investigation.",
  "kb.ad": "Active Directory for the SOC", "kb.ad.d": "Detecting credential attacks, initial access, lateral movement and post-exploitation.",
  "kb.dfir": "Digital forensics", "kb.dfir.d": "Forensic imaging, cold-system analysis, FAT32, MBR & GPT, memory with Volatility.",
  "kb.net": "Network traffic analysis", "kb.net.d": "Wireshark, Zeek and Snort for network investigations.",
  "kb.siem": "SIEM & logs", "kb.siem.d": "Splunk, Windows Event IDs, log processing, regex and log operations.",
  "kb.hunt": "Threat hunting & modelling", "kb.hunt.d": "Hunting process, threat modelling, MITRE ATT&CK.",
  "kb.mal": "Malware analysis", "kb.mal.d": "Windows malware analysis and YARA rules.",
  "kb.linux": "Linux threat detection", "kb.linux.d": "Spotting attacker activity on Linux systems.",
  "kb.web": "Web application pentesting", "kb.web.d": "SQLi, SSRF, prototype pollution, WebSockets, file upload, path traversal, authentication.",
  "kb.red": "Red Team", "kb.red.d": "UAC bypass, antivirus, data exfiltration, internal reconnaissance.",
  "kb.devsecops": "DevSecOps", "kb.devsecops.d": "Securing CI/CD pipelines and the development lifecycle.",
  "contact.kicker": "07 — Contact", "contact.title": "Let's talk <span class=\"grad\">security</span>.",
  "contact.lead": "Looking for a motivated, certified junior SOC analyst? I'm available immediately for an internship.",
  "contact.li": "Career, education and posts", "contact.gh": "Reports and projects", "contact.thm": "Top 1% · SAL1 certified",
  "contact.loc": "Based in Dakar, Senegal",
  "footer.role": "SOC Analyst · Defensive cybersecurity", "footer.top": "Back to top",
  "lb.close": "Close", "lb.prev": "Previous", "lb.next": "Next",
  "menu.open": "Open menu", "lang.switch": "Passer en français"
};

const LABELS = {
  fr: {
    domain: { blue: "Blue Team", red: "Offensif", net: "Réseau", dev: "Dev & scripting", lang: "Langues", gen: "Fondamentaux" },
    level: { easy: "Facile", medium: "Moyenne" }, pages: "pages", hours: "Durée",
    monthsShort: ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."],
    months: ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"],
    noimg: "Pas de visuel — voir le relevé NetAcad", issued: "Obtenu le", issuedMonth: "Obtenu en"
  },
  en: {
    domain: { blue: "Blue Team", red: "Offensive", net: "Networking", dev: "Dev & scripting", lang: "Languages", gen: "Foundations" },
    level: { easy: "Easy", medium: "Medium" }, pages: "pages", hours: "Duration",
    monthsShort: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    months: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
    noimg: "No image — see the NetAcad transcript", issued: "Issued on", issuedMonth: "Issued in"
  }
};
